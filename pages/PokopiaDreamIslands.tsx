import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { artworkUrl } from '../utils/pokemon';
import { DREAM_ISLANDS, OTHER_LEGENDARIES } from '../utils/pokopiaExtras';

const CARD = 'rounded-2xl bg-white dark:bg-dark-card border border-gray-100 dark:border-gray-800 p-4';

const PokopiaDreamIslands: React.FC = () => (
  <div className="container mx-auto px-4 py-8 max-w-5xl">
    <Link to="/pokopia" className="inline-flex items-center gap-1 mb-4 text-sm font-semibold text-gray-500 hover:text-green-600">
      <ChevronLeft size={16} /> Pokopia
    </Link>
    <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 dark:text-white">Dream Islands e lendários</h1>
    <p className="mt-2 max-w-2xl text-gray-500 dark:text-gray-400">
      Faça amizade com o Drifloon e use a habilidade dele para visitar uma Dream Island, uma vez por dia. Lá não há Pokémon selvagens, mas há minérios, itens
      raros e receitas. O que você deixar na ilha se perde no fim do dia.
    </p>

    <h2 className="mt-8 mb-1 text-xl font-extrabold text-gray-800 dark:text-white">Ilhas por boneco</h2>
    <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
      O boneco escolhe o tipo de ilha. O Pokémon lendário pode aparecer, mas não é garantido. Os pontos de interesse estão no{' '}
      <Link to="/pokopia/mapa" className="underline hover:text-green-600">mapa interativo</Link>.
    </p>
    <div className="grid gap-3 sm:grid-cols-2">
      {DREAM_ISLANDS.map((i) => (
        <article key={i.doll} className={`${CARD} flex items-center gap-3`}>
          <div className="min-w-0 flex-1">
            <h3 className="font-extrabold text-gray-800 dark:text-gray-100">{i.doll}</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{i.resources.join(', ')}</p>
            {i.legendary && <p className="mt-1 text-sm font-bold text-green-700 dark:text-green-400">Pode aparecer: {i.legendary.name}</p>}
            {i.dlc && <p className="mt-1 text-xs text-gray-400">Requer a DLC {i.dlc}</p>}
          </div>
          {i.mon && <img src={artworkUrl(i.mon)} alt={i.doll} loading="lazy" width={72} height={72} className="h-18 w-18 shrink-0 object-contain" />}
          {i.legendary && <img src={artworkUrl(i.legendary.id)} alt={i.legendary.name} loading="lazy" width={72} height={72} className="h-18 w-18 shrink-0 object-contain" />}
        </article>
      ))}
    </div>

    <h2 className="mt-10 mb-1 text-xl font-extrabold text-gray-800 dark:text-white">Apareceu um lendário: como registrar e levar para o habitat</h2>
    <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
      O lendário só aparece de vez em quando, e a chance é baixa. Quando ele estiver na ilha, siga estes passos.
    </p>
    <ol className={`${CARD} list-decimal space-y-2 pl-9 text-sm text-gray-600 dark:text-gray-300`}>
      <li>
        <strong>Confira se ele está lá.</strong> Assim que chegar, abra a Pokédex e filtre por &quot;Nesta área&quot; (In this area). Normalmente só aparecem Ditto e
        Drifloon. Se houver uma entrada extra com interrogação ou silhueta, tem um lendário na ilha hoje.
      </li>
      <li>
        <strong>Ache a sala subterrânea.</strong> Ela fica perto do centro da ilha e é fechada por blocos diferentes do terreno (gelo, rocha de lava e
        similares). Quebre os blocos com Rock Smash.
      </li>
      <li>
        <strong>Converse com o Pokémon.</strong> Ele é registrado na Pokédex e pede para ir com você. Aceite e o Drifloon leva vocês dois de volta para casa.
      </li>
      <li>
        <strong>Coloque ele em uma casa ou habitat.</strong> Depois de trazido, ele pode morar em uma casa ou em um habitat seu. As fontes divergem sobre
        qual é a exigência exata, então se ele aparecer como &quot;sem casa&quot;, tente uma casa vazia.
      </li>
    </ol>
    <ul className="mt-3 list-disc space-y-1 pl-6 text-sm text-gray-500 dark:text-gray-400">
      <li>Encontrar o Raikou na história, em Bleak Beach, só registra ele na Pokédex. Para ele morar com você, é preciso fazer amizade na ilha do boneco Pikachu.</li>
      <li>Você só visita uma ilha por dia, e ela muda às 5h do relógio do console. Se o lendário não veio, tente de novo no dia seguinte.</li>
      <li>O que você deixa na ilha se perde. Leve o que for guardar antes de voltar.</li>
      <li>Phione (boneco Starmie) e Cresselia (boneco Butterfree) dependem das DLCs indicadas nos cards acima.</li>
    </ul>

    <h2 className="mt-10 mb-4 text-xl font-extrabold text-gray-800 dark:text-white">Outros lendários e míticos</h2>
    <div className="grid gap-3 sm:grid-cols-2">
      {OTHER_LEGENDARIES.map((l) => (
        <article key={l.name} className={`${CARD} flex items-start gap-3`}>
          <img src={artworkUrl(l.id)} alt="" loading="lazy" width={72} height={72} className="h-18 w-18 shrink-0 object-contain" />
          <div>
            <h3 className="font-extrabold text-gray-800 dark:text-gray-100">{l.name}</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{l.how}</p>
          </div>
        </article>
      ))}
    </div>
    <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
      Kyogre faz parte da história e está no <Link to="/detonados/pokopia" className="underline hover:text-green-600">detonado</Link>.
    </p>

    <p className="mt-10 text-xs text-center text-gray-400">
      Dados conferidos em{' '}
      <a className="underline" href="https://serebii.net/pokemonpokopia/legendary.shtml" target="_blank" rel="noopener noreferrer">Serebii</a>.
    </p>
  </div>
);

export default PokopiaDreamIslands;
