/** Word is passed here when something happens to a Fragment, to what is Embedded, to Held uses, to a Tie or to an Afterglow, so that Uniques, Echoes and the Puppet can answer it.
 *  `hear(event, stat, f)`: f runs whenever the event happens and the hero has the stat. This file imports nothing of the game: anybody may load it */
import type { World } from './world.ts'; import type { Mon, Zone } from './types.ts'; import type { SR } from '../game/build.ts';
export interface Heard {
  /** a Fragment bursts */ pop: [z: Zone, sr: SR]; /** a Fragment is gathered */ take: [z: Zone];
  /** what was Embedded goes off: how many, and in whom */ off: [sr: SR, x: number, y: number, n: number, m: Mon | null]; /** something is Embedded in an Enemy */ stuck: [sr: SR, m: Mon, n: number];
  /** Held uses are let go */ let: [sr: SR]; /** a new Tie, and who is in it */ tie: [m: Mon, g: Mon[]]; /** an Afterglow begins */ glow: [sr: SR];
  /** a Charge is gained of a kind that is full already */ full: [k: 'fury' | 'insight' | 'grit'];
  /** a Limb of the Puppet moves */ move: [limb: string, m: Mon, sr: SR];
}
type F<K extends keyof Heard> = (w: World, v: number, ...a: Heard[K]) => void;
const L: { [K in keyof Heard]: [string, F<K>][] } = { pop: [], take: [], off: [], stuck: [], let: [], tie: [], glow: [], full: [], move: [] };
export function hear<K extends keyof Heard>(e: K, stat: string, f: F<K>) { L[e].push([stat, f]); }
export function tell<K extends keyof Heard>(w: World, e: K, ...a: Heard[K]) { const n = w.hero?.n; if (n) for (const [id, f] of L[e]) if (n[id]) f(w, n[id], ...a); }
