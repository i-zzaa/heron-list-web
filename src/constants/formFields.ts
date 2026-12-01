import { SIGLAS_CONSELHO } from './siglasConselho';
const loginFields = [
  {
    labelText: 'Login',
    labelFor: 'username',
    id: 'username',
    name: 'username',
    type: 'text',
    autoComplete: 'text',
    isRequired: true,
    placeholder: 'Login',
    validate: {
      pattern: {
        value: /^([a-z]{3,})+\.([a-z]{3,})$/i,
        message: 'formato padrão xxx.xxx',
      },
      required: 'Campo obrigatório!',
      minlength: 8,
    },
  },
  {
    labelText: 'Senha',
    labelFor: 'password',
    id: 'password',
    name: 'password',
    type: 'password',
    isRequired: true,
    placeholder: 'Senha',
    validate: {
      required: 'Campo obrigatório!',
    },
  },
];

const filterAvaliationFields = [
  {
    permission: 'FILA_AVALIACAO_FILTRO_SELECT_PACIENTE',
    labelText: 'Paciente',
    id: 'pacientes',
    name: 'pacientes',
    customCol: 'col-span-6 sm:col-span-3',
    type: 'select',
    singleSelect: false,
  },
  {
    permission: 'FILA_AVALIACAO_FILTRO_SELECT_CONVENIO',
    labelText: 'Convênio',
    id: 'convenios',
    name: 'convenios',
    customCol: 'col-span-6 sm:col-span-3',
    type: 'select',
    singleSelect: false,
  },
  {
    permission: 'FILA_AVALIACAO_FILTRO_SELECT_ESPECIALIDADE',
    labelText: 'Especialidade',
    id: 'especialidades',
    name: 'especialidades',
    customCol: 'col-span-6 sm:col-span-3',
    type: 'select',
    singleSelect: false,
  },
  {
    permission: 'FILA_AVALIACAO_FILTRO_SELECT_PRIORIDADE',
    labelText: 'Prioridade',
    id: 'status',
    name: 'status',
    customCol: 'col-span-6 sm:col-span-3',
    type: 'select',
    singleSelect: false,
  },
  {
    permission: 'FILA_AVALIACAO_FILTRO_SELECT_PERIODOS',
    labelText: 'Períodos',
    id: 'periodos',
    name: 'periodos',
    customCol: 'col-span-6 sm:col-span-3',
    type: 'select',
    singleSelect: false,
  },
  {
    permission: 'FILA_AVALIACAO_FILTRO_SELECT_TIPO_SESSAO',
    labelText: 'Tipo sessão',
    id: 'tipoSessoes',
    name: 'tipoSessao',
    customCol: 'col-span-6 sm:col-span-3',
    type: 'select',
    singleSelect: false,
  },
  {
    permission: 'FILA_AVALIACAO_FILTRO_SELECT_INATIVOS',
    labelText: 'Inativos',
    id: 'disabled',
    name: 'disabled',
    customCol: 'col-span-6 sm:col-span-2',
    type: 'switch',
    singleSelect: false,
  },
];

const filterDevolutivaFields = [
  {
    permission: 'FILA_AVALIACAO_FILTRO_SELECT_PACIENTE',
    labelText: 'Paciente',
    id: 'pacientes',
    name: 'pacientes',
    customCol: 'col-span-6 sm:col-span-2',
    type: 'select',
    singleSelect: false,
  },
  {
    permission: 'FILA_AVALIACAO_FILTRO_SELECT_CONVENIO',
    labelText: 'Convênio',
    id: 'convenios',
    name: 'convenios',
    customCol: 'col-span-6 sm:col-span-2',
    type: 'select',
    singleSelect: false,
  },
  {
    permission: 'FILA_AVALIACAO_FILTRO_SELECT_ESPECIALIDADE',
    labelText: 'Especialidade',
    id: 'especialidades',
    name: 'especialidades',
    customCol: 'col-span-6 sm:col-span-2',
    type: 'select',
    singleSelect: false,
  },
  {
    permission: 'FILA_AVALIACAO_FILTRO_SELECT_PRIORIDADE',
    labelText: 'Prioridade',
    id: 'status',
    name: 'status',
    customCol: 'col-span-6 sm:col-span-2',
    type: 'select',
    singleSelect: false,
  },
  {
    permission: 'FILA_AVALIACAO_FILTRO_SELECT_PERIODOS',
    labelText: 'Períodos',
    id: 'periodos',
    name: 'periodos',
    customCol: 'col-span-6 sm:col-span-2',
    type: 'select',
    singleSelect: false,
  },
  {
    permission: 'FILA_AVALIACAO_FILTRO_SELECT_TIPO_SESSAO',
    labelText: 'Tipo sessão',
    id: 'tipoSessoes',
    name: 'tipoSessao',
    customCol: 'col-span-6 sm:col-span-2',
    type: 'select',
    singleSelect: false,
  },
  {
    permission: 'FILA_AVALIACAO_FILTRO_SELECT_TIPO_SESSAO',
    labelText: 'Devolutiva Agendadas',
    id: 'isDevolutiva',
    name: 'isDevolutiva',
    customCol: 'col-span-6 sm:col-span-2',
    type: 'switch',
    singleSelect: false,
  },
];

