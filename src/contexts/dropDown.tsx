import { createContext, useContext, useCallback } from 'react';
import { dropDown, getList } from '../server';
import { permissionAuth } from './permission';
import { resolveResponseData } from '../util/pagination';
import {
  SITUACAO_DOCUMENTO_OPTIONS,
  TIPO_DOCUMENTO_OPTIONS,
} from '../constants/report';

export interface DropdownContextData {
  renderPacientes: (statusPacienteCod: string) => void;
  renderStatusEventos: () => void;
  renderModalidade: (statusPacienteCod: string) => void;
  renderFrequencia: () => void;
  renderLocalidade: () => void;
  renderFuncao: () => void;
  renderTicket: () => void;
  renderUnidade: () => void;
  renderEspecialidade: () => void;
  renderEspecialidadeCatalogo: () => void;
  renderTerapeutas: () => void;
  renderEspecialidadeFuncao: (especialidade: string) => void;
  renderEspecialidadeTerapeuta: (especialidade: string) => void;
  renderTerapeutaFuncao: (terapeutaId: number) => void;
  renderDropdownCalendario: (statusPacienteCod: string) => any;
  renderDropdownCrud: () => any;
  renderDropdownPatientCrud: (statusPacienteCod: string) => any;
  renderPacienteEspecialidade: (
    pacienteId: number,
    statusPacienteCod: string
  ) => any;
  renderDropdownQueue: (statusPacienteCod: string) => any;
  renderDropdownCalendar: (statusPacienteCod: string) => any;
  renderDropdownFinancial: (statusPacienteCod: string) => any;
  renderDropdownReport: () => any;
  renderDropdownBaixa: (statusPacienteCod: string) => any;
  renderDropdownQueueCalendar: (
    statusPacienteCod: string,
    pacienteId: number
  ) => any;
}

interface Props {
  children: JSX.Element;
}

const DropdownContext = createContext<DropdownContextData>(
  {} as DropdownContextData
);

