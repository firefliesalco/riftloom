/** Foretellings. Some Rifts are already decided in one respect: a single line says what will be found there, and it will be. Everything else about them is as uncertain as ever.
 *  `fx` speaks the language of the Chart and holds for this one Rift; `pay` is handed over when its Boss falls (see sim/foretold.ts) */
export interface Fore { id: string; name: string; text: string; tier: number; w: number; col: string; fx?: Record<string, number>; pay?: string }
export const FORES: Record<string, Fore> = {}; const F = (id: string, name: string, tier: number, w: number, col: string, text: string, o: { fx?: Record<string, number>; pay?: string }) => { FORES[id] = { id, name, tier, w, col, text, ...o }; };
F('own', 'The Rightful Heir', 3, 90, '#ff8a3a', 'Its Boss drops a Unique that only it carries', { pay: 'own' });
F('echoes', 'Many Voices', 3, 90, '#ff5ad0', 'Its Boss drops five Rares with an Echo', { pay: 'echoes' });
F('birds', 'A Tiding of Magpies', 3, 80, '#ffd84a', 'Three Magpies are here, all of them overburdened', { fx: { magpie: 300 } });
F('coffers', 'The Lost Baggage Train', 4, 80, '#ffb86a', 'Four sealed Coffers stand in here', { fx: { coffer: 400 } });
F('fault', 'The Wide Crack', 4, 80, '#d05aff', 'A Fracture opens here, twice as large and ending in many Rares', { fx: { frac: 100, fracsize: 100, fracrare: 1 } });
F('graven', 'Written in Stone', 4, 70, '#ff8a5a', 'Its Boss drops six Runes, half of them from far below', { pay: 'runes' });
F('unpicked', 'The Loose End', 4, 80, '#8affc8', 'The Unpicker is here, with a Thread of yours', { fx: { unpicker: 200 } });
F('double', 'The Second Shadow', 5, 70, '#c9a0ff', 'There are two of its Boss, and each is worth hunting', { fx: { twin: 100 } });
F('knots', 'Stones That Point', 5, 70, '#7dfff0', 'Its Boss drops three Lodestars or Kinstones', { pay: 'stones' });
F('omens', 'Four Crows', 6, 60, '#a8e6ff', 'Its Boss drops two Omens of the foe you hunt', { pay: 'omens' });
F('charts', 'The Cartographer’s Dream', 6, 45, '#c0a0ff', 'Its Boss drops three more Rifts that have been foretold', { pay: 'maps' });
F('splinter', 'Something Broke Here', 10, 34, '#7dfff0', 'Its Boss drops two Splinters of Myth', { pay: 'splinter' });
F('wonder', 'One Impossible Thing', 10, 20, '#ffe6ab', 'Its Boss drops a Wonder', { pay: 'wonder' });
F('fable', 'A Story Everyone Knows', 12, 16, '#ff4d6d', 'Its Boss drops a Fabled Unique', { pay: 'fabled' });
export const FORE_TIER = 3;
export const foreFx = (id: string | undefined, k: string): number => id ? FORES[id]?.fx?.[k] || 0 : 0;
export const rollFore = (tier: number, r: { weighted<T>(a: readonly T[], w: (t: T) => number): T }, not?: string): string => r.weighted(Object.values(FORES).filter(f => f.tier <= tier && f.id !== not), f => f.w).id;