const filterTerapyFields = [
  {
    permission: 'FILA_TERAPIA_FILTRO_SELECT_PACIENTE',
    labelText: 'Paciente',
    id: 'pacientes',
    name: 'pacientes',
    customCol: 'col-span-6 sm:col-span-3',
    type: 'select',
    singleSelect: false,
  },
  {
    permission: 'FILA_TERAPIA_FILTRO_SELECT_CONVENIO',
    labelText: 'Convênio',
    id: 'convenios',
    name: 'convenios',
    customCol: 'col-span-6 sm:col-span-3',
    type: 'select',
    singleSelect: false,
  },
  {
    permission: 'FILA_TERAPIA_FILTRO_SELECT_ESPECIALIDADE',
    labelText: 'Especialidade',
    id: 'especialidades',
    name: 'especialidades',
    customCol: 'col-span-6 sm:col-span-3',
    type: 'select',
    singleSelect: false,
  },
  {
    permission: 'FILA_TERAPIA_FILTRO_SELECT_PERIODOS',
    labelText: 'Períodos',
    id: 'periodos',
    name: 'periodos',
    customCol: 'col-span-6 sm:col-span-3',
    type: 'select',
    singleSelect: false,
  },
  {
    permission: 'FILA_TERAPIA_FILTRO_SELECT_PRIORIDADE',
    labelText: 'Prioridade',
    id: 'status',
    name: 'status',
    customCol: 'col-span-6 sm:col-span-3',
    type: 'select',
    singleSelect: false,
  },
  {
    permission: 'FILA_TERAPIA_FILTRO_SELECT_AGENDADOS',
    labelText: 'Agendados',
    id: 'naFila',
    name: 'naFila',
    customCol: 'col-span-3 sm:col-span-2',
    type: 'switch',
    singleSelect: false,
  },
  {
    permission: 'FILA_TERAPIA_FILTRO_SELECT_INATIVOS',
    labelText: 'Inativos',
    id: 'disabled',
    name: 'disabled',
    customCol: 'col-span-3 sm:col-span-1',
    type: 'switch',
    singleSelect: false,
  },
];

