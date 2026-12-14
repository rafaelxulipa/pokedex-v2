import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Heart, Youtube } from 'lucide-react';
import { useGlobal } from '../context/GlobalContext';
import ManagedBy from './ManagedBy';
import { YOUTUBE_URL } from './YoutubePromo';

const COLUMNS: { title: string; links: { to: string; label: string }[] }[] = [
  {
    title: 'Explorar',
    links: [
      { to: '/', label: 'Pokédex' },
      { to: '/compare', label: 'Comparar Pokémon' },
      { to: '/team', label: 'Montador de time' },
      { to: '/iv-calculator', label: 'Calculadora de IV' },
    ],
  },
  {
    title: 'Guias',
    links: [
      { to: '/detonados', label: 'Detonados' },
      { to: '/pokopia', label: 'Pokopia' },
      { to: '/lets-go', label: "Let's Go Pikachu e Eevee" },
      { to: '/lets-go/catch-combo', label: 'Catch combo' },
    ],
  },
  {
    title: 'Jogar',
    links: [
      { to: '/quiz', label: 'Quem é esse Pokémon?' },
      { to: '/memory-game', label: 'Jogo da memória' },
    ],
  },
];

const Footer: React.FC = () => {
  const { t } = useGlobal();

  return (
    <footer className="mt-auto bg-white dark:bg-dark-card border-t border-gray-100 dark:border-gray-800 transition-colors">
      <div className="h-1 bg-linear-to-r from-red-500 via-amber-400 to-blue-500" />
      <div className="container mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:grid-cols-3 sm:gap-10 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2">
              <img src="/pokeball.png" alt="" width={32} height={32} className="h-8 w-8 object-contain" />
              <span className="text-xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                <span className="text-red-500">Rotom</span> Pokedex
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-600 dark:text-gray-300">
              Feito com <Heart size={14} className="inline -mt-0.5 fill-red-500 text-red-500" aria-label="amor" /> por um fã de Pokémon desde a Liga Índigo.
            </p>
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-lg"
            >
              <Youtube size={18} /> Lives de FireRed no YouTube
            </a>
          </div>

          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-xs font-extrabold uppercase tracking-widest text-gray-400">{column.title}</h2>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="inline-block text-sm font-medium text-gray-600 dark:text-gray-300 transition-all hover:translate-x-1 hover:text-red-500">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col items-center gap-4 border-t border-gray-100 dark:border-gray-800 py-6 text-center md:flex-row md:justify-between md:text-left">
          <div className="max-w-xl text-xs leading-relaxed text-gray-400">
            <p className="font-semibold text-gray-500 dark:text-gray-400">
              © {new Date().getFullYear()} Rotom Pokedex. {t.footer}
            </p>
            <p className="mt-1">Site de fã, sem vínculo com Nintendo, Game Freak ou The Pokémon Company.</p>
          </div>
          <div className="flex items-center gap-5">
            <ManagedBy />
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="rounded-full border border-gray-200 dark:border-gray-700 p-2.5 text-gray-500 dark:text-gray-400 transition-all hover:-translate-y-0.5 hover:border-red-400 hover:text-red-500"
              aria-label="Voltar ao topo"
              title="Voltar ao topo"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
