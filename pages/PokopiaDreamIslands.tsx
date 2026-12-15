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
        <strong>Prepare o Rock Smash.</strong> Coma um Hamburger Steak antes de entrar, porque ele reforça o Rock Smash e você precisa disso para quebrar os
        blocos que fecham o lendário.
      </li>
      <li>
        <strong>Confira se ele está lá.</strong> Assim que chegar, abra a Pokédex e filtre por &quot;Nesta área&quot; (In this area). Normalmente só aparecem Ditto e
        Drifloon. Se houver uma entrada extra com interrogação ou silhueta, tem um lendário na ilha hoje.
      </li>
      <li>
        <strong>Entre nas cavernas do centro.</strong> O lendário sempre fica no sistema de cavernas do meio da ilha. Siga os caminhos para baixo até achar uma
        área fechada por blocos diferentes do resto (veja a lista abaixo) e quebre com Rock Smash.
      </li>
      <li>
        <strong>Converse com ele.</strong> O Pokémon é registrado na Pokédex e passa a seguir você. Pegue também os 3 Rare Pokémetal que ficam atrás dele e
        volte para o Drifloon para sair da ilha.
      </li>
      <li>
        <strong>Coloque ele em um habitat.</strong> De volta à sua cidade, ele pode morar em qualquer habitat que você construir.
      </li>
    </ol>
    <div className="mt-3 grid gap-3 sm:grid-cols-2">
      {[
        ['Raikou', 'Ilha do oceano (boneco Pikachu). Procure uma área com blocos de aço e algumas frestas na parede.'],
        ['Entei', 'Ilha vulcânica (boneco Arcanine). No centro da montanha, um canto fechado por Lava Blocks.'],
        ['Suicune', 'Ilha do deserto (boneco Eevee). Siga as cavernas até achar Ice, que é raro, e quebre para chegar nele.'],
        ['Mewtwo', 'Ilha do céu (boneco Dragonite). Há duas entradas no centro. Procure uma seção de aço que parece uma jaula.'],
      ].map(([name, tip]) => (
        <div key={name} className={`${CARD} text-sm`}>
          <h3 className="font-extrabold text-gray-800 dark:text-gray-100">{name}</h3>
          <p className="mt-1 text-gray-500 dark:text-gray-400">{tip}</p>
        </div>
      ))}
    </div>
    <ul className="mt-3 list-disc space-y-1 pl-6 text-sm text-gray-500 dark:text-gray-400">
      <li>Os bonecos Pikachu e Eevee aparecem em Bleak Beach, e todos podem ser comprados no Pokémon Center de Palette Town conforme o nível do ambiente sobe. Também podem estar em pontos brilhantes no chão.</li>
      <li>A Dream Island libera já na história de Withered Wasteland, mas você só consegue trazer o lendário depois de ter Cozinha e Hamburger Steak.</li>
      <li>Com Raikou, Entei e Suicune como amigos você ganha a receita do Clear Bell, usada para chamar o Ho-Oh.</li>
      <li>Encontrar o Raikou na história, em Bleak Beach, só registra ele na Pokédex. Para ele morar com você, é preciso fazer amizade na ilha do boneco Pikachu. O mesmo vale para o Mewtwo, que você encontra no fim de Sparkling Skylands.</li>
      <li>Você só visita uma ilha por dia, e ela muda às 5h do relógio do console. Se o lendário não veio, tente de novo no dia seguinte. O que você deixa na ilha se perde.</li>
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
