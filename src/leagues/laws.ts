import { EXT } from './index.ts'; import { every, law, mem } from '../sim/laws.ts'; import { R } from '../core/rng.ts';
/** the laws of the newest leagues, written before any skill, tree or item may name them */
EXT.registerModifiers({ B: law as any, me: mem as any, ee: every, _: R, Hn: [], Oo: () => { /* not used */ } });