const usuariosFields: any = [
  {
    labelText: 'Nome',
    id: 'nome',
    name: 'nome',
    type: 'text',
    customCol: 'col-span-6 sm:col-span-6',
    validate: {
      pattern: {
        value: /^[ a-zA-Zá]*$/i,
        message: 'Apenas letras',
      },
      required: 'Campo obrigatório!',
      minlength: 8,
    },
  },
  {
    labelText: 'Login',
    id: 'login',
    name: 'login',
    type: 'text',
    customCol: 'col-span-6 sm:col-span-3',
    validate: {
      pattern: {
        value: /^([a-z]{3,})+\.([a-z]{3,})$/i,
        message: 'formato padrão, ex.: nome.sobrenome',
      },
      required: 'Campo obrigatório!',
      minlength: 8,
    },
  },
  {
    labelText: 'Perfil',
    id: 'perfilId',
    name: 'perfies',
    type: 'select',
    customCol: 'col-span-6 sm:col-span-3',
    validate: {
      required: 'Campo obrigatório!',
    },
  },

  {
    labelText: 'Grupo',
    id: 'grupoPermissaoId',
    name: 'grupoPermissoes',
    type: 'select',
    customCol: 'col-span-6 sm:col-span-3',
    validate: {
      required: 'Campo obrigatório!',
    },
  },

  {
    labelText: 'Unidades',
    id: 'unidadeIds',
    name: 'unidades',
    type: 'multiselect',
    customCol: 'col-span-6 sm:col-span-3',
    validate: {
      required: 'Campo obrigatório!',
    },
  },

  {
    labelText: 'Especialidade',
    id: 'especialidadeId',
    name: 'especialidades',
    type: 'select',
    customCol: 'col-span-6 sm:col-span-3',
    hidden: true,
  },
  {
    labelText: 'Função',
    id: 'funcoesId',
    name: 'funcoes',
    type: 'multiselect',
    customCol: 'col-span-6 sm:col-span-3',
    hidden: true,
  },
  // Sigla + código vão no carimbo do resumo da sessão (nome, especialidade
  // e registro), junto da assinatura da terapeuta. A sigla sai de uma lista
  // fixa (SIGLAS_CONSELHO); o código é livre — cada conselho tem o seu
  // formato.
  {
    labelText: 'Sigla do conselho / CBO',
    id: 'siglaConselhoId',
    name: 'siglasConselho',
    type: 'select',
    options: SIGLAS_CONSELHO,
    customCol: 'col-span-6 sm:col-span-3',
    hidden: true,
  },
  {
    labelText: 'Código do registro',
    id: 'registroConselho',
    name: 'registroConselho',
    type: 'text',
    customCol: 'col-span-6 sm:col-span-3',
    hidden: true,
  },
  // {
  //   labelText: 'Comissão',
  //   id: 'comissao',
  //   name: 'comissao',
  //   type: 'price',
  //   customCol: 'col-span-3 sm:col-span-3  mr-6',
  //   hidden: true,
  // },
  {
    labelText: '',
    id: 'comissao',
    name: 'comissao',
    type: 'dataTableSessaoHeron',
    customCol: 'col-span-6 sm:col-span-6 mb-8',
    hidden: true,
  },
  // {
  //   labelText: 'Devolutivas',
  //   id: 'devolutiva',
  //   name: 'devolutiva',
  //   customCol: 'col-span-3 sm:col-span-1',
  //   type: 'switch',
  //   singleSelect: false,
  //   hidden: true,
  // },
  {
    labelText: '',
    id: 'cargaHoraria',
    name: 'cargaHoraria',
    type: 'dataTable',
    customCol: 'col-span-6 sm:col-span-6 mb-12',
    hidden: true,
  },
];

const grupoPermissoesFields: any = [
  {
    labelText: 'Nome',
    id: 'nome',
    name: 'nome',
    type: 'text',
    customCol: 'col-span-6 sm:col-span-6',
    validate: {
      pattern: {
        value: /^[ a-zA-Zá]*$/i,
        message: 'Apenas letras',
      },
      required: 'Campo obrigatório!',
      minlength: 8,
    },
  },
  {
    labelText: 'Permissão',
    id: 'permissoesId',
    name: 'permissoes',
    type: 'picker',
    customCol: 'col-span-6 sm:col-span-6 mt-8',
  },
];

const funcaoFields = [
  {
    labelText: 'Nome',
    labelFor: 'nome',
    id: 'nome',
    name: 'nome',
    autoComplete: 'nome',
    isRequired: true,
    placeholder: 'Nome',
    customCol: 'col-span-6 sm:col-span-6',
    type: 'text',
    validate: {
      required: true,
    },
  },
  {
    labelText: 'Especialidade',
    labelFor: 'especialidades',
    id: 'especialidadeId',
    name: 'especialidades',
    autoComplete: 'especialidades',
    isRequired: false,
    placeholder: 'Especialidades',
    customCol: 'col-span-6',
    type: 'select',
    singleSelect: false,
  },
];

const especialidadeFields = [
  {
    labelText: 'Nome',
    labelFor: 'nome',
    id: 'nome',
    name: 'nome',
    autoComplete: 'nome',
    isRequired: true,
    placeholder: 'Nome',
    customCol: 'col-span-4',
    type: 'text',
    validate: {
      required: true,
    },
  },
  {
    labelText: 'Cor',
    labelFor: 'cor',
    id: 'cor',
    name: 'cor',
    autoComplete: 'cor',
    isRequired: true,
    placeholder: 'Cor',
    customCol: 'col-span-2',
    type: 'color',
    validate: {
      required: 'Campo obrigatório!',
    },
  },
];

