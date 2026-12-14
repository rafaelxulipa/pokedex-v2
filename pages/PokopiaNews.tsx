import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { artworkUrl } from '../utils/pokemon';
import { activeCodes, DAZZLING_HABITATS, DAZZLING_POKEMON, DELIBIRD_REWARDS, delibirdPhase, NEWS_CHECKED, todayIso } from '../utils/pokopiaExtras';

const CARD = 'rounded-2xl bg-white dark:bg-dark-card border border-gray-100 dark:border-gray-800 p-4';
const H2 = 'mt-10 mb-3 text-xl font-extrabold text-gray-800 dark:text-white';
const TEXT = 'text-sm text-gray-500 dark:text-gray-400';

const formatDate = (iso: string) => iso.split('-').reverse().join('/');

const PokopiaNews: React.FC = () => {
  const today = todayIso();
  const codes = activeCodes(today);
  const phase = delibirdPhase(today);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Link to="/pokopia" className="inline-flex items-center gap-1 mb-4 text-sm font-semibold text-gray-500 hover:text-green-600">
        <ChevronLeft size={16} /> Pokopia
      </Link>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 dark:text-white">Novidades e códigos do Pokopia</h1>
      <p className={`mt-2 ${TEXT}`}>Informações conferidas em {formatDate(NEWS_CHECKED)}.</p>

      <h2 className={H2}>Códigos de Mystery Gift</h2>
      <p className={`mb-3 ${TEXT}`}>
        Depois do tutorial, com internet, use um PC fora do Pokémon Center: Get Items, Mystery Gifts, Get with Code/Password. Presentes sem código saem em
        Get via Internet. Cada um vale uma vez por save.
      </p>
      {codes.length === 0 && <p className={TEXT}>Nenhum código conhecido está ativo hoje.</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        {codes.map((c) => (
          <article key={c.reward} className={CARD}>
            <p className="font-mono text-lg font-extrabold text-green-700 dark:text-green-400 select-all">{c.code ?? 'Sem código'}</p>
            <p className="mt-1 text-sm text-gray-700 dark:text-gray-200">{c.reward}</p>
            <p className="mt-2 text-xs text-gray-400">Válido até {formatDate(c.until)}</p>
            {c.note && <p className="mt-1 text-xs text-amber-600">{c.note}</p>}
          </article>
        ))}
      </div>

      {(phase === 'part1' || phase === 'part2') && (
        <>
          <h2 className={H2}>Evento: Delibird's Gift Swap</h2>
          <div className={`${CARD} flex gap-4`}>
            <img src={artworkUrl(225)} alt="Delibird" width={96} height={96} className="h-24 w-24 shrink-0 object-contain" />
            <div className={`space-y-2 ${TEXT}`}>
              {phase === 'part1' && (
                <p>
                  <strong>Parte 1, de 11/12 a 26/12/2026:</strong> pegue caixas brancas e vermelhas nas{' '}
                  <Link to="/pokopia/ilhas-dos-sonhos" className="underline hover:text-green-600">Dream Islands</Link> e troque as brancas com Delibird.
                  Fazer uma festa rende um bolo para Delibird, que dá um item para a parte 2.
                </p>
              )}
              <p>
                <strong>Parte 2, de 26/12/2026 a 10/01/2027:</strong> caixas vermelhas das{' '}
                <Link to="/pokopia/ilhas-dos-sonhos" className="underline hover:text-green-600">Dream Islands</Link> valem itens de Ano Novo e uma festa
                especial libera os fogos da virada.
              </p>
            </div>
          </div>
        </>
      )}
      {phase === 'part1' && (
        <>
          <h3 className="mt-4 mb-2 font-extrabold text-gray-800 dark:text-gray-100">Trocas da parte 1</h3>
          <ul className="grid gap-x-6 sm:grid-cols-2">
            {DELIBIRD_REWARDS.map((r) => (
              <li key={r.item} className="flex justify-between gap-3 border-b border-gray-100 dark:border-gray-800 py-1.5 text-sm">
                <span className="text-gray-700 dark:text-gray-200">{r.qty ? `${r.qty}x ` : ''}{r.item}</span>
                <span className="shrink-0 font-bold text-gray-400">{r.cost} caixas</span>
              </li>
            ))}
          </ul>
        </>
      )}

      <h2 className={H2}>Versão 3.0.0 (09/12/2026)</h2>
      <ul className={`list-disc space-y-1 pl-5 ${TEXT}`}>
        <li>Câmera drone, decoração de fotos e álbum ampliado de 80 para 200 fotos.</li>
        <li>Busca de itens pela Pokédex, depois de comprar a melhoria na loja.</li>
        <li>Até 3 Cloud Islands por jogador.</li>
        <li>14 emotes de movimentos, prateleira industrial e molduras de Terastal e Mega Evolução.</li>
        <li>A atualização é obrigatória para jogar online.</li>
      </ul>

      <h2 className={H2}>DLC Dazzling Decorations (09/12/2026)</h2>
      <p className={`mb-3 ${TEXT}`}>Segunda parte do Expansion Pass, com acessórios, 20 Pokémon na Pokédex e 17 habitats. Requer o passe pago.</p>
      <div className="flex flex-wrap gap-2">
        {DAZZLING_POKEMON.map((p) => (
          <figure key={p.name} className="w-20 text-center">
            <img src={artworkUrl(p.id)} alt="" loading="lazy" width={64} height={64} className="mx-auto h-16 w-16 object-contain" />
            <figcaption className="text-xs font-semibold text-gray-600 dark:text-gray-300">{p.name}</figcaption>
          </figure>
        ))}
      </div>
      <p className={`mt-4 ${TEXT}`}>
        <strong>Habitats novos:</strong> {DAZZLING_HABITATS.join(', ')}. Veja os itens de cada um em{' '}
        <Link to="/pokopia/habitats" className="underline hover:text-green-600">Habitats</Link>.
      </p>

      <p className="mt-10 text-xs text-center text-gray-400">
        Fontes:{' '}
        <a className="underline" href="https://serebii.net/pokemonpokopia/events.shtml" target="_blank" rel="noopener noreferrer">Serebii</a>,{' '}
        <a className="underline" href="https://gamerant.com/pokemon-pokopia-codes-mystery-gifts/" target="_blank" rel="noopener noreferrer">GameRant</a> e{' '}
        <a className="underline" href="https://www.dexerto.com/wikis/pokopia/mystery-gift-codes-pokemon-pokopia/" target="_blank" rel="noopener noreferrer">Dexerto</a>.
      </p>
    </div>
  );
};

export default PokopiaNews;
