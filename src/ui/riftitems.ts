// @ts-nocheck
// A small illustrated armory. Only palette values and authored geometry enter the SVG.
export const RiftItems = (() => {
  const cache = new Map();
  const grades = [
    ['#fff3d5', '#ca9260', '#583741'],
    ['#e1faff', '#95adce', '#393553'],
    ['#ffefb4', '#efa451', '#713d39'],
    ['#d4ffff', '#7bcad6', '#393273'],
    ['#fffbd8', '#ffcc6f', '#853657'],
  ];
  const stones = ['#f44939', '#46df9a', '#66a5ff', '#ba6bff', '#ffb632', '#ed61ae', '#4de7ed'];
  function draw(type, attr, t, seed, color) {
    const unique = seed !== 0,
      plate = attr === 'str',
      cloth = attr === 'int';
    const index = { str: 0, dex: 1, int: 2, void: 3 }[attr] || 0;
    const hue = unique
      ? 'hsl(' + (seed % 360) + ',85%,63%)'
      : stones[type === 'ring' ? [0, 6, 4, 3][index] : index];
    const trim = unique ? grades[(seed >>> 8) % 5] : grades[t];
    const grad = (id, colors) =>
      '<linearGradient id="' +
      id +
      '" x2="89%" y2="40%">' +
      colors
        .map((c, i) => '<stop offset="' + i / (colors.length - 1) + '" stop-color="' + c + '"/>')
        .join('') +
      '</linearGradient>';
    const defs =
      grad('metal', ['#657291', '#f5fdff', '#a9b6d2', '#464762', '#8c95bb']) +
      grad('gold', [trim[1], trim[0], trim[1], trim[2], trim[1]]) +
      grad('silk', [hue, '#333252', '#131427', hue]) +
      grad('gem', ['#fff', hue, '#21172f']) +
      '<radialGradient id="aura"><stop stop-color="' +
      color +
      '" stop-opacity=".42"/><stop offset="1" stop-color="' +
      color +
      '" stop-opacity="0"/></radialGradient>';
    const paint = (c) => (c === 'none' || c.startsWith('#') ? c : 'url(#' + c + ')');
    const p = (d, f = 'gold', s = '#110e20', w = 1.3) =>
      '<path d="' + d + '" fill="' + paint(f) + '" stroke="' + paint(s) + '" stroke-width="' + w + '"/>';
    const line = (d, c = trim[0], w = 1.4) => p(d, 'none', c, w);
    const group = (a, b) => '<g transform="' + a + '">' + b + '</g>';
    const both = (b) => b + group('translate(64 0) scale(-1 1)', b);
    const rot = (deg, b) => group('rotate(' + deg + ' 32 32)', b);
    const gem = (x, y, r, k = unique ? (seed >>> 12) % 5 : t) =>
      group(
        'translate(' + x + ' ' + y + ') scale(' + r / 10 + ')',
        p(
          [
            'M0 -10 9 0 0 11 -9 0Z',
            'M0 -10 9 -5 9 5 0 10 -9 5 -9 -5Z',
            'M-10 -4 -5 -9 5 -9 10 -4 0 11Z',
            'M0 -12 8 -3 6 5 0 12 -6 5 -8 -3Z',
            'M0 -11 8 -8 11 0 8 8 0 11 -8 8 -11 0 -8 -8Z',
          ][k],
          'gem',
          trim[0],
          1.3,
        ) +
          p('M-7 -3 0 -8 4 -3 -2 -1Z', '#ffffffaa', 'none') +
          p('M-6 2 2 0 0 9Z', '#180e3e66', 'none'),
      );
    const material = plate ? 'metal' : 'silk';
    const wings = both(
      p('M30 36 Q14 33 7 ' + (24 - 4 * t) + ' L18 20 16 12 31 29Z') + line('M12 19 25 30', '#fff5ce', 1),
    );
    const grip =
      p('M29 38H35V61L32 65 29 61Z', 'silk') +
      line('M30 49l4 -2m-4 7 4 -2m-4 7 4 -2', 'gold', 2) +
      gem(32, 61, 3.5);
    const rod = p('M28 13H36L34 66 32 69 30 66Z', 'gold') + line('M31 31V60', '#342038', 2);
    const guard =
      both(p('M33 42L' + (19 - t * 2) + ' ' + (39 - t * 2) + ' 21 45 33 48Z')) + gem(32, 44, 5);
    let art = '';
    switch (type) {
      case 'sword':
      case 'greatsword':
      case 'dagger': {
        const w = { sword: 5, greatsword: 9, dagger: 4 }[type] + t * 0.55;
        const y = type === 'dagger' ? 10 : -2;
        const edge = [
          'L23 35',
          'L24 27 21 35',
          'Q27 27 21 39',
          'L22 27 26 28 21 38',
          'L20 23 25 25 20 39',
        ][t];
        const blade = group(
          'translate(32 0) scale(' + w / 10 + ' 1) translate(-32 0)',
          both(p('M32 ' + y + ' L22 ' + (y + 15) + ' ' + edge + ' 26 44H32Z', 'metal', '#27213a', 0.8)) +
            p('M32 ' + y + ' 40 ' + (y + 16) + ' 37 39 32 44Z', 'silk', 'none') +
            line('M32 ' + (y + 4) + 'V40', '#fff'),
        );
        art = rot(43, grip + blade + guard);
        break;
      }
      case 'axe': {
        const cheek =
          p('M30 10Q17 15 11 ' + (7 - t * 2) + ' Q-1 23 11 38 Q15 26 31 25Z', 'metal') +
          p('M28 14Q16 18 12 13Q8 22 12 30L26 22Z', 'silk');
        art = rot(
          38,
          rod +
            cheek +
            (t >= 2 ? group('translate(64 0) scale(-1 1)', cheek) : p('M35 11 49 18 35 24Z')) +
            gem(32, 18, 7),
        );
        break;
      }
      case 'mace':
        art = rot(
          39,
          rod +
            both(
              p('M32 6H19L' + (14 - t * 2) + ' 1 10 19 14 31 21 27H32Z', 'metal') +
                p('M19 5L25 8V26L16 30Z'),
            ) +
            gem(32, 17, 9),
        );
        break;
      case 'wand':
        art = rot(
          39,
          p('M26 21H38L34 56 30 61Z', 'metal') +
            both(p('M32 34L16 21 16 ' + (15 - 3 * t) + ' 32 24Z')) +
            gem(32, 15, 12, 3) +
            line('M26 35H38M28 41H36', 'gold', 3),
        );
        break;
      case 'staff':
        art = rot(
          42,
          rod +
            (t > 2 ? wings : '') +
            both(p('M32 31Q9 19 ' + (22 - t * 2) + ' 1Q20 16 32 19Z')) +
            gem(32, 11, 11) +
            line('M27 30H37M28 34H36', 'metal', 3),
        );
        break;
      case 'bow':
        art = rot(
          45,
          line('M9 9L32 49 55 9', '#dbeaff', 1) +
            both(
              p('M32 10Q17 6 14 15L6 4Q5 25 19 20L32 17Z') +
                (t ? p('M28 13L' + (20 - t * 3) + ' 2 23 16Z', 'metal') : ''),
            ) +
            line('M32 5V61', 'metal', 2) +
            p('M32 -3 25 9 32 6 39 9Z', 'metal') +
            gem(32, 15, 5),
        );
        break;
      case 'quiver':
        art = rot(
          29,
          [-1, 0, 1]
            .map((i) =>
              rot(i * 15, line('M32 4V35', 'gold', 3) + p('M28 4 32 9 36 4V16L32 21 28 16Z', 'metal')),
            )
            .join('') +
            p('M18 21H46L40 60 32 64 24 60Z', 'silk') +
            p('M16 20H48V26L32 33 16 26Z') +
            line('M24 54L32 58 40 54', 'gold', 4) +
            gem(32, 36, 8),
        );
        break;
      case 'shield':
        art =
          both(
            p('M32 4L' + (12 - t * 2) + ' 13Q7 45 32 60Z') +
              p('M32 10L14 16Q16 41 32 53Z', material) +
              line('M31 13V49', 'gold', 2),
          ) +
          (t > 1 ? wings : '') +
          gem(32, 30, 10);
        break;
      case 'focus':
        art =
          t === 2
            ? rot(
                -16,
                p('M12 9H50V55H12Z', 'silk') +
                  line('M18 10V54M12 49H50M12 15H50', 'gold', 4) +
                  gem(34, 31, 13),
              )
            : p('M32 7A21 21 0 1 0 32.1 7Z', 'gem', trim[0], 2) +
              both(p('M32 59Q6 47 7 25L32 46Z')) +
              (t === 4
                ? p('M12 28Q32 6 52 28Q32 50 12 28Z', '#fff3ce') + gem(32, 28, 10)
                : gem(32, 27, 13));
        break;
      case 'helm':
        art = cloth
          ? both(
              p('M32 24L5 13 11 38 32 47Z') +
                p('M32 31L10 12 22 35Z', 'metal') +
                line('M10 41L31 50', 'gold', 2),
            )
          : both(
              p('M32 4Q8 6 10 32L7 49 26 57 32 51Z', material) +
                p('M32 19L14 26 19 44 32 53Z', '#121222') +
                p('M32 25L12 20 16 28 28 33 32 47Z') +
                line('M19 31L27 34', trim[0], 2),
            );
        art +=
          (t >= 2 ? both(p('M23 29L' + (10 - t) + ' 19 4 ' + (17 - t * 4) + ' 22 18Z')) : '') +
          gem(32, cloth ? 34 : 20, 6 + t);
        break;
      case 'body':
        art =
          both(
            p('M32 18L20 6 5 16 12 31 17 28 ' + (cloth ? '10 59' : '15 52') + ' 32 58Z', material) +
              p('M32 26L17 9 11 13 20 30 32 38Z') +
              p('M21 6L5 10 2 ' + (20 + t * 2) + ' 15 23Z', material) +
              line('M17 40L32 46M16 46L32 52', 'gold', 3),
          ) + gem(32, 30, 6 + t);
        break;
      case 'gloves':
        art = rot(
          -24,
          [0, 1, 2, 3]
            .map((i) =>
              group(
                'translate(' + (19 + i * 8) + ' ' + [10, 4, 6, 12][i] + ')',
                p('M-4 26V4L0 0 4 4V26Z', material) + line('M-3 11H3', 'gold', 2),
              ),
            )
            .join('') +
            p('M15 23H47V45H22L7 26Q5 16 15 23Z', material) +
            (t > 1 ? both(p('M29 43 10 32 16 47 30 52Z', 'metal')) : '') +
            p('M15 40L32 45 49 40 47 58H17Z') +
            gem(32, 32, 7 + t),
        );
        break;
      case 'boots':
        art =
          p('M23 8H52L44 39 53 47 50 56H10Q1 45 19 40L25 33Z', material) +
          p('M20 6L55 8 52 18 36 24 20 16Z') +
          line('M23 25L45 31M10 51H50', 'gold', 4) +
          p('M8 49Q7 41 22 39L30 49Z', 'metal') +
          (t > 1 ? p('M40 31L58 13 54 29 43 39Z', 'gold') : '') +
          gem(35, 34, 6 + t);
        break;
      case 'belt':
        art = rot(
          -14,
          p('M5 16Q32 4 59 16V44Q32 57 5 44Z', material) +
            line('M6 22Q32 32 58 22M6 40Q32 50 58 40', 'gold', 3) +
            (t > 1 ? both(p('M24 28 4 17 9 31 24 38Z', 'metal')) : '') +
            p('M18 20H46V48H18Z') +
            gem(32, 34, 10),
        );
        break;
      case 'ring':
        art = rot(
          -24,
          line('M32 16A19 20 0 1 0 32.1 16', 'gold', 9) +
            line('M16 31Q13 47 30 52', '#fff3db', 1.6) +
            both(p('M32 11L10 24 24 28Z')) +
            gem(32, 16, 10 + t),
        );
        break;
      case 'amulet':
        art =
          both(
            line('M8 7Q10 24 32 34', 'gold', 4) +
              line('M9 7Q11 22 32 33', '#fff5df', 1) +
              p('M32 21L14 33 32 59Z'),
          ) + gem(32, 37, 12);
        break;
      default:
        art = rot(index * 20, p('M32 3L55 18 54 43 32 61 9 44 9 19Z') + gem(32, 32, 22, index));
    }
    const stars = unique ? both(p('M9 4L11 10 16 12 11 14 9 20 7 14 2 12 7 10Z', 'gold')) : '';
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" width="144" height="144" viewBox="0 0 64 64" stroke-linejoin="round" stroke-linecap="round"><defs>' +
      defs +
      '</defs><circle cx="32" cy="32" r="32" fill="url(#aura)"/>' +
      stars +
      art +
      '</svg>'
    );
  }
  function icon(base, item, color) {
    const key = (item.uniq || base.id) + '/' + color;
    if (!cache.has(key)) {
      let seed = 0;
      for (const c of item.uniq || '') seed = (Math.imul(seed, 31) + c.charCodeAt(0)) >>> 0;
      const tier = seed ? 2 + (seed % 3) : Number(base.id.split('_').pop()) || 0;
      const svg = draw(
        base.cls || base.slot,
        base.attr,
        tier,
        seed,
        /^#[0-9a-f]{3,8}$/i.test(color) ? color : '#a99cc8',
      );
      cache.set(
        key,
        '<img class="item-art" draggable="false" alt="" src="data:image/svg+xml,' +
          encodeURIComponent(svg) +
          '">',
      );
    }
    return cache.get(key);
  }
  function matches(terms, item, base, name, grade) {
    const label = [
      name,
      base.name,
      base.cls,
      base.slot,
      grade,
      ['normal common', 'magic', 'rare', 'unique'][item.rar],
    ]
      .join(' ')
      .toLowerCase();
    return terms.every((word) => label.includes(word));
  }
  return { icon, matches };
})();
