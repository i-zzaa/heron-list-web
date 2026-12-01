import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { useToast } from '../../contexts/toast';
import { useController, useForm } from 'react-hook-form';
import {
  Modal,
  Confirm,
  ButtonHeron,
  Input,
  TemporaryPasswordModal,
} from '../../components/index';
import { permissionAuth } from '../../contexts/permission';
import {
  AcaoLinha,
  CabecalhoCadastro,
  LinhaCadastro,
  ListaCadastro,
  SecaoCadastro,
} from '../../pages/cadastro/ListaCadastro';
import {
  create,
  getList,
  search,
  update,
  updateGrupoPermissaoUsuario,
} from '../../server';
import { buildErrorToast } from '../../util/error';

import { Fields } from '../../constants/formFields';
import { useDropdown } from '../../contexts/dropDown';
import { moneyFormat, nomesDasUnidades } from '../../util/util';
import Pagination from '../../components/Pagination';
import { PERFIL } from '../../constants/user';
import { SIGLAS_CONSELHO } from '../../constants/siglasConselho';
import {
  buildPaginationState,
  resolveResponseData,
  resolveResponsePagination,
} from '../../util/pagination';

interface Props {
  namelist: string;
  onClick: (e: any) => void;
  iconButtonFooter?: string;
  textButtonFooter?: string;
  screen: string;
  secao: SecaoCadastro;
  // "Novo <singular>" no botão e "<n> <plural>" no topo da lista.
  singular: string;
  plural: string;
  novo: string;
}

