// Extra Pokémon Pokopia reference data, checked against serebii.net/pokemonpokopia.

export const LITTER_DROPS: Record<string, string> = Object.fromEntries(
  (
    [
      ['Leaf', ['Venusaur', 'Vileplume']],
      ['Vine Rope', ['Bellsprout', 'Weepinbell', 'Tangela', 'Tangrowth', 'Snivy', 'Servine', 'Serperior']],
      ['Sturdy Stick', ['Cacturne']],
      ['Honey', ['Combee', 'Butterfree']],
      ['Small Log', ['Haxorus']],
      ['Nonburnable Garbage', ['Grimer', 'Muk', 'Garbodor', 'Dhelmise']],
      ['Stone', ['Blissey', 'Rampardos', 'Bastiodon', 'Tyrantrum', 'Aurorus']],
      ['Twine', ['Caterpie', 'Metapod', 'Spinarak', 'Ariados', 'Larvesta', 'Volcarona']],
      ['Fluff', ['Mareep', 'Flaaffy', 'Swablu', 'Altaria', 'Jumpluff']],
      ['Squishy Clay', ['Paldean Wooper', 'Clodsire', 'Trapinch']],
      ['Iron Ore', ['Glimmet', 'Glimmora']],
      ['Stardust', ['Jirachi']],
      ['Seashell', ['Shellder', 'Cloyster']],
      ['Black Paint', ['Seadra', 'Kingdra']],
      ['White Paint', ['Milcery']],
    ] as [string, string[]][]
  ).flatMap(([item, mons]) => mons.map((mon) => [mon, item]))
);

export const SPECIALTY_DESC: Record<string, string> = {
  Appraise: 'Avalia as relíquias perdidas que você encontra (Professor Tangrowth).',
  Build: 'Lidera os projetos de construção.',
  Bulldoze: 'Lidera demolições, reconstruções e mudanças.',
  Burn: 'Põe fogo em objetos inflamáveis e transforma Squishy Clay em Brick.',
  Chop: 'Transforma Small Logs em Lumber.',
  Collect: 'Troca itens raros por determinados itens.',
  Crush: 'Tritura materiais para virarem outros recursos.',
  Dj: 'Toca CDs de música (DJ Rotom).',
  'Dream Island': 'Leva você até uma Dream Island.',
  Eat: 'Oferecer comida pode ativar um bônus (Mosslax).',
  Engineer: 'Lidera as obras gigantes (Tinkmaster).',
  Explode: 'É disparado de um canhão e destrói o que atinge.',
  Fly: 'Leva você voando até o Pokémon que está procurando.',
  Gather: 'Recolhe itens do chão e guarda na caixa comunitária.',
  'Gather Honey': 'Troca mel por móveis.',
  Generate: 'Gera eletricidade para as máquinas.',
  Grow: 'Acelera o crescimento das plantas.',
  Hype: 'Dança ao som de música e melhora o humor.',
  Illuminate: 'Ilumina a cidade inteira (Peakychu).',
  Litter: 'Deixa materiais úteis perto de casa.',
  Paint: 'Muda a cor de itens como móveis (Smearguru).',
  Party: 'Ajuda a preparar a comida das festas (Chef Dente).',
  Rarify: 'Transforma Star Pieces em Pokémetal raro.',
  Recycle: 'Transforma lixo em minério de ferro e Wastepaper em Paper.',
  Scrub: 'Limpa pérolas encardidas até ficarem brilhantes.',
  Search: 'Ajuda a encontrar itens enterrados.',
  Storage: 'Guarda os seus itens.',
  Teleport: 'Teleporta você até o Pokémon que está procurando.',
  Trade: 'Troca itens com você no caixa.',
  Transform: 'Melhora os movimentos do Ditto.',
  Trendsetting: 'Mostra acessórios na loja e avalia fotos estilosas.',
  Water: 'Rega campos e plantas próximas com uma bacia cheia.',
  Yawn: 'Informa o nível de umidade.',
};