const localidadeFields = [
  {
    labelText: 'Casa',
    labelFor: 'casa',
    id: 'casa',
    name: 'casa',
    autoComplete: 'casa',
    isRequired: true,
    placeholder: 'Casa',
    customCol: 'col-span-6',
    type: 'text',
    validate: {
      required: true,
    },
  },
  {
    labelText: 'Sala',
    labelFor: 'sala',
    id: 'sala',
    name: 'sala',
    autoComplete: 'sala',
    isRequired: true,
    placeholder: 'Sala',
    customCol: 'col-span-6',
    type: 'text',
    validate: {
      required: true,
    },
  },
  {
    labelText: 'Unidade',
    id: 'unidadeId',
    name: 'unidades',
    type: 'select',
    customCol: 'col-span-6',
    validate: {
      required: 'Campo obrigatório!',
    },
  },
];

const modalidadeFields = [
  {
    labelText: 'Nome',
    labelFor: 'nome',
    id: 'nome',
    name: 'nome',
    autoComplete: 'nome',
    isRequired: true,
    placeholder: 'nome',
    customCol: 'col-span-6',
    type: 'text',
    validate: {
      required: true,
    },
  },
];

const ticketFields = [
  {
    labelText: 'Nome',
    labelFor: 'nome',
    id: 'nome',
    name: 'nome',
    autoComplete: 'nome',
    isRequired: true,
    placeholder: 'nome',
    customCol: 'col-span-6',
    type: 'text',
    validate: {
      required: true,
    },
  },
];

const unidadeFields = [
  {
    labelText: 'Nome',
    labelFor: 'nome',
    id: 'nome',
    name: 'nome',
    autoComplete: 'nome',
    isRequired: true,
    placeholder: 'nome',
    customCol: 'col-span-6',
    type: 'text',
    validate: {
      required: true,
    },
  },
];

const convenioFields = [
  {
    labelText: 'Nome',
    labelFor: 'nome',
    id: 'nome',
    name: 'nome',
    autoComplete: 'nome',
    isRequired: true,
    placeholder: 'nome',
    customCol: 'col-span-6',
    type: 'text',
    validate: {
      required: true,
    },
  },
];

const frequenciaFields = [
  {
    labelText: 'Nome',
    labelFor: 'nome',
    id: 'nome',
    name: 'nome',
    autoComplete: 'nome',
    isRequired: true,
    placeholder: 'nome',
    customCol: 'col-span-6',
    type: 'text',
    validate: {
      required: true,
    },
  },
];

const statusEventosFields = [
  {
    labelText: 'Nome',
    labelFor: 'nome',
    id: 'nome',
    name: 'nome',
    autoComplete: 'nome',
    isRequired: true,
    placeholder: 'nome',
    customCol: 'col-span-6',
    type: 'text',
    validate: {
      required: true,
    },
  },
  {
    labelText: 'Cobrar',
    id: 'cobrar',
    name: 'cobrar',
    customCol: 'col-span-1',
    type: 'switch',
    validate: {
      required: false,
    },
  },
  {
    labelText: 'Atender',
    id: 'atender',
    name: 'atender',
    customCol: 'col-span-1',
    type: 'switch',
    validate: {
      required: false,
    },
  },
];

