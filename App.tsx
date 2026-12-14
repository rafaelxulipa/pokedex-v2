import React, { useState, useRef, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink, Navigate, useLocation } from 'react-router-dom';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { GlobalProvider, useGlobal } from './context/GlobalContext';
import { Youtube } from 'lucide-react';
import { YOUTUBE_URL } from './components/YoutubePromo';
import ManagedBy from './components/ManagedBy';
import Home from './pages/Home';
import PokemonDetails from './pages/PokemonDetails';
import Compare from './pages/Compare';
import MemoryGame from './pages/MemoryGame';
import Quiz from './pages/Quiz';
import Team from './pages/Team';
import IvCalculator from './pages/IvCalculator';
import PokopiaHub from './pages/PokopiaHub';
import PokopiaDreamIslands from './pages/PokopiaDreamIslands';
import PokopiaStamps from './pages/PokopiaStamps';
import PokopiaNews from './pages/PokopiaNews';
import PokopiaHabitats from './pages/PokopiaHabitats';
import PokopiaPokemon from './pages/PokopiaPokemon';
import PokopiaMap from './pages/PokopiaMap';
import PokopiaRoommates from './pages/PokopiaRoommates';
import PokopiaHousing from './pages/PokopiaHousing';
import PokopiaCrafting from './pages/PokopiaCrafting';
import PokopiaRecipes from './pages/PokopiaRecipes';
import PokopiaSpawns from './pages/PokopiaSpawns';
import PokopiaSpecialties from './pages/PokopiaSpecialties';
import Guides from './pages/Guides';
import Guide from './pages/Guide';
import LetsGo from './pages/LetsGo';
import CatchCombo from './pages/CatchCombo';
import NotFound from './pages/NotFound';
import Seo from './components/Seo';
import RotomCursor from './components/RotomCursor';
import { Moon, Sun, ChevronDown, Check, BrainCircuit, HelpCircle, Users, BookOpen, Calculator, Menu, X, Sprout } from 'lucide-react';
import { Language } from './translations';