// Keyed by the flavor names used in public/pokopia/recipes.json
export const MOSSLAX_BOOSTS: { flavor: string; effect: string }[] = [
  { flavor: 'None', effect: 'A amizade com os Pokémon cresce mais rápido.' },
  { flavor: 'Sweet', effect: 'Aparecem mais Ancient Artefacts em cada área.' },
  { flavor: 'Bitter', effect: 'Mais ondulações, redemoinhos e mel, onde aparecem itens raros.' },
  { flavor: 'Sour', effect: 'A loja oferece itens bons com mais frequência e desconto.' },
  { flavor: 'Dry', effect: 'Pokémon de penas raras (Lugia e Ho-Oh) passam com mais frequência.' },
  { flavor: 'Spicy', effect: 'Os Pokémon aparecem com mais frequência nos habitats.' },
];

export interface DreamIsland {
  doll: string;
  resources: string[];
  legendary?: { name: string; id: number };
  /** Pokémon do boneco, usado como imagem do card */
  mon?: number;
  dlc?: string;
}

export const DREAM_ISLANDS: DreamIsland[] = [
  { doll: 'Pikachu Doll', resources: ['Twine', 'Seaglass Fragments', 'Seashell'], mon: 25, legendary: { name: 'Raikou', id: 243 } },
  { doll: 'Eevee Doll', resources: ['Leppa Berry', 'Vine Rope', 'Glowing Mushrooms'], mon: 133, legendary: { name: 'Suicune', id: 245 } },
  { doll: 'Arcanine Doll', resources: ['Iron Ore', 'Gold Ore', 'Glowing Stone'], mon: 59, legendary: { name: 'Entei', id: 244 } },
  { doll: 'Dragonite Doll', resources: ['Wastepaper', 'Pokémetal', 'Crystal Fragment'], mon: 149, legendary: { name: 'Mewtwo', id: 150 } },
  { doll: 'Clefairy Doll', resources: ['Cave Mushrooms', 'Copper Ore', 'Limestone'], mon: 35 },
  { doll: 'Starmie Doll', resources: ['Sea Grapes', 'Small Coral', 'Grubby Pearl'], mon: 121, legendary: { name: 'Phione', id: 489 }, dlc: 'Bubbly Basin' },
  { doll: 'Butterfree Doll', resources: ['Lovely Flowers', 'Ribbon', 'Large Lost Stylish Relic'], mon: 12, legendary: { name: 'Cresselia', id: 488 }, dlc: 'Dazzling Decorations' },
  { doll: 'Ditto Doll ou Substitute Doll', resources: ['Ilha aleatória'], mon: 132 },
];

export const OTHER_LEGENDARIES: { name: string; id: number; how: string }[] = [
  { name: 'Articuno', id: 144, how: 'Construa o kit Freezing Chambers em Palette Town: 15 Pokémon, 50 Stone, 50 Ice, 10 Crystal Fragments e 10 Pokémetal.' },
  { name: 'Zapdos', id: 145, how: 'Construa o kit Abandoned Power Plant em Palette Town: 15 Pokémon, 50 Copper Ingot, 50 Iron Ingot, 50 Seaglass Fragments, 50 Brick e 10 Pokémetal.' },
  { name: 'Moltres', id: 146, how: 'Construa o kit Altar of the Flame em Palette Town: 15 Pokémon, 50 Copper Ingot, 50 Gold Ingot, 50 Lava Block e 10 Pokémetal.' },
  { name: 'Ho-Oh', id: 250, how: 'Quando ele passar voando, espere ir embora e pegue a Rainbow Feather. Com Raikou, Entei e Suicune como amigos você libera o Clear Bell (5 Rare Pokémetal e 5 Rainbow Feathers). Toque o sino quando Ho-Oh passar.' },
  { name: 'Lugia', id: 249, how: 'Mesmo processo com a Silver Feather. Com Articuno, Zapdos e Moltres como amigos você libera o Tidal Bell (5 Rare Pokémetal e 5 Silver Feathers). Toque o sino quando Lugia passar.' },
  { name: 'Volcanion', id: 721, how: 'Depois de terminar Rocky Ridges, faça uma segunda festa na região e leve o Mood até 100. No fim da festa, carregue um canhão com fogos.' },
  { name: 'Mew', id: 151, how: 'Junte as 27 Mysterious Slates que aparecem em pontos brilhantes no chão e encaixe nas ruínas perto do Pokémon Center de Withered Wastelands.' },
];

