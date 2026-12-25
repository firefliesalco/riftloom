// @ts-nocheck
/** the richer look of figures, ground and light. It gets the building blocks of models.ts handed in, because it only shapes and never decides anything */
// Riftloom renderer additions. All coordinates are visual only. Geometry is
// merged into existing instanced batches. Never advance the simulation RNG.
export const RiftArt = (() => {
  // Use the existing cell distances and terrain masks. Each zone compiles
  // just its own material, with no additional texture fetches.
  const surfaces = [
    // Moor: sunken cobbles, flecks of mica and moss along the verge.
    `float stone = smoothstep(.015,.17,k.y-k.x+.045*(grit-.5));
     float moss = smoothstep(.48,.7,n2+.24*(grit-.5))*(1.-pt*.75);
     c = mix(c, vec3(.032,.064,.028),moss*.76);
     c *= mix(.64,1.14,stone)*(.84+.38*grit);
     c += vec3(.09,.073,.04)*smoothstep(.78,.95,grit)*pt;
     relief += .025*stone+.013*moss;
     gRough = mix(.63,.94,moss);`,
    // Crypt: chamfered slate and etched gold inlay.
    `float bevel=smoothstep(.013,.07,e+.018*(grit-.5));
     float inlay=(1.-smoothstep(.004,.012,abs(e-.105)))*step(.78,r);
     c=mix(c,vec3(.32,.17,.052),inlay*.63);
     relief+=.052*bevel+.007*inlay;
     gRough=mix(gRough,.35,inlay);`,
    // Ember: dark crust over glowing fractures.
    `relief+=.07*smoothstep(.02,.24,cr)+.025*grit;
     c*=.77+.36*grit;
     gGlow*=.76; gGlow+=uG*exp(-cr*9.)*smoothstep(.34,.61,n1)*.32;
     gRough=.62+.25*grit;`,
    // Frost: shallow blue sub-surface veins, powder away from the ice.
    `relief+=mix(.03*grit,-.014*cr,ice);
     c+=vec3(.04,.13,.18)*ice*(.35+.65*grit);
     gGlow+=vec3(.045,.13,.18)*cr*ice;
     gRough=mix(gRough,.24+.11*grit,ice);`,
    // Mire: travelling ripples and moss on the lip of each pool.
    `float ripple=sin(7.*p.x+5.*p.y+11.*n2+uT*1.45)
                 *sin(6.*p.y-3.*p.x+4.*n1-uT*.8);
     relief+=mix(.025*grit,.002*ripple,w)-.012*w;
     c+=vec3(.038,.068,.013)*4.*w*(1.-w);
     gRough=mix(gRough,.39,w); gGlow+=vec3(.005,.012,.014)*w*(1.+ripple);`,
    // Storm: recessed runes, silver corner studs.
    `float stud=1.-smoothstep(.026,.045,length(abs(f-.5)-.416));
     relief+=.055*smoothstep(.01,.06,e)-.024*run+.02*stud;
     c+=vec3(.24,.23,.2)*stud;
     gRough=mix(gRough,.24,stud);`,
    // Rift: amethyst facets and a secondary filament beside each fissure.
    `relief+=.054*smoothstep(.01,.22,k.y-k.x);
     float thread=1.-smoothstep(.006,.023,abs(k.y-k.x-.14));
     gGlow*=.80; gGlow+=thread*uG*.27*smoothstep(.4,.7,n2);
     c*=.8+.48*grit; gRough=.51+.39*grit;`,
  ];
  const ground = (kind) => `
    float grit=vn(p*12.5+n3*.8);
    float relief=.018*n3+.006*grit;
    ${surfaces[kind]}
    c*=.73+.35*grit+.14*n3;
    c*=1.-.25*(1.-smoothstep(.03,.52,mk));
    gHeight=relief*ed;
  `;
  // Surface gradient in view space. Scaling by projected area keeps relief
  // stable across zoom levels, screen resolutions and camera rotations.
  const relief = `#include <normal_fragment_maps>
    vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition);
    vec3 rx=cross(sy,normal), ry=cross(normal,sx);
    float area=dot(sx,rx);
    vec3 gradient=rx*dFdx(gHeight)+ry*dFdy(gHeight);
    float fade=1.-smoothstep(.055,.16,max(length(sx),length(sy)));
    normal=normalize(normal-sign(area)*gradient*fade/max(abs(area),.000001));`;

  // Thin cool rim on shadowed edges and a warm glint on raised trim.
  const character = `
    float facing = clamp(dot(normal,normalize(vec3(-.6,.75,.28))),0.,1.);
    float edge = rim*(.12+.88*facing);
    totalEmissiveRadiance += edge*(vec3(.17,.33,.52)+vCol*.34);
    totalEmissiveRadiance += vec3(1.,.76,.44)*vTrim*.12*pow(facing,6.);
  `;
  // Restrained, contrast-limited sharpening in linear light. Preserve
  // thin geometry, avoid halos on dark silhouettes and HDR spell edges.
  const resolve = `
    vec3 c = texture2D(tDiffuse,vUv).rgb;
    #ifdef RIFT_DETAIL
      vec2 dx=vec2(1.,0.)/vec2(textureSize(tDiffuse,0));
      vec2 dy=vec2(0.,1.)/vec2(textureSize(tDiffuse,0));
      vec3 a=texture2D(tDiffuse,vUv+dx).rgb, b=texture2D(tDiffuse,vUv-dx).rgb;
      vec3 e=texture2D(tDiffuse,vUv+dy).rgb, f=texture2D(tDiffuse,vUv-dy).rgb;
      vec3 detail=c-.25*(a+b+e+f);
      c+=clamp(detail*.30,-.13*c,.14*c);
    #endif
  `;
  const finish = `
    c=mix(vec3(l),c,1.15);
    c=mix(c,c*c*(3.-2.*c),.52);
    c+=vec3(.002,.012,.032)*(1.-smoothstep(.08,.42,l));
    c*=vec3(1.035,1.01,.984);
    c*=1.-smoothstep(.10,.61,r)*.46;
  `;

  // A brass clasp, chevron straps and class-specific headpieces. These parts
  // share the original skeleton, including the equipment preview rig.
  function regalia({ I, Y, K, j, Be, P, L, R }, cls, width) {
    const body = [],
      head = [];
    const z = 0.205 * width;
    for (const side of [-1, 1]) {
      body.push(
        I(
          0.028,
          0.234,
          0.023,
          [side * 0.088, 0.378, z - 0.019],
          L,
          [0, 0, side * -0.79],
          1.8,
        ),
        I(
          0.025,
          0.16,
          0.02,
          [side * 0.069, 0.273, z - 0.016],
          L,
          [0, 0, side * 0.79],
          1.45,
        ),
      );
    }
    body.push(
      Be(0.07, 0.012, [0, 0.326, z + 0.012], L, [0, 0, 0], 8, Math.PI * 2, 2),
      I(0.063, 0.063, 0.034, [0, 0.326, z + 0.019], R, [0, 0, 0.785]),
    );
    if (cls === 'arcanist') {
      head.push(
        j(0.194, 0.208, 0.033, [0, 0.075, -0.02], L, [-0.22, 0, 0], 12, 2),
        I(0.059, 0.059, 0.024, [0, 0.123, 0.172], R, [0, 0, 0.785]),
      );
    } else if (cls === 'reaver' || cls === 'juggernaut') {
      for (const s of [-1, 1])
        head.push(
          K(
            0.048,
            0.22,
            [s * 0.191, 0.239, -0.034],
            L,
            [0.12, 0, -s * 0.55],
            6,
            1.7,
          ),
        );
    } else if (cls === 'ranger' || cls === 'duelist') {
      for (let i = 0; i < 3; i++)
        head.push(
          K(
            0.033,
            0.25 - i * 0.042,
            [0.127 + i * 0.02, 0.295 - i * 0.02, -0.07],
            i === 1 ? L : P,
            [-0.62, 0, -0.31 - i * 0.2],
            5,
            1.55,
          ),
        );
    } else if (cls === 'templar') {
      head.push(
        Be(0.26, 0.015, [0, 0.225, -0.145], L, [0, 0, 0], 16, Math.PI * 2, 2.4),
      );
    }
    return { body, head };
  }

  // Add the same fittings to world, equipment, and class preview meshes.
  function fittings(type, { I, Y, K, j, Be, P, L, R }) {
    const parts = [];
    if (['sword', 'greatsword', 'dagger'].includes(type)) {
      const size = type === 'greatsword' ? 1.6 : type === 'dagger' ? 0.63 : 1;
      parts.push(
        K(
          0.049 * size,
          0.14 * size,
          [
            0,
            type === 'greatsword' ? 1.39 : type === 'dagger' ? 0.52 : 0.95,
            0,
          ],
          P,
          [0, 0.785, 0],
          4,
        ),
        Y(0.044 * size, [0, 0.08 * size, 0.022], R, [1, 1, 0.65], 0),
      );
      for (const side of [-1, 1])
        parts.push(
          I(
            0.032 * size,
            0.119 * size,
            0.04 * size,
            [side * 0.11 * size, 0.113 * size, 0],
            L,
            [0, 0, -side * 0.54],
            1.6,
          ),
        );
    } else if (type === 'staff' || type === 'focus' || type === 'wand') {
      const y = type === 'staff' ? 1.26 : type === 'focus' ? 0.06 : 0.44,
        size = type === 'wand' ? 0.54 : 1;
      parts.push(
        Be(
          0.164 * size,
          0.014 * size,
          [0, y, 0],
          P,
          [0, 0, 0],
          12,
          Math.PI * 2,
          1.7,
        ),
      );
      for (let n = 0; n < 4; n++)
        parts.push(
          Y(
            0.027 * size,
            [
              Math.sin((n * Math.PI) / 2) * 0.164 * size,
              y + Math.cos((n * Math.PI) / 2) * 0.164 * size,
              0,
            ],
            R,
            undefined,
            0,
          ),
        );
      if (type === 'staff')
        for (const h of [-0.36, 0.05, 0.86, 0.94, 1.03])
          parts.push(j(0.048, 0.048, 0.038, [0, h, 0], P, undefined, 8, 1.6));
    } else if (type === 'shield') {
      parts.push(
        Be(0.273, 0.022, [0, 0, 0.035], L, [0, 0, 0], 8, Math.PI * 2, 1.8),
      );
      for (let i = 0; i < 8; i++)
        parts.push(
          Y(
            0.021,
            [0.245 * Math.cos(i * 0.7854), 0.245 * Math.sin(i * 0.7854), 0.051],
            P,
            undefined,
            0,
            2,
          ),
        );
    } else if (type === 'bow') {
      for (const side of [-1, 1])
        parts.push(
          K(
            0.05,
            0.185,
            [0, side * 0.62, -0.215],
            L,
            [side * 0.65, 0, 0],
            5,
            1.5,
          ),
        );
      parts.push(j(0.037, 0.037, 0.23, [0, 0, 0.15], L));
    } else if (type === 'mace') {
      for (const side of [-1, 1]) {
        parts.push(
          I(0.05, 0.32, 0.31, [side * 0.14, 0.98, 0], L, undefined, 1.55),
          K(0.082, 0.139, [side * 0.216, 0.98, 0], P, [0, 0, -side * 1.571], 4),
        );
      }
    } else if (type === 'axe') {
      for (const side of [-1, 1])
        parts.push(
          K(
            0.064,
            0.16,
            [0.24, 0.62 + side * 0.15, 0],
            P,
            [0, 0, side === 1 ? 0.28 : 2.86],
            4,
          ),
        );
    }
    return parts;
  }

  // Six lancet windows and a vaulted gallery behind the class lineup.
  function hall(canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width = 2160;
    canvas.height = 600;
    ctx.scale(2, 2);
    const sky = ctx.createLinearGradient(0, 0, 0, 300);
    for (const [y, c] of [
      [0, '#080916'],
      [0.46, '#33335d'],
      [0.69, '#786091'],
      [0.73, '#231b34'],
      [1, '#090810'],
    ])
      sky.addColorStop(y, c);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 1080, 300);
    let seed = 483;
    const rand = () =>
      (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
    for (let i = 0; i < 520; i++) {
      const x = rand() * 1080,
        y = rand() * 180,
        r = rand();
      ctx.fillStyle = 'rgba(222,239,255,' + (0.2 + 0.65 * r) + ')';
      ctx.fillRect(x, y, r * 1.5, r * 1.5);
      if (r > 0.965) {
        ctx.fillRect(x - 2, y + 0.5, 5, 0.55);
        ctx.fillRect(x + 0.5, y - 3, 0.55, 7);
      }
    }
    for (let layer = 0; layer < 3; layer++) {
      ctx.fillStyle = ['#343354', '#24233f', '#161428'][layer];
      ctx.beginPath();
      ctx.moveTo(0, 220);
      for (let x = 0; x <= 1096; x += 9)
        ctx.lineTo(
          x,
          139 + layer * 21 + Math.sin(x * 0.032 + layer) * 16 - rand() * 19,
        );
      ctx.lineTo(1080, 220);
      ctx.fill();
    }
    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.translate(90 + 180 * i, 0);
      for (let j = 0; j < 3; j++) {
        const w = 88 - j * 6,
          y = 2 + j * 6;
        ctx.beginPath();
        ctx.moveTo(-w, 198);
        ctx.lineTo(-w, 105);
        ctx.quadraticCurveTo(-w, 43, 0, y);
        ctx.quadraticCurveTo(w, 43, w, 105);
        ctx.lineTo(w, 198);
        ctx.strokeStyle = ['#0f0d1d', '#3d3047', '#151125'][j];
        ctx.lineWidth = [22, 4, 6][j];
        ctx.stroke();
      }
      ctx.strokeStyle = '#87749877';
      ctx.lineWidth = 1;
      for (const r of [14, 19, 28]) {
        ctx.beginPath();
        ctx.arc(0, 56, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let j = 0; j < 8; j++) {
        const a = (j * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(0, 56);
        ctx.lineTo(Math.cos(a) * 28, 56 + Math.sin(a) * 28);
        ctx.stroke();
      }
      ctx.fillStyle = '#110f21';
      for (let j = -2; j <= 2; j++) {
        const x = j * 26,
          h = rand() * 32 + 30;
        ctx.fillRect(x - 4, 213 - h, 8, h);
        ctx.beginPath();
        ctx.moveTo(x - 6, 213 - h);
        ctx.lineTo(x, 194 - h);
        ctx.lineTo(x + 6, 213 - h);
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 199, 1080, 101);
    ctx.translate(0, -21);
    ctx.fillStyle = '#0c0b19';
    ctx.fillRect(0, 210, 1080, 12);
    ctx.strokeStyle = '#77618655';
    ctx.lineWidth = 1;
    for (let i = -20; i <= 20; i++) {
      ctx.beginPath();
      ctx.moveTo(540 + i * 50, 222);
      ctx.lineTo(540 + i * 146, 328);
      ctx.stroke();
    }
    for (const y of [222, 229, 240, 257, 285, 316])
      ctx.strokeRect(0, y, 1080, 0.4);
    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.translate(90 + 180 * i, 232);
      ctx.scale(1, 0.19);
      const shadow = ctx.createRadialGradient(0, 0, 0, 0, 0, 75);
      shadow.addColorStop(0, '#000000ed');
      shadow.addColorStop(1, '#00000000');
      ctx.fillStyle = shadow;
      ctx.fillRect(-75, -75, 150, 150);
      ctx.restore();
    }
  }
  return {
    ground,
    relief,
    character,
    resolve,
    finish,
    regalia,
    fittings,
    hall,
  };
})();

// The renderer batches one mesh per joint. Build child joints once, keeping
// equipment geometry in the same local coordinates as the original outfits.
export const RiftRig = (() => {
  // A folded mantle in two overlapping sections. Parameterize the cloth and
  // embroidery together so the edging follows the folds and scalloped hem.
  function mantle(Geometry, Attribute, cls, tier, lower) {
    const positions = [],
      colors = [];
    const point = (u, v, bias = 0) => {
      const taper = 0.184 + v * (0.15 + 0.006 * tier);
      const drop = cls === 'ranger' || cls === 'duelist' ? 0.86 : 1.05;
      const hem =
        drop +
        (cls === 'templar'
          ? 0.09 * (1 - Math.abs(u))
          : 0.038 * Math.cos(u * Math.PI * 3));
      const length = v < 0.57 ? v : 0.57 + ((v - 0.57) * (hem - 0.57)) / 0.43;
      const fold = Math.cos(u * 10.4) * (0.009 + length * 0.022);
      return [
        u * taper,
        -length,
        -0.029 - length * 0.292 + 0.061 * u * u + fold - bias,
      ];
    };
    function panel(a, b, c, d, channel, k) {
      for (const v of [a, b, c, a, c, d, c, b, a, d, c, a]) {
        positions.push(...v);
        const value = k * (1 + v[1] * 0.29);
        colors.push(
          channel === 0 ? value : 0,
          channel === 1 ? value : 0,
          channel === 2 ? value : 0,
        );
      }
    }
    const rows = lower
      ? [0.535, 0.73, 0.92, 0.951, 1]
      : [-0.018, 0.12, 0.33, 0.59];
    const cols = [
      -1, -0.955, -0.894, -0.78, -0.6, -0.44, -0.3, -0.14, 0, 0.14, 0.3, 0.44,
      0.6, 0.78, 0.894, 0.955, 1,
    ];
    for (let r = 1; r < rows.length; r++)
      for (let k = 1; k < cols.length; k++) {
        const a = cols[k - 1],
          b = cols[k],
          v = rows[r - 1],
          w = rows[r];
        const border = k === 2 || k === cols.length - 2 || v === 0.92;
        panel(
          point(a, v),
          point(b, v),
          point(b, w),
          point(a, w),
          border ? 1 : 0,
          border ? 1.88 : 1.12,
        );
      }
    if (!lower) {
      for (const side of [-1, 1]) {
        for (const [v, w, a, b] of [
          [0.1, 0.263, 0, 0.443],
          [0.263, 0.46, 0.443, 0],
        ]) {
          panel(
            point(side * a, v, 0.012),
            point(side * (a + 0.106), v, 0.012),
            point(side * (b + 0.106), w, 0.012),
            point(side * b, w, 0.012),
            1,
            2,
          );
        }
      }
      panel(
        point(0, 0.173, 0.02),
        point(0.159, 0.263, 0.02),
        point(0, 0.353, 0.02),
        point(-0.159, 0.263, 0.02),
        2,
        0.74,
      );
    }
    const g = new Geometry();
    g.setAttribute('position', new Attribute(new Float32Array(positions), 3));
    g.setAttribute('color', new Attribute(new Float32Array(colors), 3));
    g.computeVertexNormals();
    if (lower) g.translate(0, 0.57, 0.195);
    return g;
  }
  function build({ Re, I, Y, K, j, Be, P, L, R, Li, bi }, cls, tier = 0) {
    const caster = cls === 'arcanist' || cls === 'reaver';
    const plate = cls === 'juggernaut' || cls === 'templar';
    return function part(name, x, y, z, ...pieces) {
      const side = name.endsWith('L') ? 1 : -1;
      if (name === 'body') {
        // Raised collar, leather waist, metal buckle, overlapping faulds.
        pieces.push(
          j(0.182, 0.222, 0.095, [0, 0.5, -0.022], L, undefined, 12, 1.32),
          j(0.189, 0.182, 0.084, [0, 0.108, 0], L, undefined, 12, 0.65),
          Be(
            0.044,
            0.012,
            [0, 0.115, 0.202],
            L,
            [0, 0, 0.785],
            4,
            Math.PI * 2,
            2.2,
          ),
        );
        for (const s of [-1, 1]) {
          pieces.push(
            I(
              0.075,
              0.092,
              0.089,
              [s * 0.167, 0.089, 0.08],
              L,
              [0, s * 0.62, s * 0.12],
              0.92,
            ),
          );
          if (plate)
            for (let k = 0; k < 3; k++)
              pieces.push(
                j(
                  0.112,
                  0.138,
                  0.089,
                  [s * (0.17 + k * 0.018), 0.035 - k * 0.066, 0.007],
                  k === 1 ? L : P,
                  [0.08, 0, s * 0.27],
                  8,
                  1.22,
                ),
              );
          if (caster)
            for (let k = 0; k < 3; k++)
              pieces.push(
                j(
                  0.172 + 0.05 * k,
                  0.237 + 0.05 * k,
                  0.185,
                  [s * 0.053, -0.098 - 0.153 * k, 0],
                  P,
                  [0, 0, s * 0.14],
                  10,
                  1.15 - 0.13 * k,
                ),
              );
        }
        if (cls === 'ranger') {
          pieces.push(
            j(0.073, 0.06, 0.49, [0.19, 0.465, -0.211], L, [0.16, 0, -0.39], 8),
          );
          for (let i = 0; i < 3; i++) {
            const q = 0.263 + i * 0.036;
            pieces.push(
              j(
                0.009,
                0.008,
                0.27,
                [q, 0.782 - i * 0.031, -0.161 + i * 0.019],
                L,
                [0.16, 0, -0.39],
                5,
                1.85,
              ),
              K(
                0.026,
                0.123,
                [q + 0.033, 0.865 - i * 0.031, -0.148 + i * 0.019],
                i === 1 ? L : P,
                [0.16, 0, -0.39],
                4,
                1.65,
              ),
            );
          }
        }
        if (cls === 'duelist')
          pieces.push(
            j(0.18, 0.21, 0.105, [0, 0.465, 0.005], P, [0, 0, -0.16], 11, 1.6),
            I(
              0.22,
              0.09,
              0.051,
              [-0.105, 0.48, 0.159],
              P,
              [0.07, -0.52, 0.17],
              1.8,
            ),
          );
      }
      if (name === 'head') {
        if (cls === 'arcanist') {
          pieces.push(
            j(
              0.205,
              0.265,
              0.035,
              [0, 0.179, -0.017],
              P,
              [-0.09, 0, 0],
              14,
              1.3,
            ),
            j(
              0.267,
              0.263,
              0.012,
              [0, 0.158, -0.014],
              L,
              [-0.09, 0, 0],
              14,
              1.9,
            ),
            K(0.156, 0.365, [0, 0.321, -0.073], P, [-0.32, 0, 0], 12),
            K(0.074, 0.214, [0, 0.494, -0.179], P, [-0.91, 0, 0], 8),
            Y(0.032, [0, 0.554, -0.258], R, undefined, 0),
          );
        } else if (cls === 'templar') {
          for (let i = -3; i <= 3; i++) {
            let a = i * 0.39;
            pieces.push(
              K(
                0.026,
                0.15 + (i % 2 === 0 ? 0.074 : 0),
                [Math.sin(a) * 0.285, 0.224 + Math.cos(a) * 0.285, -0.139],
                L,
                [0, 0, -a],
                4,
                2.3,
              ),
            );
          }
        } else if (cls === 'juggernaut') {
          pieces.push(
            j(0.174, 0.148, 0.123, [0, 0.079, 0.018], L, undefined, 10, 0.82),
            I(0.274, 0.043, 0.074, [0, 0.215, 0.126], P, [0.1, 0, 0], 1.6),
          );
          for (let i = -2; i <= 2; i++)
            pieces.push(
              I(
                0.013,
                0.079,
                0.022,
                [i * 0.034, 0.077, 0.19 - 0.007 * Math.abs(i)],
                L,
                undefined,
                2.5,
              ),
            );
        } else if (cls === 'reaver') {
          for (const s of [-1, 1])
            pieces.push(
              K(
                0.043,
                0.209,
                [s * 0.235, 0.365, -0.075],
                L,
                [-0.4, 0, -s * 0.13],
                6,
                1.9,
              ),
              K(0.029, 0.15, [s * 0.18, 0.12, 0.065], L, [2.72, 0, 0], 5, 1.65),
            );
        }
        if (!plate) {
          pieces.push(
            Y(0.133, [0, 0.105, 0.048], P, [1, 0.91, 0.83], 1, 0.155),
          );
          for (const s of [-1, 1])
            pieces.push(
              I(0.055, 0.016, 0.017, [s * 0.052, 0.126, 0.169], R, [
                0,
                s * 0.24,
                s * 0.24,
              ]),
            );
        }
      }
      if (name.startsWith('arm') || name.startsWith('leg')) {
        const arm = name.startsWith('arm'),
          pivot = arm ? -0.27 : -0.35;
        const upper = [],
          lower = [];
        for (const geo of pieces) {
          geo.computeBoundingBox();
          const b = geo.boundingBox;
          ((b.min.y + b.max.y) * 0.5 < pivot ? lower : upper).push(geo);
        }
        if (arm) {
          const radius = plate ? 0.173 : caster ? 0.126 : 0.136;
          for (let k = 0; k < (plate ? 3 : 2); k++)
            upper.push(
              j(
                radius * 0.71,
                radius,
                0.089,
                [side * (0.026 + k * 0.02), 0.045 - k * 0.061, 0],
                k % 2 ? L : P,
                [0, 0, -side * 0.33],
                10,
                k === 1 ? 1.52 : 1.12,
              ),
            );
          upper.push(
            Y(
              0.037,
              [side * 0.051, 0.007, radius * 0.96],
              L,
              [1, 1, 0.58],
              0,
              2.1,
            ),
          );
          lower.push(
            j(
              0.081,
              0.087,
              0.043,
              [side * 0.04, -0.46, 0.044],
              L,
              undefined,
              9,
              1.86,
            ),
            Y(0.073, [side * 0.041, -0.52, 0.052], L, [1, 0.87, 1.12], 1, 0.78),
          );
        } else {
          lower.push(
            Y(0.091, [0, -0.357, 0.048], L, [1, 1.04, 0.63], 1, 1.38),
            j(0.087, 0.093, 0.035, [0, -0.613, 0], P, undefined, 9, 1.4),
            Y(0.104, [0, -0.691, 0.122], L, [0.77, 0.54, 0.95], 1, 0.93),
          );
        }
        lower.push(
          Y(arm ? 0.065 : 0.078, [arm ? side * 0.032 : 0, pivot, 0], P),
        );
        for (let i = 0; i < lower.length; i++)
          lower[i] = lower[i].clone().translate(0, -pivot, 0);
        return [
          Re(name, x, y, z, ...upper),
          {
            ...Re((arm ? 'fore' : 'shin') + name.at(-1), 0, pivot, 0, ...lower),
            child: true,
          },
        ];
      }
      if (name === 'cape') {
        return [
          Re(name, x, y, z, mantle(Li, bi, cls, tier, false)),
          {
            ...Re('hem', 0, -0.57, -0.195, mantle(Li, bi, cls, tier, true)),
            child: true,
          },
        ];
      }
      return Re(name, x, y, z, ...pieces);
    };
  }
  // Detail shared monster archetypes before boss-specific additions are merged.
  function monster({ Re, I, Y, K, j, Be, P, L, R }, shape) {
    return (name, x, y, z, ...pieces) => {
      const side = name.endsWith('L') ? 1 : -1;
      if (name === 'body') {
        if (shape === 'human')
          pieces.push(
            j(0.17, 0.247, 0.114, [0, 0.51, -0.02], L, undefined, 10, 1.36),
            j(0.233, 0.215, 0.076, [0, 0.1, 0], L, undefined, 10, 0.8),
          );
        if (shape === 'robed')
          for (let i = 0; i < 2; i++)
            pieces.push(
              j(
                0.39 - i * 0.038,
                0.4 - i * 0.038,
                0.029,
                [0, 0.046 + i * 0.1, 0],
                L,
                undefined,
                8,
                1.55,
              ),
            );
        if (shape === 'golem')
          pieces.push(
            Be(
              0.229,
              0.023,
              [0, 0.422, 0.252],
              L,
              [0, 0, 0.38],
              8,
              6.283,
              1.67,
            ),
          );
        if (shape === 'brute')
          pieces.push(
            j(0.364, 0.321, 0.092, [0, 0.151, 0], L, undefined, 9, 1.32),
          );
        if (shape === 'quad')
          for (let i = 0; i < 3; i++)
            pieces.push(
              j(
                0.236 - i * 0.026,
                0.26 - i * 0.024,
                0.094,
                [0, 0.208, 0.347 + i * 0.05],
                L,
                [1.2, 0, 0],
                9,
                1.27 - i * 0.17,
              ),
            );
        if (shape === 'spider')
          for (let s of [-1, 1])
            for (let k = 0; k < 3; k++)
              pieces.push(
                K(
                  0.045,
                  0.185,
                  [s * 0.18, 0.262, -0.19 - k * 0.122],
                  L,
                  [-0.44, 0, -s * 0.72],
                  4,
                ),
              );
        if (shape === 'worm')
          for (let i = 0; i < 2; i++)
            pieces.push(
              j(
                0.34 - 0.06 * i,
                0.354 - 0.06 * i,
                0.046,
                [0, 0.182 + i * 0.284, 0],
                L,
                undefined,
                11,
                1.42,
              ),
            );
      }
      if (name === 'head') {
        for (const s of [-1, 1]) {
          if (shape === 'quad')
            pieces.push(
              K(
                0.027,
                0.092,
                [s * 0.059, -0.084, 0.308],
                L,
                [Math.PI, 0, s * 0.075],
                5,
                2,
              ),
              I(
                0.126,
                0.029,
                0.056,
                [s * 0.091, 0.1, 0.148],
                L,
                [0, s * 0.53, s * 0.35],
                1.3,
              ),
            );
          if (shape === 'imp' || shape === 'human' || shape === 'robed')
            pieces.push(
              I(
                0.073,
                0.021,
                0.032,
                [s * 0.076, shape === 'human' ? 0.19 : 0.135, 0.132],
                P,
                [0, s * 0.38, s * 0.23],
                1.5,
              ),
            );
        }
      }
      if (name.startsWith('leg') && shape === 'quad')
        pieces.push(Y(0.081, [0, -0.493, 0.057], L, [0.87, 0.7, 1.45], 0));
      if (
        name.startsWith('arm') &&
        ['human', 'brute', 'golem'].includes(shape)
      ) {
        const size = shape === 'human' ? 0.142 : 0.241;
        pieces.push(
          j(
            size * 0.72,
            size,
            0.11,
            [side * 0.029, 0.031, 0],
            L,
            [0, 0, -side * 0.27],
            8,
            1.33,
          ),
        );
      }
      if (name.startsWith('wing')) {
        for (let i = 0; i < 3; i++)
          pieces.push(
            I(
              0.022,
              0.029,
              0.215,
              [side * (0.25 + i * 0.143), 0.018, -0.099],
              L,
              [0, -side * 0.35, 0],
              1.4,
            ),
            K(
              0.063,
              0.177,
              [side * (0.25 + i * 0.143), 0.009, -0.196],
              P,
              [-1.57, 0, 0],
              4,
            ),
          );
      }
      return Re(name, x, y, z, ...pieces);
    };
  }
  const smooth = (a, b, t) => {
    const v = Math.max(0, Math.min(1, (t - a) / (b - a)));
    return v * v * (3 - 2 * v);
  };
  // One scratch pose per draw. Attack progress comes from the simulation;
  // no independent timer can drift away from a hit or a channel.
  const state = {};
  function prepare(n, shape, hero) {
    const t = n.atk || 0,
      s = state;
    s.active = smooth(0, 0.32, t) * (1 - smooth(0.64, 1, t));
    s.load = smooth(0, 0.36, t) * (1 - smooth(0.36, 0.57, t));
    s.release = smooth(0.34, 0.59, t) * (1 - smooth(0.64, 1, t));
    s.arc = s.release - s.load;
    s.air = Math.min(1, Math.max(0, n.h || 0));
    s.stride = Math.sin(n.ph) * n.mv;
    s.breathe = Math.sin(2.45 * n.t + 0.4 * Math.sin(n.t)) * (1 - n.mv);
    s.twist = hero
      ? (0.135 * s.stride +
          (n.ak === 'hit'
            ? 0.56 * s.arc
            : n.ak === 'bow'
              ? -0.23 * s.active
              : 0.21 * s.arc)) *
        (1 - n.fall)
      : 0;
    s.lift = hero
      ? (0.014 * s.breathe +
          0.014 * n.mv * Math.cos(n.ph * 2) -
          0.038 * s.load) *
        (1 - n.fall)
      : 0;
    if (shape === 'bat')
      return (
        0.16 +
        0.066 * Math.cos(n.t * 15) +
        0.087 * Math.sin(3 * n.t) -
        0.12 * s.release
      );
    if (shape === 'float')
      return 0.16 + 0.12 * Math.sin(2.4 * n.t) + 0.11 * s.load;
    if (hero) return -0.033 - 0.06 * s.stride * s.stride + 0.012 * n.mv;
    return (
      Math.abs(s.stride) *
      (shape === 'brute' || shape === 'golem' ? 0.033 : 0.054)
    );
  }
  function pose(shape, part, n, hero, m) {
    const s = state,
      side = part.endsWith('L') ? 1 : -1;
    if (n.fall > 0) {
      if (part.startsWith('fore')) m[0] = -0.48 * n.fall;
      if (part.startsWith('shin')) m[0] = 0.55 * n.fall;
      return m;
    }
    if (!hero) {
      if (shape === 'quad') {
        if (part === 'head' || part === 'jaw') {
          m[3] += 0.035 * Math.cos(n.ph * 2) * n.mv + 0.025 * s.load;
          m[0] =
            part === 'jaw'
              ? 0.11 + 0.54 * s.load
              : 0.31 * s.arc + 0.055 * s.stride;
        }
        if (part.startsWith('leg')) {
          const phase =
            n.ph +
            (part.length === 5 ? Math.PI : 0) +
            (side === 1 ? 0 : Math.PI);
          m[0] = Math.sin(phase) * 0.64 * n.mv;
          m[3] = Math.max(0, -Math.cos(phase)) * 0.075 * n.mv;
        }
        if (part === 'tail') {
          m[1] = Math.sin(n.t * 5.3) * 0.36;
          m[0] = 0.14 * Math.cos(n.ph) * n.mv;
        }
      }
      if (part.startsWith('wing')) {
        m[2] =
          side * (0.85 * Math.sin(n.t * 15) + 0.16 * Math.sin(n.t * 30) - 0.14);
        m[1] = side * 0.21 * Math.cos(n.t * 15);
      }
      if (part === 'body' && (shape === 'brute' || shape === 'golem')) {
        m[0] += 0.145 * s.arc;
        m[2] += 0.05 * s.stride;
      }
      if (part === 'head' && shape !== 'quad' && shape !== 'spire')
        m[0] += 0.05 * s.breathe + 0.08 * s.arc;
      if (part.startsWith('leg') && shape === 'spider')
        m[3] +=
          0.064 *
          n.mv *
          Math.max(0, (part.length === 5 ? -1 : 1) * side * Math.cos(n.ph));
      return m;
    }
    m[0] = m[1] = m[2] = m[3] = 0;
    if (part.startsWith('leg') || part.startsWith('shin')) {
      const phase = n.ph + (side === 1 ? 0 : Math.PI);
      const swing = Math.max(0, -Math.cos(phase)) * n.mv;
      const knee = 0.16 + 0.91 * swing * swing + 0.24 * s.load + 0.62 * s.air;
      m[0] = part.startsWith('shin')
        ? knee
        : Math.sin(phase) * 0.59 * n.mv -
          knee * 0.54 +
          side * (0.085 + 0.14 * s.active + 0.31 * s.air);
      if (part.startsWith('leg')) m[2] = side * 0.045;
    } else if (part === 'body') {
      m[0] = 0.025 * s.breathe + 0.082 * s.arc;
      m[2] = 0.032 * s.stride;
    } else if (part === 'head') {
      m[0] = -0.06 * n.mv + 0.038 * s.breathe + 0.09 * s.arc;
      m[1] = -0.72 * s.twist + 0.053 * Math.sin(n.t * 1.41) * (1 - s.active);
    } else if (part === 'cape' || part === 'hem') {
      const wave = Math.sin(
        n.t * 4.1 + n.ph * 0.5 - (part === 'hem' ? 1.1 : 0),
      );
      m[0] =
        part === 'cape'
          ? 0.045 + n.mv * 0.47 + 0.18 * s.air + 0.17 * s.release + 0.04 * wave
          : -0.07 + wave * (0.084 + 0.16 * n.mv) + 0.12 * s.load;
      m[1] = (part === 'hem' ? -0.65 : -0.32) * s.twist;
      m[2] = 0.06 * wave + 0.084 * s.stride;
    } else {
      const right = side === -1;
      const drive = 1 - s.active;
      let shoulder =
        (0.14 - side * 0.52 * s.stride + 0.036 * s.breathe) * drive;
      let elbow = -(0.46 + 0.25 * n.mv + (right && n.weap ? 0.18 : 0)) * drive;
      let spread = side * (right && n.weap ? 0.185 : 0.115),
        turn = 0;
      switch (n.ak) {
        case 'bow':
          shoulder -= right ? 1.49 * s.active : 1.12 * s.active;
          elbow -= right ? 0.085 * s.active : 1.64 * s.load + 0.65 * s.release;
          turn = right ? 0.36 * s.active : -0.41 * s.active;
          spread += right ? 0.14 * s.active : 0.42 * s.load;
          break;
        case 'cast':
        case 'raise':
          shoulder -=
            (right ? 1.68 : 1.43) * s.load +
            (n.ak === 'raise' ? 2.23 : 1.33) * s.release;
          elbow -= 0.73 * s.load + 0.16 * s.release;
          spread += side * (0.46 * s.load + 0.21 * s.release);
          break;
        case 'smash':
          shoulder -= 2.37 * s.load + 1.01 * s.release;
          elbow -= 0.72 * s.load + 0.19 * s.release;
          spread += side * 0.18 * s.active;
          break;
        case 'spin':
          spread += 1.27 * side * s.active;
          elbow -= 0.15 * s.active;
          break;
        default:
          shoulder -= right
            ? 1.45 * s.load + 0.95 * s.release
            : 0.27 * s.active;
          elbow -= right ? 0.89 * s.load + 0.17 * s.release : 0.66 * s.active;
          turn = right ? 0.64 * s.arc : -0.22 * s.active;
          spread += side * (right ? 0.61 * s.load : 0.24 * s.active);
      }
      if (part.startsWith('fore')) m[0] = elbow;
      else {
        m[0] = shoulder;
        m[1] = turn;
        m[2] = spread;
      }
    }
    return m;
  }
  // The trailing joint follows its parent in the same instanced draw list.
  function transform(root, local, out, part, hero) {
    if (part.child) return out.multiply(local);
    if (hero && !part.fn.startsWith('leg')) {
      const p = local.elements,
        c = Math.cos(state.twist),
        s = Math.sin(state.twist);
      for (let k = 0; k <= 12; k += 4) {
        const x = p[k],
          z = p[k + 2];
        p[k] = c * x + s * z;
        p[k + 2] = -s * x + c * z;
      }
      p[13] += state.lift;
    }
    return out.multiplyMatrices(root, local);
  }
  // Bounce light follows the hero. Mix in a little of the active skill's
  // hue at release, without adding another pass or more transient lights.
  function illuminate(renderer, actor, dt) {
    const lamp = renderer.lamp,
      env = renderer.env.look;
    const t =
      actor.castDur > 0 && actor.castT > 0
        ? 1 - actor.castT / actor.castDur
        : 0;
    const pulse = smooth(0.18, 0.54, t) * (1 - smooth(0.54, 1, t));
    const response = 1 - Math.exp(-13 * dt);
    lamp.position.set(actor.x + 1.55, 3.25, actor.y + 1.25);
    const base = (renderer.keyTint ??= lamp.color.clone());
    base.set('#ffdcac');
    const skill = renderer.w.hero.skills[actor.castSlot];
    if (skill && pulse) base.lerp(renderer.col(skill.el), pulse * 0.46);
    lamp.color.lerp(base, response);
    lamp.intensity +=
      ((actor.dead ? 5 : 24 + pulse * 8) - lamp.intensity) * response;
    const kick = renderer.modelBacklight;
    kick.visible = renderer.qual > 0;
    kick.color.set(env.sun).lerp(renderer.scene.fog.color, 0.21);
    kick.intensity = renderer.w.mod.night ? 0.16 : 0.74;
  }
  function grip(type, hero, n, angles) {
    const bow = type === 'bow',
      staff = type === 'staff';
    if (!hero) return angles.set(bow ? 1.57 : staff ? 0.5 : 1.25, 0, 0, 'XYZ');
    // Counter the elbow bend while nocking, then tip the staff through
    // release. Resting weapons angle away from the face in portraits.
    const pitch = bow
      ? 0.55 + 1.02 * state.active
      : staff
        ? 0.89 + 1.12 * state.load + 1.61 * state.release
        : 1.48 + 0.32 * state.load + 0.42 * state.release;
    return angles.set(
      pitch,
      0,
      staff
        ? 0.23 * (1 - state.active)
        : bow
          ? -0.34 * (1 - state.active)
          : 0.09,
      'XYZ',
    );
  }
  return { build, monster, prepare, pose, transform, illuminate, grip };
})();