export const DropdownProvider = ({ children }: Props) => {
  const { hasPermition } = permissionAuth();

  const weekOption = [
    { nome: 'S', value: 1 },
    { nome: 'T', value: 2 },
    { nome: 'Q', value: 3 },
    { nome: 'Q', value: 4 },
    { nome: 'S', value: 5 },
    { nome: 'S', value: 6 },
  ];

  const renderPacientes = useCallback(async (statusPacienteCod: string) => {
    const response: any = await dropDown('paciente',
      `statusPacienteCod=${statusPacienteCod}`
    );
    return response;
  }, []);

  const renderPacientesTerapeuta = useCallback(async (terapeutaId: number) => {
    const response: any = await dropDown('terapeuta/paciente',
      `terapeutaId=${terapeutaId}`
    );
    return response;
  }, []);

  const renderEspecialidade = useCallback(async () => {
    const response: any = await dropDown('especialidade');
    return response;
  }, []);

  // O endpoint de dropdown (`especialidade/dropdown`) é pensado pra
  // popular <select>, e pode devolver só `id`/`nome`, sem `cor`. Quando
  // precisamos da cor cadastrada (pra pintar tags/gráficos), buscamos no
  // endpoint de listagem completa do cadastro em vez do dropdown.
  const renderEspecialidadeCatalogo = useCallback(async () => {
    try {
      const response = await getList('especialidade?page=1&pageSize=1000');
      return resolveResponseData(response) || [];
    } catch (error) {
      console.error('Falha ao carregar catálogo de especialidades:', error);
      return [];
    }
  }, []);

  const renderStatusEventos = useCallback(async () => {
    const response: any = await dropDown('status-eventos');
    return response;
  }, []);

  const renderModalidade = useCallback(async (statusPacienteCod: string) => {
    const response: any = await dropDown('modalidade',
      `statusPacienteCod=${statusPacienteCod}`
    );
    return response;
  }, []);

  const renderFrequencia = useCallback(async () => {
    const response: any = await dropDown('frequencia');
    return response;
  }, []);

  const renderGrupoPermissoes = useCallback(async () => {
    const response: any = await dropDown('grupo-permissoes');
    return response;
  }, []);

  const renderLocalidade = useCallback(async () => {
    const response: any = await dropDown('localidade');
    return response;
  }, []);

  const renderFuncao = useCallback(async () => {
    const response: any = await dropDown('funcao');
    return response;
  }, []);

  const renderTicket = useCallback(async () => {
    const response: any = await dropDown('ticket');
    return response;
  }, []);

  const renderUnidade = useCallback(async () => {
    const response: any = await dropDown('unidade');
    return response;
  }, []);

  const renderPerfil = useCallback(async () => {
    const response: any = await dropDown('perfil');
    return response;
  }, []);

  const renderPeriodo = useCallback(async () => {
    const response: any = await dropDown('periodo');
    return response;
  }, []);

  const renderStatus = useCallback(async (statusPacienteCod: string) => {
    const response: any = await dropDown(
      `status?statusPacienteCod=${statusPacienteCod}`
    );
    return response;
  }, []);

  const renderTipoSessao = useCallback(async () => {
    const response: any = await dropDown('tipo-sessao');
    return response;
  }, []);

  const renderPacienteEspecialidade = useCallback(
    async (pacienteId: number, statusPacienteCod: string) => {
      const response: any = await dropDown(
        'paciente/especialidade',
        `pacienteId=${pacienteId}&statusPacienteCod=${statusPacienteCod}`
      );
      return response;
    },
    []
  );

  const renderEspecialidadeFuncao = useCallback(
    async (especialidade: string) => {
      const response: any = await dropDown(
        'funcao/especialidade',
        `especialidade=${especialidade}`
      );
      return response;
    },
    []
  );

  const renderEspecialidadeTerapeuta = useCallback(
    async (especialidade: string) => {
      const response: any = await dropDown(
        'terapeuta/especialidade',
        `especialidade=${especialidade}`
      );
      return response;
    },
    []
  );

  const renderTerapeutaFuncao = useCallback(async (terapeutaId: number) => {
    const response: any = await dropDown(
      'funcao/terapeuta',
      `terapeutaId=${terapeutaId}`
    );
    return response;
  }, []);

  const renderConvenio = useCallback(async () => {
    const response: any = await dropDown('convenio');
    return response;
  }, []);

  const renderPermissao = useCallback(async () => {
    const response: any = await dropDown('permissao');
    return response;
  }, []);

  const renderTerapeutas = async () => {
    const response: any = await dropDown('terapeuta');
    return response;
  };

  const renderIntervalos = async () => {
    const response: any = await dropDown('intervalo');
    return response;
  };

  const renderDropdownCalendario = async (statusPacienteCod: string) => {
    const dropDownList = {
      pacientes: await renderPacientes(statusPacienteCod),
      statusEventos: await renderStatusEventos(),
      modalidades: await renderModalidade(statusPacienteCod),
      frequencias: await renderFrequencia(),
      localidades: await renderLocalidade(),
      funcoes: await renderFuncao(),
      terapeutas: await renderTerapeutas(),
      especialidades: await renderEspecialidade(),
      intervalos: await renderIntervalos(),
      diasFrequencia: weekOption,
    };

    return dropDownList;
  };

  const renderDropdownQueueCalendar = async (
    statusPacienteCod: string,
    pacienteId: number
  ) => {
    const dropDownList = {
      pacientes: await renderPacientes(statusPacienteCod),
      statusEventos: await renderStatusEventos(),
      modalidades: await renderModalidade(statusPacienteCod),
      frequencias: await renderFrequencia(),
      localidades: await renderLocalidade(),
      funcoes: await renderFuncao(),
      terapeutas: await renderTerapeutas(),
      especialidades: await renderPacienteEspecialidade(
        pacienteId,
        statusPacienteCod
      ),
      intervalos: await renderIntervalos(),
      diasFrequencia: weekOption,
    };

    return dropDownList;
  };

  const renderDropdownQueue = async (statusPacienteCod: string) => {
    const dropDownList = {
      pacientes: await renderPacientes(statusPacienteCod),
      convenios: await renderConvenio(),
      // Catálogo completo (com `cor`), não o dropdown enxuto — essa lista
      // alimenta o multiselect de Especialidade no cadastro de paciente, e
      // sem a cor real cadastrada os chips não têm como ser pintados.
      especialidades: await renderEspecialidadeCatalogo(),
      tipoSessao: await renderTipoSessao(),
      periodos: await renderPeriodo(),
      status: await renderStatus(statusPacienteCod),
      unidades: await renderUnidade(),
    };

    return dropDownList;
  };

  const renderDropdownPatientCrud = async (statusPacienteCod: string) => {
    const dropDownList = {
      pacientes: await renderPacientes(statusPacienteCod),
      statusEventos: await renderStatusEventos(),
      modalidades: await renderModalidade(statusPacienteCod),
      terapeutas: await renderTerapeutas(),
      especialidades: await renderEspecialidade(),
      convenios: await renderConvenio(),
      tipoSessao: await renderTipoSessao(),
      status: await renderStatus(statusPacienteCod),
    };

    return dropDownList;
  };

  const renderDropdownBaixa = async (statusPacienteCod: string) => {
    const convenios: any = await renderConvenio();
    const dropDownList = {
      pacientes: await renderPacientes(statusPacienteCod),
      // Baixa não deve permitir filtrar por "Particular" (não é convênio).
      convenios: convenios?.filter(
        (convenio: any) => String(convenio?.nome).toLowerCase() !== 'particular'
      ),
      terapeutas: await renderTerapeutas(),
      localidades: await renderLocalidade(),
      // A listagem de baixas devolve `especialidade` como texto solto (não
      // um objeto aninhado) — precisamos do catálogo completo aqui pra
      // conseguir casar nome -> cor cadastrada no backend.
      especialidades: await renderEspecialidadeCatalogo(),
      tickets: await renderTicket(),
    };

    return dropDownList;
  };

  const renderDropdownCalendar = async (statusPacienteCod: string) => {
    let pacientes;
    // Sem AGENDA_CALENDARIO_FILTRO_TODOS_PACIENTES, o filtro lista só os
    // pacientes do próprio usuário (antes: por perfil Terapeuta/Coordenador).
    if (!hasPermition('AGENDA_CALENDARIO_FILTRO_TODOS_PACIENTES')) {
      const auth: any = await sessionStorage.getItem('auth');
      const user = JSON.parse(auth);
      pacientes = await renderPacientesTerapeuta(user.id);
    } else {
      pacientes = await renderPacientes(statusPacienteCod);
    }

    const dropDownList = {
      pacientes: pacientes,
      statusEventos: await renderStatusEventos(),
      modalidades: await renderModalidade(statusPacienteCod),
      terapeutas: await renderTerapeutas(),
      // Usado pela visão "Salas" da agenda pra montar as colunas por
      // localidade — sem isso o CalendarComponent nunca recebe `resources`.
      localidades: await renderLocalidade(),
      // Unidades do cadastro de quem está logado (filtro de Unidade).
      unidades: await getList('/evento/unidades')
        .then((raw: any) => {
          const lista = resolveResponseData(raw);
          return Array.isArray(lista) ? lista : [];
        })
        .catch(() => []),
    };

    return dropDownList;
  };

  const renderDropdownFinancial = async (statusPacienteCod: string) => {
    const dropDownList = {
      terapeutas: await renderTerapeutas(),
      pacientes: await renderPacientes(statusPacienteCod),
      statusEventos: await renderStatusEventos(),
      // O resumo por especialidade vem como `{ nomeEspecialidade: total }`,
      // sem cor — precisamos do catálogo pra casar nome -> cor cadastrada.
      especialidades: await renderEspecialidadeCatalogo(),
    };

    return dropDownList;
  };

  const renderDropdownReport = async () => {
    const dropDownList = {
      convenios: await renderConvenio(),
      tipos: TIPO_DOCUMENTO_OPTIONS,
      situacoes: SITUACAO_DOCUMENTO_OPTIONS,
    };

    return dropDownList;
  };

  const renderDropdownCrud = async () => {
    const dropDownList = {
      funcoes: await renderFuncao(),
      especialidades: await renderEspecialidade(),
      perfies: await renderPerfil(),
      permissoes: await renderPermissao(),
      grupoPermissoes: await renderGrupoPermissoes(),
      unidades: await renderUnidade()
    };

    return dropDownList;
  };

  return (
    <DropdownContext.Provider
      value={{
        renderPacientes,
        renderStatusEventos,
        renderModalidade,
        renderFrequencia,
        renderLocalidade,
        renderFuncao,
        renderTicket,
        renderUnidade,
        renderEspecialidade,
        renderEspecialidadeCatalogo,
        renderTerapeutas,
        renderDropdownCalendario,
        renderDropdownCrud,
        renderEspecialidadeFuncao,
        renderEspecialidadeTerapeuta,
        renderTerapeutaFuncao,
        renderDropdownPatientCrud,
        renderPacienteEspecialidade,
        renderDropdownQueue,
        renderDropdownQueueCalendar,
        renderDropdownCalendar,
        renderDropdownFinancial,
        renderDropdownReport,
        renderDropdownBaixa
      }}
    >
      {children}
    </DropdownContext.Provider>
  );
};

export function useDropdown() {
  const context = useContext(DropdownContext);
  return context;
}