export const STAMP_VALUES: { stamp: string; coins: number }[] = [
  { stamp: 'Pokémon básico', coins: 50 },
  { stamp: 'Pokémon evoluído', coins: 100 },
  { stamp: 'Pokémon lendário', coins: 200 },
  { stamp: 'Mew', coins: 1000 },
];

// News checked on 2026-12-14 (serebii.net, gamerant.com, dexerto.com)
export const NEWS_CHECKED = '2026-12-14';

export interface GiftCode {
  code: string | null; // null = "Get via Internet", no code needed
  reward: string;
  until: string; // ISO date, last valid day
  note?: string;
}

export const GIFT_CODES: GiftCode[] = [
  { code: 'CELEBRATE30TH', reward: 'Conjunto de móveis estilosos (Antique Chest, Cute Bed, Cute Dresser, Stylish Stool, Lace Rug e Tea Set)', until: '2027-01-07' },
  { code: 'ENJ0YH0L1DAYS', reward: 'Móveis antigos, umidificador, lareira de pedra e 10 vitrais', until: '2027-02-04' },
  { code: 'MEETP1KACHU', reward: 'Picnic Basket (habitat do Pikachu)', until: '2027-02-04', note: 'Só encontrado em uma fonte.' },
  { code: 'D1VE1NTHESEA', reward: 'Conjunto de resort (sofá, mesa, rede, banco e planta)', until: '2028-02-29', note: 'As fontes divergem na validade e ele pode já ter expirado.' },
  { code: null, reward: 'Ditto Rug', until: '2027-01-31' },
];

export const activeCodes = (today: string): GiftCode[] => GIFT_CODES.filter((c) => c.until >= today);

export const todayIso = (): string => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD in local time

export type DelibirdPhase = 'before' | 'part1' | 'part2' | 'ended';

// Part 2 starts on the day part 1 ends, so that day already counts as part 2.
export const delibirdPhase = (today: string): DelibirdPhase => {
  if (today < '2026-12-11') return 'before';
  if (today < '2026-12-26') return 'part1';
  return today <= '2027-01-10' ? 'part2' : 'ended';
};

export const DELIBIRD_REWARDS: { item: string; cost: number; qty?: number }[] = [
  { item: 'Snowflake party cooking pot', cost: 10 },
  { item: 'Jukebox', cost: 10 },
  { item: 'Ornamental Stantler', cost: 10 },
  { item: 'Delibird clock', cost: 10 },
  { item: 'Sleigh', cost: 5 },
  { item: 'Decorated tree', cost: 5 },
  { item: 'Presents', cost: 5 },
  { item: 'Stocking', cost: 5 },
  { item: 'Special platter', cost: 5 },
  { item: 'Festive wall decoration', cost: 5, qty: 10 },
  { item: 'Festive awning', cost: 5 },
];

export const DAZZLING_POKEMON: { name: string; id: number }[] = [
  ['Caterpie', 10], ['Metapod', 11], ['Butterfree', 12], ['Doduo', 84], ['Dodrio', 85], ['Snubbull', 209], ['Granbull', 210],
  ['Skitty', 300], ['Delcatty', 301], ['Turtwig', 387], ['Grotle', 388], ['Torterra', 389], ['Petilil', 548], ['Lilligant', 549],
  ['Fennekin', 653], ['Braixen', 654], ['Delphox', 655], ['Milcery', 868], ['Alcremie', 869], ['Cresselia', 488],
].map(([name, id]) => ({ name: name as string, id: id as number }));

export const DAZZLING_HABITATS = [
  'Stylish flower bed', 'Tree-shaded stylish flower bed', 'Hydrated stylish flowers', 'Flowery concert', 'Ready for night-night',
  'Breezy relaxation zone', 'Accessory shop', 'All-grown-up makeup stand', 'Fitting room and clothes', 'Heart photo spot',
  'Squeezy-horn train tracks', 'Fluffy playtime', 'Balloon art display', 'Accessory exhibition', 'Mysterious magic show',
  'Wabi-sabi zone', 'Sweets overload',
];
