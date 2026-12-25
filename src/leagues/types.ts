export interface LeagueMeta {
  id: string;
  ver: string;
  name: string;
  icon: string;
  col: string;
  line: string;
}

export interface IconHelpers {
  te: (d: string) => string;
  he: (d: string, w?: number) => string;
  ie: (cx: number, cy: number, r: number, mode?: string, w?: number) => string;
  ht: (d: string) => string;
}

export interface ModifierCtx {
  B: (
    id: string,
    desc: string,
    est: number,
    hooks: Record<string, any>
  ) => void;
  me: <T>(w: any, key: string, init: () => T) => T;
  ee: (w: any, key: string, cd: number) => boolean;
  _: any;
  Hn: string[];
  Oo: (...args: any[]) => void;
}

export interface UniqueCtx {
  Z: (
    id: string,
    name: string,
    base: string,
    lvl: number,
    weight: number,
    mods: string,
    lore: string,
    boss?: string
  ) => void;
  mr: (...args: any[]) => void;
  Ar: (...args: any[]) => void;
  Ce: Record<string, any>;
}

export interface CurrencyCtx {
  Ca: (
    id: string,
    name: string,
    weight: number,
    lvl: number,
    col: string,
    icon: string,
    desc: string
  ) => void;
  $n: Record<string, any>;
}

export interface SkillCtx {
  st: (def: Record<string, any>) => void;
  Ph: Record<string, string>;
  Ie: Record<string, any>;
  de: (id: string, desc: string) => void;
}

export interface LoomCtx {
  ko: (branchIndex: number, spec: string) => void;
  zl: any[];
  S3: Map<string, any>;
}

export interface BossCtx {
  Ft: Record<string, any>;
  Vn: (
    id: string,
    name: string,
    title: string,
    shape: string,
    el: string,
    col: string,
    col2: string,
    glow: string,
    size: number,
    hp: number,
    dmg: number,
    speed: number,
    atks: string[],
    adds: string,
    weap?: string
  ) => void;
  Ke: Record<string, any>;
}

export interface ZoneSpawnCtx {
  isRift: boolean;
  roll: (chance: number) => number;
  loom: (key: string) => number;
  pickPack: () => { x: number; y: number } | null;
  ln: (leagueId: string, save: any) => boolean;
  _: any;
}

export interface WorldStepCtx {
  dist: (x1: number, y1: number, x2: number, y2: number) => number;
  _: any;
  oo: () => number;
  ln: (leagueId: string, save: any) => boolean;
}

export interface Render3DCtx {
  O: Record<string, number>;
  D: (hex: string) => any;
  glowQ: (
    kind: string,
    x: number,
    y: number,
    z: number,
    size: number,
    col: any,
    a?: number
  ) => void;
}

export interface VfxCtx {
  n: any;
  O: Record<string, number>;
  D: (hex: string) => any;
  a: any;
}

export interface UiHelpers {
  T: any;
  u: (tag: string, props?: Record<string, any> | null, ...children: any[]) => HTMLElement;
  X: (el: HTMLElement, ...children: any[]) => void;
  fn: (key: string, text: string) => HTMLElement | null;
  De: (icon: string, col?: string, mode?: string) => string;
  ae: (mods: string) => any[];
  at: (parsedMods: any[]) => HTMLElement;
  un: (
    active: string,
    items: [string, string][],
    onSelect: (id: string) => void
  ) => HTMLElement;
}

export interface LeagueModule {
  meta: LeagueMeta;
  bossId: string;
  forgeTabId: string;
  forgeTabName: string;
  guideChapter: [number, string, string, string];
  getIcons: (h: IconHelpers) => Record<string, string>;
  registerCurrencies: (ctx: CurrencyCtx) => void;
  registerModifiers: (ctx: ModifierCtx) => void;
  registerUniques: (ctx: UniqueCtx) => void;
  registerSkills: (ctx: SkillCtx) => void;
  registerBosses: (ctx: BossCtx) => void;
  registerLoomNodes: (ctx: LoomCtx) => void;
  repairSave: (save: any) => number;
  getHeroStaticMods: (save: any) => string;
  getWorldDynamicMods: (world: any) => string;
  onZoneSpawn: (world: any, ctx: ZoneSpawnCtx) => void;
  onWorldStep: (world: any, dt: number, ctx: WorldStepCtx) => void;
  onRender3D: (renderer: any, dt: number, ctx: Render3DCtx) => void;
  onVfxEvent: (renderer: any, ev: any, ctx: VfxCtx) => boolean;
  onAudioEvent: (audio: any, ev: any) => boolean;
  getForgeSig: (save: any) => string;
  shouldShowForgeTab: (save: any) => boolean;
  renderForgeTab: (container: HTMLElement, ui: UiHelpers) => void;
  addZoneHud: (world: any, cards: any[], ui: { u: UiHelpers['u'] }) => void;
}

export interface RiftloomExtRegistry {
  leagueBossIds: string[];
  expandPassiveTree: (lU: any[], cU: any[]) => void;
  getLeagues: () => LeagueMeta[];
  getIcons: (h: IconHelpers) => Record<string, string>;
  registerModifiers: (ctx: ModifierCtx) => void;
  registerUniques: (ctx: UniqueCtx) => void;
  registerCurrencies: (ctx: CurrencyCtx) => void;
  registerSkills: (ctx: SkillCtx) => void;
  registerLoomNodes: (ctx: LoomCtx) => void;
  registerBosses: (ctx: BossCtx) => void;
  repairSave: (save: any) => number;
  getHeroStaticMods: (save: any) => string;
  getWorldDynamicMods: (world: any) => string;
  onZoneSpawn: (world: any, ctx: ZoneSpawnCtx) => void;
  onWorldStep: (world: any, dt: number, ctx: WorldStepCtx) => void;
  onRender3D: (renderer: any, dt: number, ctx: Render3DCtx) => void;
  onVfxEvent: (renderer: any, ev: any, ctx: VfxCtx) => void;
  onAudioEvent: (audio: any, ev: any) => void;
  getForgeSig: (tab: string, save: any) => string;
  addForgeTabs: (tabs: [string, string][], save: any) => void;
  renderForgeTab: (tab: string, container: HTMLElement, ui: UiHelpers) => boolean;
  addZoneHud: (world: any, cards: any[], ui: { u: UiHelpers['u'] }) => void;
  getGuideChapters: () => [number, string, string, string][];
  renderPatchNotes: (container: HTMLElement, ui: Pick<UiHelpers, 'u' | 'X' | 'De' | 'un' | 'T'>) => void;
}

declare global {
  interface Window {
    __riftloomExt?: RiftloomExtRegistry;
    __riftloomBooted?: boolean;
    __loom?: any;
  }
}