// Language Options with Flags
const LANGUAGES: { code: Language; name: string; flag: string }[] = [
    { code: 'pt', name: 'Português', flag: '🇧🇷' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
];

// The site content is only in Portuguese for now, so the language picker is hidden. Set to true to show it again.
const SHOW_LANGUAGE_SWITCH = false;

const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useGlobal();
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isToolsOpen, setIsToolsOpen] = useState(false);
  const toolsRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  useEffect(() => setIsToolsOpen(false), [location.pathname]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
      if (toolsRef.current && !toolsRef.current.contains(event.target as Node)) {
        setIsToolsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentLang = LANGUAGES.find(l => l.code === language) || LANGUAGES[0];

  return (
    <header className="sticky top-0 z-50 bg-white/70 dark:bg-dark-bg/70 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 transition-all duration-300">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
           <div className="relative w-9 h-9 transition-transform group-hover:rotate-12 duration-300">
             <div className="absolute inset-0 bg-linear-to-br from-red-500 to-red-600 rounded-full shadow-lg"></div>
             <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-900 z-10"></div>
             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white border-[3px] border-gray-900 rounded-full z-20"></div>
           </div>
           <span className="hidden min-[420px]:inline text-lg sm:text-xl md:text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            <span className="text-red-500">Rotom</span> Pokedex
           </span>
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-3">
          {/* Feature links: icons from md up, a menu on small screens */}
          {(() => {
            const links = [
              { to: '/detonados', title: t.guides.title, icon: <BookOpen size={20} /> },
              { to: '/team', title: t.team.title, icon: <Users size={20} /> },
              { to: '/iv-calculator', title: t.ivCalc.nav, icon: <Calculator size={20} /> },
              { to: '/pokopia', title: 'Pokopia', icon: <Sprout size={20} /> },
              { to: '/quiz', title: t.quiz.title, icon: <HelpCircle size={20} /> },
              { to: '/memory-game', title: t.memoryGame.title, icon: <BrainCircuit size={20} /> },
            ];
            return (
              <>
                <div className="hidden md:flex items-center gap-3">
                  {links.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      className={({ isActive }) =>
                        `p-2.5 rounded-xl transition-all hover:scale-110 shadow-xs border ${
                          isActive
                            ? 'bg-blue-500 text-white border-blue-600 dark:bg-blue-600 dark:border-blue-700'
                            : 'bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 border-gray-200 dark:border-gray-700'
                        }`
                      }
                      title={link.title}
                      aria-label={link.title}
                    >
                      {link.icon}
                    </NavLink>
                  ))}
                </div>
                <div className="relative md:hidden" ref={toolsRef}>
                  <button
                    onClick={() => setIsToolsOpen((open) => !open)}
                    className="p-2 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-blue-400 border border-gray-200 dark:border-gray-700"
                    aria-label="Menu"
                    aria-expanded={isToolsOpen}
                  >
                    {isToolsOpen ? <X size={20} /> : <Menu size={20} />}
                  </button>
                  {isToolsOpen && (
                    <div className="absolute top-full right-0 mt-2 w-56 bg-white dark:bg-dark-card rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden py-1 animate-fade-in z-50">
                      {links.map((link) => (
                        <NavLink
                          key={link.to}
                          to={link.to}
                          className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors ${
                              isActive
                                ? 'text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/20'
                                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                            }`
                          }
                        >
                          {link.icon}
                          <span>{link.title}</span>
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              </>
            );
          })()}

          {/* Custom Language Dropdown */}
          {SHOW_LANGUAGE_SWITCH && (
          <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all border border-gray-200 dark:border-gray-700"
            >
                <span className="text-lg leading-none">{currentLang.flag}</span>
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 hidden sm:inline">{currentLang.name}</span>
                <ChevronDown size={14} className={`text-gray-500 transition-transform ${isLangMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {isLangMenuOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-dark-card rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden py-1 animate-fade-in z-50">
                    {LANGUAGES.map((lang) => (
                        <button
                            key={lang.code}
                            onClick={() => {
                                setLanguage(lang.code);
                                setIsLangMenuOpen(false);
                            }}
                            className={`w-full flex items-center justify-between px-4 py-3 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${language === lang.code ? 'text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/20' : 'text-gray-700 dark:text-gray-300'}`}
                        >
                            <div className="flex items-center gap-3">
                                <span className="text-xl leading-none">{lang.flag}</span>
                                <span>{lang.name}</span>
                            </div>
                            {language === lang.code && <Check size={16} />}
                        </button>
                    ))}
                </div>
            )}
          </div>
          )}

          <button
            onClick={toggleTheme}
            className="p-2 sm:p-2.5 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-yellow-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all hover:scale-110 shadow-xs border border-gray-200 dark:border-gray-700"
            aria-label={t.toggleTheme}
          >
            {theme === 'light' ? <Moon size={20} fill="currentColor" className="text-gray-400" /> : <Sun size={20} fill="currentColor" />}
          </button>
        </div>
      </div>
    </header>
  );
};

// Old links used the hash router (/#/team). Send them to the clean URL.
const LegacyHashRedirect: React.FC = () => {
  const location = useLocation();
  if (location.pathname === '/' && location.hash.startsWith('#/')) {
    return <Navigate to={location.hash.slice(1)} replace />;
  }
  return null;
};

const Footer: React.FC = () => {
    const { t } = useGlobal();
    return (
        <footer className="py-12 mt-auto text-center border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-dark-card transition-colors">
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                © {new Date().getFullYear()} Rotom Pokedex. <span className="text-red-500">♥</span> {t.footer}
            </p>
            <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-3 text-sm font-semibold text-red-600 dark:text-red-400 hover:underline"
            >
                <Youtube size={18} /> Lives de Pokémon FireRed no YouTube
            </a>
            <div className="mt-3">
                <Link to="/lets-go" className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline">
                    Pokédex de Let's Go Pikachu e Eevee
                </Link>
            </div>
            <div className="mt-6">
                <ManagedBy />
            </div>
        </footer>
    );
}

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <GlobalProvider>
        <Router>
          <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0f0f0f] transition-colors duration-300 font-sans selection:bg-red-500 selection:text-white cursor-none-if-needed">
            <LegacyHashRedirect />
            <RotomCursor />
            <Header />
            <main className="grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/pokemon/:id" element={<PokemonDetails />} />
                <Route path="/compare" element={<><Seo title="Comparar Pokémon" description="Compare o status, os tipos e as habilidades de 2 a 4 Pokémon lado a lado." path="/compare" /><Compare /></>} />
                <Route path="/memory-game" element={<><Seo title="Jogo da Memória Pokémon" description="Jogo da memória com Pokémon: três níveis, escolha de geração, modo shiny e recordes." path="/memory-game" /><MemoryGame /></>} />
                <Route path="/quiz" element={<><Seo title="Quiz: Quem é esse Pokémon?" description="Adivinhe o Pokémon pela silhueta. Modo livre por geração e desafio do dia com as mesmas perguntas para todos." path="/quiz" /><Quiz /></>} />
                <Route path="/team" element={<><Seo title="Montador de Time Pokémon" description="Monte um time de até 6 Pokémon e veja as fraquezas e a cobertura de tipos. Compartilhe o time por link." path="/team" /><Team /></>} />
                <Route path="/iv-calculator" element={<><Seo title="Calculadora de IV Pokémon" description="Descubra os IVs do seu Pokémon a partir dos status, nível, natureza e EVs. Aceita vários níveis para reduzir a faixa." path="/iv-calculator" /><IvCalculator /></>} />
                <Route path="/pokopia" element={<><Seo title="Pokémon Pokopia: ferramentas e guias" description="Habitats, lista de Pokémon e detonado em português de Pokémon Pokopia." path="/pokopia" /><PokopiaHub /></>} />
                <Route path="/pokopia/habitats" element={<><Seo title="Habitats do Pokopia" description="Todos os habitats de Pokémon Pokopia com os itens necessários e os Pokémon que cada um atrai." path="/pokopia/habitats" /><PokopiaHabitats /></>} />
                <Route path="/pokopia/pokemon" element={<><Seo title="Pokémon do Pokopia" description="Lista dos Pokémon de Pokémon Pokopia e os habitats onde cada um aparece." path="/pokopia/pokemon" /><PokopiaPokemon /></>} />
                <Route path="/pokopia/onde-encontrar" element={<><Seo title="Onde encontrar cada Pokémon no Pokopia" description="Veja em quais habitats cada Pokémon de Pokémon Pokopia aparece, com raridade, horário, clima e região." path="/pokopia/onde-encontrar" /><PokopiaSpawns /></>} />
                <Route path="/pokopia/craft" element={<><Seo title="Receitas de craft do Pokopia" description="Todos os itens que a bancada faz em Pokémon Pokopia, com materiais e onde conseguir cada receita." path="/pokopia/craft" /><PokopiaCrafting /></>} />
                <Route path="/pokopia/receitas" element={<><Seo title="Receitas de culinária do Pokopia" description="As 34 receitas de culinária de Pokémon Pokopia, com ingredientes, ajudantes e o movimento que cada prato fortalece." path="/pokopia/receitas" /><PokopiaRecipes /></>} />
                <Route path="/pokopia/moradia" element={<><Seo title="Calculadora de moradia do Pokopia" description="Agrupe os seus Pokémon em casas de Pokémon Pokopia para maximizar as preferências em comum." path="/pokopia/moradia" /><PokopiaHousing /></>} />
                <Route path="/pokopia/especialidades" element={<><Seo title="Guia de especialidades do Pokopia" description="Encontre os Pokémon ajudantes de Pokémon Pokopia por especialidade e por região." path="/pokopia/especialidades" /><PokopiaSpecialties /></>} />
                <Route path="/pokopia/ilhas-dos-sonhos" element={<><Seo title="Dream Islands e lendários do Pokopia" description="Como visitar as Dream Islands em Pokémon Pokopia, o que cada boneco libera e como conseguir os lendários." path="/pokopia/ilhas-dos-sonhos" /><PokopiaDreamIslands /></>} />
                <Route path="/pokopia/novidades" element={<><Seo title="Novidades e códigos do Pokopia" description="Códigos de Mystery Gift, evento atual e as novidades mais recentes de Pokémon Pokopia." path="/pokopia/novidades" /><PokopiaNews /></>} />
                <Route path="/pokopia/carimbos" element={<><Seo title="Carimbos do Pokopia" description="Como funciona a cartela de carimbos de Pokémon Pokopia e quantas Life Coins cada carimbo vale." path="/pokopia/carimbos" /><PokopiaStamps /></>} />
                <Route path="/pokopia/colegas" element={<><Seo title="Calculadora de colegas de casa do Pokopia" description="Veja quais Pokémon combinam mais com o seu e monte casas em Pokémon Pokopia pelas preferências em comum." path="/pokopia/colegas" /><PokopiaRoommates /></>} />
                <Route path="/pokopia/mapa" element={<><Seo title="Mapa do Pokopia" description="Mapa interativo de Pokémon Pokopia com receitas, bancadas, Centros Pokémon, diários e itens colecionáveis de cada área." path="/pokopia/mapa" /><PokopiaMap /></>} />
                <Route path="/lets-go" element={<LetsGo />} />
                <Route path="/lets-go/catch-combo" element={<CatchCombo />} />
                <Route path="/detonados" element={<Guides />} />
                <Route path="/detonados/:slug" element={<Guide />} />
                <Route path="/detonados/:slug/:n" element={<Guide />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </GlobalProvider>
    </ThemeProvider>
  );
};

export default App;
