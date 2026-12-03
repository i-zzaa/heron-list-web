import { useEffect, useState } from 'react';
import { PickList } from 'primereact/picklist';
import './styles.css';

interface ItemProps {
  id?: number;
  cod: string;
  descricao: string;
}

interface PickListHeronProps {
  list: ItemProps[];
  selected: number[];
  onChange: (list: any) => any;
}

// Sistema a que a permissão pertence, pelo prefixo do código: APP_ é o app
// das terapeutas (ABA), FINANCEIRO_ (e a tela "financeiro") é o
// Financeiro, o resto é a Agenda.
type Sistema = 'aba' | 'agenda' | 'financeiro';
type Filtro = 'todas' | Sistema;

export const sistemaDaPermissao = (cod = ''): Sistema => {
  if (cod.startsWith('APP_')) return 'aba';
  if (/^financeiro/i.test(cod)) return 'financeiro';
  return 'agenda';
};

const FILTROS: { id: Filtro; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'aba', label: 'ABA' },
  { id: 'agenda', label: 'Agenda' },
  { id: 'financeiro', label: 'Financeiro' },
];

const doFiltro = (filtro: Filtro) => (item: ItemProps) =>
  filtro === 'todas' || sistemaDaPermissao(item.cod) === filtro;

const chave = (item: ItemProps) => item.id ?? item.cod;

const Chips = ({
  titulo,
  itens,
  filtro,
  onFiltro,
}: {
  titulo: string;
  itens: ItemProps[];
  filtro: Filtro;
  onFiltro: (filtro: Filtro) => void;
}) => (
  <div className="flex flex-col gap-2">
    <span>{titulo}</span>
    <div
      role="group"
      aria-label={`Filtrar ${titulo.toLowerCase()} por sistema`}
      className="flex flex-wrap gap-1.5"
    >
      {FILTROS.map(({ id, label }) => {
        const ativo = id === filtro;
        const quantidade = itens.filter(doFiltro(id)).length;
        return (
          <button
            key={id}
            type="button"
            aria-pressed={ativo}
            onClick={() => onFiltro(id)}
            className={`min-h-[32px] px-3 rounded-full text-xs font-bold border ${
              ativo
                ? 'bg-primary text-white border-primary'
                : 'bg-white text-gray-700 border-gray-300'
            }`}
          >
            {label} ({quantidade})
          </button>
        );
      })}
    </div>
  </div>
);

export const PickListHeron = ({
  list,
  onChange,
  selected,
}: PickListHeronProps) => {
  const [source, setSource] = useState(list);
  const [target, setTarget] = useState<ItemProps[]>([]);
  const [filtroSource, setFiltroSource] = useState<Filtro>('todas');
  const [filtroTarget, setFiltroTarget] = useState<Filtro>('todas');

  const visivelSource = source.filter(doFiltro(filtroSource));
  const visivelTarget = target.filter(doFiltro(filtroTarget));

  // O PickList só vê os itens do filtro de cada lado. Os escondidos pelo
  // filtro dos Selecionados continuam selecionados; o resto da lista volta
  // para Permissões, na ordem original.
  const handleChange = (event: any) => {
    const visiveis = new Set(visivelTarget.map(chave));
    const novoTarget = [
      ...target.filter((item) => !visiveis.has(chave(item))),
      ...event.target,
    ];
    const noTarget = new Set(novoTarget.map(chave));
    const novoSource = list.filter((item) => !noTarget.has(chave(item)));

    setSource(novoSource);
    setTarget(novoTarget);

    onChange(novoTarget);
  };

  useEffect(() => {
    if (selected && selected.length) {
      const listItens = list.filter((item: any) => !selected.includes(item.id));
      const selectedItens = list.filter((item: any) =>
        selected.includes(item.id)
      );

      setSource(listItens);
      setTarget(selectedItens);
    }
  }, []);

  const itemTemplate = (item: ItemProps) => {
    return (
      <div className="product-item">
        <div className="product-list-detail">
          <span className="text-sm text-gray-800">{item.descricao}</span>
          <h5 className=" product-category text-xs text-gray-400">
            {item.cod}
          </h5>
        </div>
      </div>
    );
  };

  return (
    <div className="picklist-demo mb-8">
      <div className="card">
        <PickList
          source={visivelSource}
          target={visivelTarget}
          itemTemplate={itemTemplate}
          sourceHeader={
            <Chips
              titulo="Permissões"
              itens={source}
              filtro={filtroSource}
              onFiltro={setFiltroSource}
            />
          }
          targetHeader={
            <Chips
              titulo="Selecionados"
              itens={target}
              filtro={filtroTarget}
              onFiltro={setFiltroTarget}
            />
          }
          showSourceControls={false}
          showTargetControls={false}
          onChange={handleChange}
          filterBy="descricao"
          sourceFilterPlaceholder="Pesquisar"
          targetFilterPlaceholder="Pesquisar"
        />
      </div>
    </div>
  );
};
