import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { STAMP_VALUES } from '../utils/pokopiaExtras';

const PokopiaStamps: React.FC = () => (
  <div className="container mx-auto px-4 py-8 max-w-3xl">
    <Link to="/pokopia" className="inline-flex items-center gap-1 mb-4 text-sm font-semibold text-gray-500 hover:text-green-600">
      <ChevronLeft size={16} /> Pokopia
    </Link>
    <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 dark:text-white">Carimbos do Pokopia</h1>
    <p className="mt-2 text-gray-500 dark:text-gray-400">
      Uma vez por dia, ao entrar no PC, você ganha um carimbo na cartela da semana. Na semana seguinte eles viram Life Coins, com a troca liberada na
      sexta-feira.
    </p>

    <h2 className="mt-8 mb-3 text-xl font-extrabold text-gray-800 dark:text-white">Quanto vale cada carimbo</h2>
    <table className="w-full overflow-hidden rounded-2xl bg-white dark:bg-dark-card text-sm">
      <thead>
        <tr className="text-left text-gray-400">
          <th className="px-4 py-2">Carimbo</th>
          <th className="px-4 py-2 text-right">Life Coins</th>
        </tr>
      </thead>
      <tbody>
        {STAMP_VALUES.map((s) => (
          <tr key={s.stamp} className="border-t border-gray-100 dark:border-gray-800">
            <td className="px-4 py-2 font-semibold text-gray-700 dark:text-gray-200">{s.stamp}</td>
            <td className="px-4 py-2 text-right font-extrabold text-green-700 dark:text-green-400">{s.coins}</td>
          </tr>
        ))}
      </tbody>
    </table>

    <h2 className="mt-8 mb-3 text-xl font-extrabold text-gray-800 dark:text-white">Dicas</h2>
    <ul className="list-disc space-y-2 pl-5 text-gray-600 dark:text-gray-300">
      <li>Completar os 5 espaços da cartela dá um bônus de 1.500 Life Coins.</li>
      <li>Com a cartela cheia antes da troca, você pode substituir um carimbo pelo do dia.</li>
      <li>Visitar a ilha de um amigo e usar o PC dele também dá carimbo. Cada ilha conta até 10 visitantes diferentes por dia.</li>
    </ul>

    <p className="mt-10 text-xs text-center text-gray-400">
      Dados conferidos em{' '}
      <a className="underline" href="https://serebii.net/pokemonpokopia/stampcard.shtml" target="_blank" rel="noopener noreferrer">Serebii</a>.
    </p>
  </div>
);

export default PokopiaStamps;
