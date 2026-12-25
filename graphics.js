// Riftloom renderer additions. All coordinates are visual only. Geometry is
// merged into existing instanced batches. Never advance the simulation RNG.
const RiftArt = (() => {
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

  // A brass clasp, chevron straps and a stitched cape hem. These parts
  // share the original skeleton, including the equipment preview rig.
  function regalia({ I, Y, K, j, Be, P, L, R }, cls, width, rows, step, tier) {
    const body = [],
      cape = [],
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
      for (let i = 0; i < rows; i++) {
        const w = 0.36 + i * (0.06 + tier * 0.006);
        cape.push(
          I(
            0.022,
            0.202,
            0.018,
            [side * (w * 0.5 - 0.035), -0.1 - i * step, -0.053 - i * 0.035],
            L,
            [0.14, 0, side * 0.145],
            1.65,
          ),
        );
      }
    }
    body.push(
      Be(0.07, 0.012, [0, 0.326, z + 0.012], L, [0, 0, 0], 8, Math.PI * 2, 2),
      I(0.063, 0.063, 0.034, [0, 0.326, z + 0.019], R, [0, 0, 0.785]),
    );
    cape.push(
      I(0.105, 0.105, 0.018, [0, -0.29, -0.095], L, [0.14, 0, 0.785], 2),
      I(0.055, 0.055, 0.02, [0, -0.29, -0.109], R, [0.14, 0, 0.785]),
    );
    for (const side of [-1, 1]) {
      cape.push(
        I(
          0.016,
          0.195,
          0.014,
          [side * 0.063, -0.424, -0.117],
          L,
          [0.14, 0, -side * 0.57],
          1.9,
        ),
      );
    }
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
    return { body, cape, head };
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