const filterCalendarFields = [
  {
    permission: 'AGENDA_CALENDARIO_FILTRO_SELECT_PACIENTE',
    labelText: 'Pacientes',
    labelFor: 'pacientes',
    id: 'pacienteId',
    name: 'pacientes',
    autoComplete: 'paciente',
    isRequired: false,
    placeholder: 'Paciente',
    customCol: 'col-span-6 sm:col-span-3',
    type: 'select',
    singleSelect: false,
  },
  {
    permission: 'AGENDA_CALENDARIO_FILTRO_SELECT_TERAPEUTAS',
    labelText: 'Terapeutas',
    labelFor: 'terapeutas',
    id: 'terapeutaId',
    name: 'terapeutas',
    autoComplete: 'terapeuta',
    isRequired: false,
    placeholder: 'terapeuta',
    customCol: 'col-span-6 sm:col-span-3',
    type: 'select',
    singleSelect: false,
    hidden: true,
  },
  {
    permission: 'AGENDA_CALENDARIO_FILTRO_SELECT_STATUS_EVENTOS',
    labelText: 'Status Eventos',
    labelFor: 'statusEventos',
    id: 'statusEventosId',
    name: 'statusEventos',
    autoComplete: 'statusEventos',
    isRequired: false,
    placeholder: 'statusEventos',
    customCol: 'col-span-6 sm:col-span-3',
    type: 'select',
    singleSelect: false,
  },
  {
    // Só aparece para quem tem mais de uma unidade (ver ScheduleCalendar).
    permission: 'AGENDA_CALENDARIO_FILTRO_SELECT_UNIDADE',
    labelText: 'Unidade',
    labelFor: 'unidades',
    id: 'unidadeId',
    name: 'unidades',
    autoComplete: 'unidade',
    isRequired: false,
    placeholder: 'unidade',
    customCol: 'col-span-6 sm:col-span-3',
    type: 'select',
    singleSelect: true,
  },
  {
    permission: 'AGENDA_CALENDARIO_FILTRO_SELECT_MODALIDADE',
    labelText: 'Modalidade',
    labelFor: 'modalidades',
    id: 'modalidadeId',
    name: 'modalidades',
    autoComplete: 'modalidade',
    isRequired: false,
    placeholder: 'modalidade',
    customCol: 'col-span-6 sm:col-span-3',
    type: 'select',
    singleSelect: false,
  },
];

const filterBaixaFields = [
  {
    permission: 'AGENDA_BAIXA_FILTRO_SELECT_PACIENTE',
    labelText: 'Paciente',
    id: 'pacienteId',
    name: 'pacientes',
    customCol: 'col-span-6 sm:col-span-2',
    type: 'select',
    singleSelect: false,
  },
  {
    permission: 'AGENDA_BAIXA_FILTRO_SELECT_CONVENIO',
    labelText: 'Convênio',
    id: 'convenioId',
    name: 'convenios',
    customCol: 'col-span-6 sm:col-span-2',
    type: 'select',
    singleSelect: false,
  },
  {
    permission: 'AGENDA_BAIXA_FILTRO_SELECT_TERAPEUTA',
    labelText: 'Terapeuta',
    id: 'terapeutaId',
    name: 'terapeutas',
    customCol: 'col-span-6 sm:col-span-2',
    type: 'select',
    singleSelect: false,
  },
  {
    // 2ª linha do filtro (Casa/Ticket/Data Inicial/Data Final) — 4 campos
    // por linha, por isso cada um ocupa 1/6 (menor que os da 1ª linha, que
    // ocupam 2/6) em vez de quebrar em mais uma linha de 3.
    permission: 'AGENDA_BAIXA_FILTRO_SELECT_LOCALIDADE',
    labelText: 'Casa',
    id: 'localidadeId',
    name: 'localidades',
    customCol: 'col-span-6 sm:col-span-1',
    type: 'select',
    singleSelect: false,
  },
  {
    permission: 'AGENDA_BAIXA_FILTRO_SELECT_TICKET',
    labelText: 'Ticket',
    id: 'ticketId',
    name: 'tickets',
    customCol: 'col-span-6 sm:col-span-1',
    type: 'select',
    singleSelect: false,
  },

  {
    permission: 'FINANCEIRO_FILTRO_SELECT_DATA_INICIAL',
    labelText: 'Data Inicial',
    id: 'dataInicio',
    name: 'dataInicio',
    customCol: 'col-span-6 sm:col-span-1',
    type: 'date',
  },
  {
    permission: 'FINANCEIRO_FILTRO_SELECT_DATA_FINAL',
    labelText: 'Data Final',
    id: 'dataFim',
    name: 'dataFim',
    customCol: 'col-span-6 sm:col-span-1',
    type: 'date',
  },

  {
    permission: 'AGENDA_BAIXA_FILTRO_SELECT_BAIXADO',
    labelText: 'Baixa Efetuada',
    id: 'baixa',
    name: 'baixa',
    customCol: 'col-span-6 sm:col-span-2',
    type: 'switch',
    singleSelect: false,
  },
];

export {
  loginFields,
  filterAvaliationFields,
  filterDevolutivaFields,
  filterCalendarFields,
  filterTerapyFields,
  filterBaixaFields,
};

export const Fields: any = {
  usuariosFields,
  especialidadeFields,
  funcaoFields,
  localidadeFields,
  modalidadeFields,
  frequenciaFields,
  statusEventosFields,
  grupoPermissoesFields,
  ticketFields,
  convenioFields,
  unidadeFields,
};