export default function CrudSimples({
  namelist,
  onClick,
  iconButtonFooter,
  textButtonFooter,
  screen,
  secao,
  singular,
  plural,
  novo,
}: Props) {
  const { hasPermition } = permissionAuth();
  const [list, setList] = useState<any>([]);
  const [pagination, setPagination] = useState<any>(
    buildPaginationState(1, 10, 0)
  );
  const [item, setItem] = useState<any>({});
  const [value, setValues] = useState<any>([]);
  const [open, setOpen] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [hidden, setHidden] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [openConfirm, setOpenConfirm] = useState<boolean>(false);
  const [temporaryPassword, setTemporaryPassword] = useState<string | null>(
    null
  );

  const isTerapeuta = [
    'especialidadeId',
    'funcoesId',
    'siglaConselhoId',
    'registroConselho',
    'comissao',
    // 'fazDevolutiva',
    'cargaHoraria',
  ];

  const [comissao, setComissao] = useState([]);
  const [cargaHoraria, setCargaHoraria] = useState({});

  const [fields, setFields] = useState([]);
  const [dropDownList, setDropDownList] = useState<any>([]);
  const { renderDropdownCrud, renderEspecialidadeFuncao } = useDropdown();

  const { renderToast } = useToast();

  const {
    handleSubmit,
    control,
    formState: { errors },
    setValue,
    unregister,
    reset,
  } = useForm<any>();

  // Mesma tag que o backend exige em PUT /usuarios/:id/grupo-permissao.
  const podeTrocarGrupo = Boolean(
    hasPermition('CADASTRO_GRUPO_PERMISSOES_LISTA_BOTAO_EDITAR')
  );

  const buildFormPayload = (userState: any) => {
    const formatValues = { ...userState };

    Object.keys(userState).forEach((index) => {
      if (!index.includes('Id')) {
        return;
      }

      if (!userState[index] || typeof userState[index][0] === 'number') {
        delete formatValues[index];
        return;
      }

      if (Array.isArray(userState[index]) && userState[index].length) {
        formatValues[index] = formatValues[index].map((item_: any) => item_.id);
        return;
      }

      formatValues[index] = userState[index].id;
    });

    // O select da sigla usa o sufixo "Id" pra ganhar o mesmo tratamento
    // dos outros selects (objeto -> id), mas o backend grava a sigla em si.
    if ('siglaConselhoId' in formatValues) {
      formatValues.siglaConselho = formatValues.siglaConselhoId ?? null;
      delete formatValues.siglaConselhoId;
    }

    delete formatValues.search;
    return formatValues;
  };

  const resolveFieldsKey = () => {
    if (namelist === 'status-eventos') return 'statusEventosFields';
    if (namelist === 'grupo-permissoes') return 'grupoPermissoesFields';
    return `${namelist}Fields`;
  };

  const renderList = useCallback(
    async (page: number = 1, pageSize: number = 10) => {
      setLoading(true);

      try {
        const response = await getList(
          `${namelist}?page=${page}&pageSize=${pageSize}`
        );
        setList(resolveResponseData(response));
        setPagination(
          resolveResponsePagination(
            response,
            buildPaginationState(page, pageSize, 0)
          )
        );
      } catch (error) {
        renderToast(
          buildErrorToast(error, 'Não foi possível carregar a lista.')
        );
      } finally {
        setLoading(false);
        setOpen(false);
      }
    },
    [namelist]
  );

  const handleClick = async (word: any) => {
    try {
      if (word.search === undefined || word.search === '') {
        renderList();
        return;
      }
      setLoading(true);
      const response = await search(namelist, word.search);
      const lista = response.status === 200 ? response.data : [];
      setList(lista);
      setPagination(buildPaginationState(1, 0, 0));
    } catch (error) {
      renderToast(buildErrorToast(error, 'Não foi possível realizar a busca.'));
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (userState: any) => {
    setLoading(true);

    try {
      let data;
      const formatValues = buildFormPayload(userState);

      // POST/PUT /usuarios ignoram o grupo; ele é salvo à parte, logo abaixo.
      const grupoPermissaoId =
        namelist === 'usuarios' ? formatValues.grupoPermissaoId : undefined;
      if (namelist === 'usuarios') delete formatValues.grupoPermissaoId;

      if (isEdit) {
        formatValues.id = item.id;
        data = await update(namelist, formatValues);
      } else {
        data = await create(namelist, formatValues);
      }

      const usuarioId = isEdit ? item.id : data?.data?.id;
      const grupoAtual = isEdit
        ? item.grupoPermissaoId?.id ?? item.grupoPermissaoId
        : undefined;
      if (
        podeTrocarGrupo &&
        usuarioId &&
        grupoPermissaoId !== undefined &&
        grupoPermissaoId !== grupoAtual
      ) {
        await updateGrupoPermissaoUsuario(usuarioId, grupoPermissaoId);
      }

      // POST /usuarios devolve senhaTemporaria (texto plano, só nesta
      // resposta) quando um usuário novo é criado — não se aplica a edição
      // nem às demais entidades deste CRUD genérico.
      if (!isEdit && namelist === 'usuarios' && data?.data?.senhaTemporaria) {
        setTemporaryPassword(data.data.senhaTemporaria);
      }

      reset();
      setPagination(buildPaginationState(1, 10, 0));
      renderList();
      setIsEdit(false);
      setOpen(false);
      renderToast({
        type: 'success',
        title: '',
        message: 'Sucesso!',
        open: true,
      });
    } catch (error) {
      renderToast(buildErrorToast(error, 'Não foi possível salvar.'));
    } finally {
      setLoading(false);
    }
  };

  const handleTrashItem = async () => {
    try {
      await update(namelist, item);

      renderList();
      setOpenConfirm(false);
      renderToast({
        type: 'success',
        title: ' Sucesso!! ',
        message: 'Atualizado com sucesso!',
        open: true,
      });
    } catch (error) {
      renderToast(buildErrorToast(error, 'Não foi possível realizar!'));
    }
  };

  const actionFieldId = async (valueForm: any, fieldId: string) => {
    switch (fieldId) {
      case 'perfilId':
        const valid = valueForm.nome !== PERFIL.terapeuta;
        setHidden(valid);
        if (!valid) {
          unregister(isTerapeuta, { keepDirtyValues: true });
        }
        break;
      case 'especialidadeId':
        setValue('funcoesId', []);
        const especialidadeFuncao = await renderEspecialidadeFuncao(
          valueForm?.nome
        );
        setDropDownList({ ...dropDownList, funcoes: especialidadeFuncao });
        break;
      case 'cargaHoraria':
        setCargaHoraria(valueForm);
        setValue('cargaHoraria', valueForm);
        break;
      case 'funcoesId':
        const current: any = await Promise.all(
          valueForm.map((itemValue: any) => {
            const currentComissao = comissao.filter(
              (item: any) => item.funcao === itemValue.nome
            );
            if (currentComissao.length) {
              return currentComissao[0];
            }

            return {
              funcao: itemValue.nome,
              funcaoId: itemValue.id,
              valor: moneyFormat.format(80),
              tipo: 'Fixo',
            };
          })
        );

        setValue('comissao', current);
        setComissao(current);
        break;
      default:
        break;
    }
  };

  const handleChange = (valueForm: any, fieldId: string) => {
    switch (namelist) {
      case 'usuarios':
        actionFieldId(valueForm, fieldId);
        break;

      default:
        break;
    }
  };

  const findOptionById = (options: any[] = [], value: any) => {
    if (!value?.id) {
      return value;
    }

    return options.find((option) => option.id === value.id) || value;
  };

  const mapOptionsById = (options: any[] = [], values: any[] = []) => {
    if (!Array.isArray(values)) {
      return [];
    }

    return values.map((item) => findOptionById(options, item));
  };

  const buildComissaoFromFuncoes = (funcoes: any[] = []) => {
    if (!Array.isArray(funcoes)) {
      return [];
    }

    return funcoes.map((itemFuncao: any) => ({
      funcaoId: itemFuncao.funcao?.id || itemFuncao.funcaoId,
      valor: itemFuncao.comissao || moneyFormat.format(80),
      tipo: itemFuncao.tipo || 'Fixo',
      funcao: itemFuncao.funcao?.nome || itemFuncao.funcao,
    }));
  };

  const renderAgendar = useCallback(async () => {
    const list = await renderDropdownCrud();
    setDropDownList(list);
  }, [renderDropdownCrud]);

  const setOptions = (field: any) => {
    switch (field.type) {
      case 'select':
      case 'multiselect':
      case 'picker':
        return field.options ?? dropDownList[field.name];
      default:
        return undefined;
    }
  };

  const getFieldValue = (field: any) => {
    switch (field.type) {
      case 'picker':
        return value;
      case 'dataTableSessaoHeron':
        return comissao;
      case 'dataTable':
        return cargaHoraria;
      default:
        return undefined;
    }
  };

  useLayoutEffect(() => {
    renderAgendar();
  }, [renderAgendar]);

  useEffect(() => {
    // Sem permissão de administrar grupos o backend recusa a troca, então o
    // campo (obrigatório) nem aparece.
    const _fields = Fields[resolveFieldsKey()].filter(
      (field: any) => podeTrocarGrupo || field.id !== 'grupoPermissaoId'
    );
    const fieldsState: any = {};
    _fields.forEach((field: any) => (fieldsState[field.id] = ''));
    setFields(_fields);
  }, [namelist]);

  useEffect(() => {
    renderList();
  }, [renderList]);

  useEffect(() => {
    unregister(isTerapeuta, { keepDirtyValues: true });
  }, [unregister]);

  const abrirEdicao = async (item_: any) => {
    const elemento = { ...item_ };
    const shouldReloadCrudDropdown =
      !dropDownList?.perfies ||
      !dropDownList?.grupoPermissoes ||
      !dropDownList?.especialidades ||
      !dropDownList?.unidades;

    const currentDropDownList = shouldReloadCrudDropdown
      ? await renderDropdownCrud()
      : dropDownList;

    if (shouldReloadCrudDropdown) {
      setDropDownList(currentDropDownList);
    }

    const especialidadeFromItem =
      elemento.especialidadeId || elemento.terapeuta?.especialidade;

    let funcoesOptions = currentDropDownList.funcoes || [];

    if (especialidadeFromItem?.nome) {
      funcoesOptions = await renderEspecialidadeFuncao(
        especialidadeFromItem.nome
      );
      setDropDownList((prev: any) => ({
        ...prev,
        funcoes: funcoesOptions,
      }));
    }

    if (elemento.perfil || elemento.perfilId) {
      elemento.perfilId = findOptionById(
        currentDropDownList.perfies,
        elemento.perfilId || elemento.perfil
      );
    }

    if (elemento.grupoPermissao || elemento.grupoPermissaoId) {
      elemento.grupoPermissaoId = findOptionById(
        currentDropDownList.grupoPermissoes,
        elemento.grupoPermissaoId || elemento.grupoPermissao
      );
    }

    // Usuário tem várias unidades (`unidades`); sala tem uma só (`unidade`).
    if (Array.isArray(elemento.unidades)) {
      elemento.unidadeIds = mapOptionsById(
        currentDropDownList.unidades,
        elemento.unidades
      );
      delete elemento.unidades;
    }

    if (elemento.unidade || elemento.unidadeId) {
      elemento.unidadeId = findOptionById(
        currentDropDownList.unidades,
        elemento.unidadeId || elemento.unidade
      );
    }

    if (elemento.siglaConselho) {
      elemento.siglaConselhoId = SIGLAS_CONSELHO.find(
        (opcao) => opcao.id === elemento.siglaConselho
      );
    }

    if (especialidadeFromItem) {
      elemento.especialidadeId = findOptionById(
        currentDropDownList.especialidades,
        especialidadeFromItem
      );
    }

    if (!elemento.funcoesId && Array.isArray(elemento.terapeuta?.funcoes)) {
      elemento.funcoesId = elemento.terapeuta.funcoes.map(
        (itemFuncao: any) => ({
          id: itemFuncao.funcao?.id || itemFuncao.funcaoId,
          nome: itemFuncao.funcao?.nome,
        })
      );
    }

    if (Array.isArray(elemento.funcoesId)) {
      elemento.funcoesId = mapOptionsById(funcoesOptions, elemento.funcoesId);
    }

    if (!Array.isArray(elemento.comissao)) {
      elemento.comissao = buildComissaoFromFuncoes(elemento.terapeuta?.funcoes);
    }

    setCargaHoraria({});
    setComissao([]);
    Object.keys(elemento).forEach((index: any) => {
      if (index === 'cargaHoraria') {
        setCargaHoraria(elemento.cargaHoraria);
      }

      if (index === 'comissao') {
        setComissao(elemento.comissao);
        setValue(index, elemento[index]);
        return;
      }

      if (
        typeof elemento[index] === 'object' &&
        // !Array.isArray(elemento[index]) &&
        index !== PERFIL.terapeuta.toLowerCase() &&
        index !== 'comissao' &&
        index !== 'cargaHoraria' &&
        index.indexOf('Id') === -1
      ) {
        if (!elemento[`${index}Id`]) {
          elemento[`${index}Id`] = elemento[index];
        }
        index = `${index}Id`;
      }

      setValue(index, elemento[index]);
    });

    setIsEdit(true);
    setItem(elemento);
    setOpen(true);

    if (namelist === 'grupo-permissoes') {
      setValues(elemento.permissoesId);
    }

    if (elemento.hasOwnProperty('terapeuta') && elemento?.terapeuta !== null) {
      setHidden(false);
    } else {
      setHidden(true);
      unregister(isTerapeuta, { keepDirtyValues: true });
    }
  };

  const podeLista = (acao: string) =>
    Boolean(hasPermition(`${screen}_LISTA_BOTAO_${acao}`));

  const renderLinha = (item_: any) => {
    const ativo = item_.hasOwnProperty('ativo') ? !!item_.ativo : true;
    const acoes: AcaoLinha[] = [];

    if (ativo && textButtonFooter) {
      acoes.push({
        icone: iconButtonFooter || 'pi pi-bolt',
        rotulo: textButtonFooter,
        comTexto: true,
        onClick: () => onClick(item_.id),
      });
    }
    if (ativo && podeLista('EDITAR')) {
      acoes.push({
        icone: 'pi pi-pencil',
        rotulo: 'Editar',
        onClick: () => abrirEdicao(item_),
      });
    }
    if (ativo && podeLista('EXCLUIR')) {
      acoes.push({
        icone: 'pi pi-trash',
        rotulo: 'Desativar',
        perigo: true,
        onClick: () => {
          item_.ativo = false;
          setItem(item_);
          setOpenConfirm(true);
        },
      });
    }
    if (!ativo && podeLista('RETORNAR')) {
      acoes.push({
        icone: 'pi pi-replay',
        rotulo: 'Reativar',
        comTexto: true,
        onClick: () => {
          item_.ativo = true;
          setIsEdit(true);
          onSubmit(item_);
        },
      });
    }

    // O que cada cadastro tem de mais útil para reconhecer a linha.
    const localidade = namelist === 'localidade';
    const titulo = localidade
      ? [item_.casa, item_.sala].filter(Boolean).join(' · ')
      : item_.nome || item_.casa || '';
    const selo =
      item_?.perfil?.nome ||
      (!localidade && item_?.sala) ||
      item_?.especialidade?.nome;
    const selos: { texto: string; destaque?: boolean }[] = selo
      ? [{ texto: String(selo), destaque: !!item_?.perfil?.nome }]
      : [];
    if (namelist === 'status-eventos' && item_.cobrar)
      selos.push({ texto: 'Cobrado' });

    return (
      <LinhaCadastro
        key={item_?.login || item_.id}
        titulo={titulo}
        avatar={localidade ? <i className="pi pi-map-marker" /> : undefined}
        corAvatar={
          ['especialidade', 'status-eventos'].includes(namelist)
            ? item_.cor
            : undefined
        }
        inativo={!ativo}
        selos={selos}
        detalhes={[
          { icone: 'pi pi-at', texto: item_?.login },
          {
            icone: 'pi pi-building',
            texto: item_?.unidade?.nome || nomesDasUnidades(item_?.unidades),
          },
        ]}
        acoes={acoes}
      />
    );
  };

  return (
    <div className="cad-painel">
      <CabecalhoCadastro
        secao={secao}
        acoes={
          hasPermition(`${screen}_BOTAO_CADASTRAR`) ? (
            <ButtonHeron
              text={novo}
              icon="pi pi-plus"
              type="primary"
              size="full"
              htmlType="button"
              testId={`cadastro-add-${namelist}`}
              onClick={() => {
                reset();
                setIsEdit(false);
                setOpen(true);
              }}
            />
          ) : undefined
        }
      />

      <form action="#" onSubmit={handleSubmit(handleClick)}>
        <BuscaCadastro
          control={control}
          placeholder={`Buscar ${plural}`}
          onLimpar={() => handleSubmit(handleClick)()}
        />
      </form>

      <ListaCadastro
        loading={loading}
        total={pagination.totalItems}
        rotuloTotal={[singular, plural]}
        vazio={`Nenhum ${singular} encontrado.`}
        rodape={
          pagination.totalPages > 1 ? (
            <Pagination
              totalPages={pagination.totalPages}
              currentPage={pagination.currentPage}
              onChange={renderList}
            />
          ) : undefined
        }
      >
        {list.map((item_: any) => renderLinha(item_))}
      </ListaCadastro>

      <Modal
        title="Cadastro"
        open={open}
        width={
          ['usuarios', 'grupo-permissoes'].includes(namelist) ? '75vw' : '50vw'
        }
        onClose={() => {
          setOpen(false);
          reset();
        }}
      >
        {
          <form
            onSubmit={handleSubmit(onSubmit)}
            action="#"
            className="grid gap-6"
            data-testid={`crud-form-${namelist}`}
          >
            <div className="grid grid-cols-6 items-center gap-2">
              {fields.map((field: any) => (
                <Input
                  key={field.id}
                  labelText={field.labelText}
                  id={field.id}
                  type={field.type}
                  options={setOptions(field)}
                  validate={
                    !!field.validate
                      ? field.validate
                      : !hidden && { required: 'Campo obrigatório!' }
                  }
                  errors={errors}
                  control={control}
                  onChange={(values: any) => handleChange(values, field.id)}
                  hidden={namelist === 'usuarios' && field.hidden && hidden}
                  value={getFieldValue(field)}
                  customCol={field.customCol}
                />
              ))}
            </div>

            <ButtonHeron
              text={isEdit ? 'Atualizar' : 'Cadastrar'}
              type={isEdit ? 'second' : 'primary'}
              size="full"
              loading={loading}
              testId={`crud-save-${namelist}`}
            />
          </form>
        }
      </Modal>

      <Confirm
        onAccept={handleTrashItem}
        onReject={() => setOpenConfirm(false)}
        onClose={() => setOpenConfirm(false)}
        title="Desativar"
        message="Deseja realmente desativar?"
        icon="pi pi-exclamation-triangle"
        open={openConfirm}
      />

      <TemporaryPasswordModal
        open={!!temporaryPassword}
        senha={temporaryPassword}
        onClose={() => setTemporaryPassword(null)}
      />
    </div>
  );
}

// Busca dos cadastros simples: o valor fica no mesmo formulário (campo
// `search`, removido do payload em buildFormPayload), Enter pesquisa.
function BuscaCadastro({
  control,
  placeholder,
  onLimpar,
}: {
  control: any;
  placeholder: string;
  onLimpar: () => void;
}) {
  const { field } = useController({
    name: 'search',
    control,
    defaultValue: '',
  });

  return (
    <label className="cad-busca">
      <i className="pi pi-search" />
      <input
        type="search"
        placeholder={placeholder}
        aria-label={placeholder}
        data-testid="cadastro-busca"
        {...field}
      />
      {field.value ? (
        <button
          type="button"
          aria-label="Limpar busca"
          data-testid="search-clear-button"
          onClick={() => {
            field.onChange('');
            onLimpar();
          }}
        >
          <i className="pi pi-times" />
        </button>
      ) : null}
    </label>
  );
}
