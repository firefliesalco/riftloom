import { leagueBellfoundry } from './league23_bellfoundry.ts';
import { leagueSaltMeridian } from './league24_saltmeridian.ts';
import { leagueWaxworkArchive } from './league25_waxwork.ts';
import { expandPassiveTree } from './passiveTreeExpansion.ts';
import { LEAGUE_PATCH_NOTES } from './patchNotesData.ts';
import type { LeagueModule, RiftloomExtRegistry } from './types.ts';

export const NEW_LEAGUES: LeagueModule[] = [
  leagueBellfoundry,
  leagueSaltMeridian,
  leagueWaxworkArchive,
];

let selectedPatchId = 'tithehour';

export function installRiftloomExtensions(): RiftloomExtRegistry {
  const ext: RiftloomExtRegistry = {
    leagueBossIds: NEW_LEAGUES.map((l) => l.bossId),

    expandPassiveTree: (lU, cU) => expandPassiveTree(lU, cU),

    getLeagues: () => NEW_LEAGUES.map((l) => l.meta),

    getIcons: (h) => {
      const merged: Record<string, string> = {};
      for (const l of NEW_LEAGUES) Object.assign(merged, l.getIcons(h));
      return merged;
    },

    registerModifiers: (ctx) => {
      for (const l of NEW_LEAGUES) l.registerModifiers(ctx);
    },

    registerUniques: (ctx) => {
      for (const l of NEW_LEAGUES) l.registerUniques(ctx);
    },

    registerCurrencies: (ctx) => {
      for (const l of NEW_LEAGUES) l.registerCurrencies(ctx);
    },

    registerSkills: (ctx) => {
      for (const l of NEW_LEAGUES) l.registerSkills(ctx);
    },

    registerLoomNodes: (ctx) => {
      for (const l of NEW_LEAGUES) l.registerLoomNodes(ctx);
    },

    registerBosses: (ctx) => {
      for (const l of NEW_LEAGUES) l.registerBosses(ctx);
    },

    repairSave: (save) => {
      let fixed = 0;
      for (const l of NEW_LEAGUES) fixed += l.repairSave(save);
      return fixed;
    },

    getHeroStaticMods: (save) => {
      const mods: string[] = [];
      for (const l of NEW_LEAGUES) {
        const m = l.getHeroStaticMods(save);
        if (m) mods.push(m);
      }
      return mods.join('; ');
    },

    getWorldDynamicMods: (world) => {
      const mods: string[] = [];
      for (const l of NEW_LEAGUES) {
        const m = l.getWorldDynamicMods(world);
        if (m) mods.push(m);
      }
      return mods.join('; ');
    },

    onZoneSpawn: (world, ctx) => {
      for (const l of NEW_LEAGUES) l.onZoneSpawn(world, ctx);
    },

    onWorldStep: (world, dt, ctx) => {
      for (const l of NEW_LEAGUES) l.onWorldStep(world, dt, ctx);
    },

    onRender3D: (renderer, dt, ctx) => {
      for (const l of NEW_LEAGUES) l.onRender3D(renderer, dt, ctx);
    },

    onVfxEvent: (renderer, ev, ctx) => {
      for (const l of NEW_LEAGUES) {
        if (l.onVfxEvent(renderer, ev, ctx)) return;
      }
    },

    onAudioEvent: (audio, ev) => {
      for (const l of NEW_LEAGUES) {
        if (l.onAudioEvent(audio, ev)) return;
      }
    },

    getForgeSig: (tab, save) => {
      const match = NEW_LEAGUES.find((l) => l.forgeTabId === tab);
      return match ? match.getForgeSig(save) : '';
    },

    addForgeTabs: (tabs, save) => {
      for (const l of NEW_LEAGUES) {
        if (l.shouldShowForgeTab(save)) {
          tabs.push([l.forgeTabId, l.forgeTabName]);
        }
      }
    },

    renderForgeTab: (tab, container, ui) => {
      const match = NEW_LEAGUES.find((l) => l.forgeTabId === tab);
      if (!match) return false;
      match.renderForgeTab(container, ui);
      return true;
    },

    addZoneHud: (world, cards, ui) => {
      for (const l of NEW_LEAGUES) l.addZoneHud(world, cards, ui);
    },

    getGuideChapters: () => NEW_LEAGUES.map((l) => l.guideChapter),

    renderPatchNotes: (container, { u, X, De, un, T }) => {
      const note =
        LEAGUE_PATCH_NOTES.find((p) => p.id === selectedPatchId) ||
        LEAGUE_PATCH_NOTES[LEAGUE_PATCH_NOTES.length - 1];

      X(
        container,
        u(
          'div',
          { style: 'margin-top:10px;display:grid;gap:10px;max-width:960px' },
          un(
            note.id,
            LEAGUE_PATCH_NOTES.map((p) => [p.id, `${p.ver} ${p.title.split('—')[1]?.trim() || p.ver}`]),
            (id) => {
              selectedPatchId = id;
              T.draw();
            }
          ),
          u(
            'div.card',
            { style: `border-color:${note.col}66;display:flex;gap:12px;align-items:flex-start` },
            u('span', {
              style: 'width:40px;height:40px;flex:none;border-radius:50%;overflow:hidden',
              html: De(note.icon, note.col, 'ci'),
            }),
            u(
              'div',
              null,
              u('h3', { style: `margin:0;color:${note.col}` }, note.title),
              u('p', { style: 'margin:6px 0 0;color:#d6cce8;line-height:1.45' }, note.summary)
            )
          ),
          ...note.sections.map((sec) =>
            u(
              'div.card',
              null,
              u('h4', { style: `margin:0 0 6px;color:${note.col}` }, sec.heading),
              u(
                'ul',
                { style: 'margin:0;padding-left:18px;display:grid;gap:5px;color:#cfc4e4;line-height:1.45;font-size:13px' },
                sec.items.map((item) => u('li', null, item))
              )
            )
          )
        )
      );
    },
  };

  return ext;
}
/** every module of the game that a league adds something to asks this. It imports nothing of the game, so it is always ready first */
export const EXT = installRiftloomExtensions();
