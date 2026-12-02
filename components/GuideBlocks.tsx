import React, { useEffect, useState } from 'react';
import { Lightbulb, TriangleAlert, Gift, Sparkles, StickyNote, Route, X } from 'lucide-react';
import { GuideBlock, GuideImage, GuideRun, GuideTeam } from '../types';
import { Link } from 'react-router-dom';
import { artworkUrl, SPRITE_BASE } from '../utils/pokemon';
import { guideAsset } from '../services/guides';
import AdSense from './AdSense';
import { useGlobal } from '../context/GlobalContext';

const Runs: React.FC<{ runs: GuideRun[] }> = ({ runs }) => (
  <>
    {runs.map((run, i) => {
      let node: React.ReactNode = run.t;
      if (run.b) node = <strong className="font-bold text-gray-900 dark:text-white">{node}</strong>;
      if (run.i) node = <em>{node}</em>;
      return <React.Fragment key={i}>{node}</React.Fragment>;
    })}
  </>
);

const CALLOUTS = {
  tip: { label: 'Dica', icon: Lightbulb, box: 'bg-green-50 dark:bg-green-900/20 border-green-500', text: 'text-green-700 dark:text-green-300' },
  warning: { label: 'Atenção', icon: TriangleAlert, box: 'bg-orange-50 dark:bg-orange-900/20 border-orange-500', text: 'text-orange-700 dark:text-orange-300' },
  reward: { label: 'Recompensa', icon: Gift, box: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500', text: 'text-yellow-700 dark:text-yellow-300' },
  trivia: { label: 'Curiosidade', icon: Sparkles, box: 'bg-blue-50 dark:bg-blue-900/20 border-blue-500', text: 'text-blue-700 dark:text-blue-300' },
  note: { label: 'Nota', icon: StickyNote, box: 'bg-blue-50 dark:bg-blue-900/20 border-blue-500', text: 'text-blue-700 dark:text-blue-300' },
} as const;

// A trainer's team: portrait, name and one line per Pokémon (icons come from the PokéAPI sprites)
const TeamCard: React.FC<{ team: GuideTeam; slug: string; accent: string }> = ({ team, slug, accent }) => (
  <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-dark-card shadow-xs overflow-hidden">
    <div className="flex items-center gap-3 px-4 py-3 text-white" style={{ backgroundColor: accent }}>
      {team.portrait && (
        <img src={guideAsset(slug, team.portrait.src)} alt="" width={team.portrait.w} height={team.portrait.h} loading="lazy" className="h-12 w-auto rounded-lg bg-white/20" />
      )}
      <div className="min-w-0">
        {team.label && (
          <p className="flex items-center gap-1.5 text-xs font-semibold text-white/80">
            {team.starter && <img src={`${SPRITE_BASE}/${team.starter}.png`} alt="" width={24} height={24} className="h-6 w-6" />}
            {team.label}
          </p>
        )}
        <p className="font-extrabold leading-tight">{team.trainer} usa:</p>
      </div>
    </div>
    <ul className="divide-y divide-gray-100 dark:divide-gray-800">
      {team.members.map((m, i) => (
        <li key={i} className="flex items-center gap-3 px-4 py-1.5">
          {m.id ? (
            <img src={`${SPRITE_BASE}/${m.id}.png`} alt="" width={48} height={48} loading="lazy" className="h-12 w-12 shrink-0 [image-rendering:pixelated]" />
          ) : (
            <span className="h-12 w-12 shrink-0" />
          )}
          <span className="flex-1 min-w-0">
            <span className="block text-sm font-bold text-gray-800 dark:text-gray-100">{m.name}</span>
            {m.note && <span className="block text-xs text-gray-500 dark:text-gray-400">{m.note}</span>}
          </span>
          <span className="text-sm font-bold tabular-nums" style={{ color: accent }}>Nv. {m.lv}</span>
        </li>
      ))}
    </ul>
    {team.note && <p className="px-4 py-2 text-xs text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-gray-800">{team.note}</p>}
  </div>
);

/** Numbered walkthrough steps, highlighted as a timeline card in the guide colour. */
const Steps: React.FC<{ items: GuideRun[][]; start?: number; accent: string }> = ({ items, start = 1, accent }) => (
  <div
    className="my-6 rounded-3xl border p-4 sm:p-6 shadow-sm"
    style={{ borderColor: `${accent}40`, background: `linear-gradient(135deg, ${accent}1f, ${accent}08 60%, transparent)` }}
  >
    <p className="flex items-center gap-2 mb-4 text-xs font-bold uppercase tracking-widest text-gray-900 dark:text-white">
      <span className="grid place-items-center w-7 h-7 rounded-lg text-white" style={{ backgroundColor: accent }}>
        <Route size={15} />
      </span>
      Passo a passo
    </p>
    <ol start={start}>
      {items.map((runs, i) => (
        <li key={i} className="group relative flex gap-3 sm:gap-4 pb-3 last:pb-0">
          {i < items.length - 1 && (
            <span aria-hidden="true" className="absolute left-4 top-10 bottom-0 w-0.5 -translate-x-1/2 rounded-full" style={{ backgroundColor: `${accent}4d` }} />
          )}
          <span
            aria-hidden="true"
            className="relative mt-1 grid place-items-center shrink-0 w-8 h-8 rounded-full text-sm font-bold tabular-nums text-white shadow-md transition-transform group-hover:scale-110"
            style={{ backgroundColor: accent, boxShadow: `0 0 0 4px ${accent}26` }}
          >
            {start + i}
          </span>
          <div className="flex-1 min-w-0 rounded-2xl border border-gray-100 dark:border-white/5 bg-white/80 dark:bg-gray-900/60 px-4 py-2 text-[16px] leading-7 text-gray-700 dark:text-gray-200">
            <Runs runs={runs} />
          </div>
        </li>
      ))}
    </ol>
  </div>
);

interface GuideBlocksProps {
  slug: string;
  blocks: GuideBlock[];
  accent: string;
  adBefore?: number; // index of the block that an ad is placed before
}

const GuideBlocks: React.FC<GuideBlocksProps> = ({ slug, blocks, accent, adBefore }) => {
  const { t } = useGlobal();
  const [zoom, setZoom] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setZoom(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoom]);

  // One picture. Cards (cropped trainer cards/tables) sit on a white panel like in the PDF.
  const picture = (img: GuideImage, alt: string, card = false) => {
    const image = (
      <img
        src={guideAsset(slug, img.src)}
        alt={alt}
        width={img.w}
        height={img.h}
        loading="lazy"
        decoding="async"
        className={`w-full h-auto ${card ? 'rounded-xl' : 'rounded-xl shadow-sm bg-gray-200 dark:bg-gray-800'}`}
      />
    );
    return (
      <button
        type="button"
        onClick={() => setZoom({ src: guideAsset(slug, img.src), alt })}
        className={`block w-full cursor-zoom-in text-left ${card ? 'bg-white p-1.5 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-xs' : ''}`}
        aria-label={alt || t.guides.zoomImage}
      >
        {image}
      </button>
    );
  };

  // Width of a single picture, following its size in the original layout (but never tiny on phones)
  const singleWidth = (img: GuideImage): React.CSSProperties => {
    if (img.natural) return { width: img.w, maxWidth: '100%' };
    const fw = img.fw ?? 1;
    return { width: `max(${fw * 100}%, min(100%, 280px))`, maxWidth: Math.max(img.w, 320) };
  };

  return (
    <div className="guide-content">
      {blocks.map((block, index) => {
        const element = (() => {
        switch (block.t) {
          case 'h2':
            return (
              <div key={index} id={block.id} className="scroll-mt-24 mt-12 mb-4 first:mt-0">
                <h2 className="flex items-center gap-3 text-2xl font-extrabold text-gray-900 dark:text-white">
                  <span className="inline-block w-1.5 h-7 rounded-full shrink-0" style={{ backgroundColor: accent }} />
                  {block.text}
                </h2>
                {block.sub && <p className="mt-1 ml-[18px] text-sm font-medium text-gray-500 dark:text-gray-400">{block.sub}</p>}
              </div>
            );
          case 'h3':
            return (
              <h3 key={index} id={block.id} className="scroll-mt-24 mt-8 mb-2 text-lg font-bold text-gray-800 dark:text-gray-100">
                {block.text}
              </h3>
            );
          case 'p':
            return (
              <p key={index} className="mb-4 text-[17px] leading-8 text-gray-700 dark:text-gray-300">
                <Runs runs={block.runs} />
              </p>
            );
          case 'mons':
            return (
              <div key={index} className="my-8 rounded-3xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-dark-card shadow-xs p-4">
                {block.title && <p className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-400">{block.title}</p>}
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                  {block.items.map((m) => (
                    <Link
                      key={m.id}
                      to={`/pokemon/${m.id}`}
                      className="group flex flex-col items-center p-2 rounded-2xl bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                      <img src={artworkUrl(m.id)} alt={m.name} loading="lazy" width={96} height={96} className="h-20 w-20 sm:h-24 sm:w-24 object-contain drop-shadow-sm transition-transform group-hover:scale-110" />
                      <span className="mt-1 text-xs font-bold text-gray-700 dark:text-gray-200 text-center leading-tight">{m.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          case 'figs':
            return (
              <figure key={index} className="my-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {block.items.map((img) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setZoom({ src: img.src, alt: img.alt })}
                      className="group block cursor-zoom-in text-left"
                      aria-label={img.alt}
                    >
                      <img src={img.src} alt={img.alt} width={img.w} height={img.h} loading="lazy" decoding="async" className="w-full h-auto rounded-2xl shadow-sm bg-gray-200 dark:bg-gray-800 transition-transform group-hover:scale-[1.02]" />
                      {img.label && <span className="block mt-1.5 text-xs font-semibold text-gray-600 dark:text-gray-300 text-center">{img.label}</span>}
                    </button>
                  ))}
                </div>
                {block.caption && (
                  <figcaption className="mt-2 text-center text-gray-500 dark:text-gray-400">
                    {block.caption && <span className="block text-sm">{block.caption}</span>}
                  </figcaption>
                )}
              </figure>
            );
          case 'list':
            if (block.ordered) return <Steps key={index} items={block.items} start={block.start} accent={accent} />;
            return (
              <ul key={index} className="mb-4 ml-6 space-y-2 text-[17px] leading-8 text-gray-700 dark:text-gray-300 list-disc marker:text-gray-400">
                {block.items.map((runs, i) => (
                  <li key={i} className="pl-1">
                    <Runs runs={runs} />
                  </li>
                ))}
              </ul>
            );
          case 'callout': {
            const style = CALLOUTS[block.kind] ?? CALLOUTS.note;
            const Icon = style.icon;
            return (
              <aside key={index} className={`my-6 rounded-2xl border-l-4 p-4 ${style.box}`}>
                <p className={`flex items-center gap-2 mb-1 text-xs font-bold uppercase tracking-widest ${style.text}`}>
                  <Icon size={14} /> {style.label}
                </p>
                {block.paras.map((runs, i) => (
                  <p key={i} className="text-[15px] leading-7 text-gray-700 dark:text-gray-200">
                    <Runs runs={runs} />
                  </p>
                ))}
              </aside>
            );
          }
          case 'img':
          case 'card': {
            const alt = block.t === 'card' ? block.alt : block.caption ?? '';
            return (
              <figure key={index} className="my-6 flex flex-col items-center">
                <div style={singleWidth(block)}>{picture(block, alt, block.t === 'card')}</div>
                {block.t === 'img' && block.caption && (
                  <figcaption className="mt-2 text-sm text-gray-500 dark:text-gray-400 text-center">{block.caption}</figcaption>
                )}
              </figure>
            );
          }
          case 'gallery': {
            const total = Math.min(1, block.imgs.reduce((sum, img) => sum + (img.fw ?? 0.5), 0));
            return (
              <figure key={index} className="my-6 flex flex-col items-center">
                <div className="flex flex-wrap justify-center items-start gap-2" style={{ width: `${Math.max(total, 0.3) * 100}%`, minWidth: 'min(100%, 260px)' }}>
                  {block.imgs.map((img, i) => (
                    <div key={i} style={img.natural ? { flex: 'none', width: img.w, maxWidth: '100%' } : { flex: `${img.fw ?? 0.5} 1 0%`, minWidth: 72 }}>
                      {picture(img, img.alt ?? block.caption ?? '', !!img.card)}
                    </div>
                  ))}
                </div>
                {block.caption && <figcaption className="mt-2 text-sm text-gray-500 dark:text-gray-400 text-center">{block.caption}</figcaption>}
              </figure>
            );
          }
          case 'team':
            return (
              <div key={index} className="my-6 mx-auto max-w-sm">
                <TeamCard team={block} slug={slug} accent={accent} />
              </div>
            );
          case 'teams':
            return (
              <div key={index} className="my-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {block.teams.map((team, i) => (
                  <TeamCard key={i} team={team} slug={slug} accent={accent} />
                ))}
              </div>
            );
          case 'table':
            return (
              <div key={index} className="my-6 overflow-x-auto rounded-2xl border border-gray-100 dark:border-gray-800">
                <table className="w-full text-sm">
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r} className={r === 0 && row.every((c) => c.b) ? 'bg-gray-50 dark:bg-gray-800/50' : ''}>
                        {row.map((cell, c) => (
                          <td
                            key={c}
                            rowSpan={cell.rs}
                            className={`px-3 py-2 border-b border-gray-100 dark:border-gray-800 text-gray-700 dark:text-gray-300 ${cell.b ? 'font-bold text-gray-900 dark:text-white' : ''}`}
                          >
                            {cell.t}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case 'caption':
            return <p key={index} className="mb-4 text-sm text-gray-500 dark:text-gray-400 text-center">{block.text}</p>;
          default:
            return null;
        }
        })();
        return (
          <React.Fragment key={index}>
            {index === adBefore && (
              <div className="my-10">
                <span className="block mb-2 text-center text-[10px] uppercase tracking-widest text-gray-400">{t.advertisement}</span>
                <AdSense format="horizontal" className="min-h-[100px]" slot="7629704157" />
              </div>
            )}
            {element}
          </React.Fragment>
        );
      })}

      {zoom && (
        <div
          className="fixed inset-0 z-[10000] bg-black/90 flex items-center justify-center p-4 cursor-zoom-out animate-fade-in"
          onClick={() => setZoom(null)}
          role="dialog"
          aria-modal="true"
        >
          <button className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20" aria-label={t.close}>
            <X size={24} />
          </button>
          <img src={zoom.src} alt={zoom.alt} className="max-w-full max-h-full object-contain rounded-lg" />
        </div>
      )}
    </div>
  );
};

export default GuideBlocks;
