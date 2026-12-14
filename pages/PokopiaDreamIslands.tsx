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
          {i.legendary && <img src={artworkUrl(i.legendary.id)} alt="" loading="lazy" width={72} height={72} className="h-18 w-18 object-contain" />}
        </article>
      ))}
    </div>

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
