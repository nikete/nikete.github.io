(function () {
  const root = document.getElementById("cs-explorer");
  if (!root) return;

  const T0_MS = Date.parse("2026-10-22T15:29:00Z");
  const SOLVERS = ["hybridnoise", "pepedesigner", "kaankolcu", "Meganpark980320", "aburan28", "jungjipdo", "Ulysseus", "bradcush", "blocksek", "fkiene", "AuraFamerCode", "soispoke", "0andadream", "hosein-ul", "GoJackzi", "Jaydearcadian", "GoForceX", "grittygrease"];
  // [minutes_since_t0, log2_T, solver_idx, is_accepted]
  const DATA = [[0,145.0,0,0],[25,138.25,0,0],[684,138.2191,1,0],[763,136.7018,2,0],[780,136.70178,1,0],[1040,129.0,3,0],[1101,127.08,3,0],[1578,127.01,2,0],[1709,127.0,4,0],[1815,126.65,5,0],[1834,126.6,5,0],[1866,126.551,5,0],[1884,126.423,5,0],[1894,126.403,5,0],[1910,126.367,5,0],[2119,126.3651,1,0],[2234,126.3649,4,0],[2547,126.3614,1,0],[2563,126.3506,6,0],[2619,126.347,1,0],[2727,126.3469,6,0],[2790,126.338,2,0],[2963,126.3231,1,0],[3001,126.3223,4,0],[3022,126.3212,4,0],[3060,126.3211,7,0],[3075,126.3059,4,0],[3151,126.3021,4,0],[3178,126.2165,7,0],[3198,126.2041,7,0],[3229,126.1975,7,0],[3239,126.1913,7,0],[3632,126.1539,7,0],[3651,126.0931,7,0],[3813,126.0864,8,1],[4251,126.0324,7,0],[4341,126.0161,7,0],[4369,126.01607,1,0],[4462,126.01604,4,0],[4499,125.9709,7,0],[4533,125.9613,7,0],[4658,125.96121,4,0],[4661,125.9343,2,0],[4688,125.9294,2,0],[4801,125.9194,7,0],[4877,125.9168,7,0],[4935,125.9154,7,0],[5000,125.9148,7,0],[5025,125.9144,7,0],[5061,125.914,7,0],[5099,125.9139,7,0],[5480,125.9125,6,0],[5730,125.9113,7,0],[5802,125.9064,2,0],[5832,125.9063,4,0],[5847,125.9057,4,0],[5874,125.9055,4,0],[5927,125.9054,4,0],[6084,125.9049,2,0],[6273,125.904,4,0],[6277,125.9025,7,0],[6376,125.9024,9,0],[6547,125.9022,9,0],[6599,125.9021,9,0],[6807,125.9016,7,0],[7517,125.8982,2,0],[7687,125.8933,2,0],[7774,125.8928,7,0],[7874,125.862153,7,0],[7915,125.858271,7,0],[8467,125.858233,8,0],[8681,125.858232,1,0],[9041,125.858125,2,0],[9185,125.847937,7,0],[9331,125.847878,1,0],[9466,125.838706,7,0],[9553,125.838547,7,0],[9688,125.834643,7,0],[9995,125.834467,7,0],[10124,125.834462,4,0],[10143,125.834449,1,0],[10201,125.834441,4,0],[10233,125.834439,1,0],[10518,125.834417,2,0],[10625,125.834346,2,0],[10654,125.834345,2,0],[10747,125.831797,7,0],[11226,125.830106,2,0],[11565,125.830103,4,0],[11642,125.830102,1,0],[11745,125.707677,7,0],[11790,125.707653,4,0],[11845,125.675747,4,0],[11933,125.629557,4,0],[12104,125.60513,7,0],[12178,125.565316,7,0],[12395,125.565254,1,0],[12464,125.562084,1,0],[12490,125.558908,1,0],[12524,125.555724,1,0],[12821,125.381457,7,0],[12880,125.364878,7,0],[13011,125.36272,2,0],[13026,125.362709,4,0],[13067,125.361693,2,0],[13218,125.310468,7,0],[13244,125.307122,7,0],[13439,125.307114,4,0],[13705,125.264898,7,0],[13722,125.264889,4,0],[13753,125.264869,4,0],[13858,125.262726,2,0],[14430,125.211359,7,0],[14454,125.151838,7,0],[14534,125.151828,4,0],[14726,125.126311,7,0],[14838,125.126301,4,0],[15007,125.083497,7,0],[15743,125.073884,2,0],[15757,124.999315,7,0],[15906,124.92147,7,0],[16373,124.90192,2,0],[16583,124.898351,2,0],[16619,124.805661,2,0],[16949,124.802364,2,0],[17048,124.677646,2,0],[17149,124.677272,10,0],[17225,124.674749,2,0],[17311,124.674414,2,0],[17354,124.673783,4,0],[17459,124.670416,2,0],[17681,124.665351,4,0],[17698,124.658498,2,0],[17731,124.645118,2,0],[18444,124.641683,11,0],[18531,124.638168,2,0],[18767,124.63782,1,0],[18937,124.637605,4,0],[18990,124.634368,2,0],[19233,124.55321,11,0],[19474,124.551381,2,0],[19621,124.536895,2,0],[19687,124.534949,2,0],[20309,124.526144,2,0],[20452,124.51868,2,0],[20507,124.448752,11,0],[20545,124.442841,2,0],[20581,124.440124,2,0],[20838,124.431828,2,0],[21332,123.937567,2,0],[21601,123.935582,2,0],[21963,123.935255,4,0],[22077,123.931059,2,0],[22600,123.823559,2,0],[22732,123.633137,2,0],[23204,123.631514,4,0],[24422,123.630898,2,0],[24905,123.551544,7,0],[25126,123.484618,7,0],[25369,123.439586,7,0],[26383,123.418931,2,0],[26668,123.394722,7,0],[26906,123.345247,11,0],[27221,123.344785,12,0],[27298,123.344741,13,0],[27409,123.327337,7,0],[27780,123.325998,14,0],[29129,123.325893,14,0],[29241,123.324769,11,0],[29325,123.319359,11,0],[29386,123.315754,11,0],[29421,123.314517,11,0],[29506,123.313257,11,0],[29613,123.311398,11,0],[29713,123.310624,11,0],[29859,123.30966,11,0],[29939,123.309257,11,0],[30024,123.308981,11,0],[30049,123.308716,11,0],[30214,123.308513,11,0],[30230,123.307992,11,0],[30238,123.293903,7,0],[30295,123.293866,4,0],[30487,123.293731,11,0],[31283,123.293341,11,0],[31694,123.293249,2,0],[31706,123.293129,2,0],[31716,123.293103,2,0],[31731,123.293097,2,0],[31731,123.29308,4,0],[31739,123.292844,2,0],[31761,123.292816,4,0],[35764,123.283608,11,0],[35935,123.282552,11,0],[35996,123.28234,11,0],[36163,123.280437,11,0],[36247,123.275986,11,0],[36448,123.27216,11,0],[36513,123.270457,11,0],[36551,123.269035,7,0],[36590,123.267328,7,0],[36719,123.264121,7,0],[37447,123.256499,7,0],[37556,123.251945,7,0],[38387,123.251923,4,0],[39447,123.246682,7,0],[39738,123.236263,7,0],[40327,123.231679,7,0],[40702,123.231675,15,0],[41285,123.231614,4,0],[42779,123.231388,11,0],[45525,123.216803,7,0],[45994,123.216767,4,0],[46389,123.186564,11,0],[46589,123.149554,11,0],[47531,123.148513,16,0],[49551,123.138764,7,0],[52714,123.037576,11,0],[55052,123.036076,4,0],[58430,123.013427,11,0],[59058,122.913322,11,0],[60740,122.897053,11,0],[60890,122.885319,11,0],[60978,122.874281,11,0],[61045,122.869936,11,0],[61110,122.868484,11,0],[61179,122.866599,11,0],[61237,122.859707,11,0],[61337,122.853038,11,0],[61484,122.842103,11,0],[61532,122.840609,11,0],[61580,122.838893,11,0],[61605,122.837317,11,0],[61743,122.835737,11,0],[61951,122.830143,11,0],[61974,122.819443,11,0],[62300,122.76455,11,0],[62342,122.741794,11,0],[62359,122.738364,11,0],[62439,122.716438,11,0],[62544,122.704426,11,0],[62599,122.693881,11,0],[62648,122.691074,11,0],[62692,122.68938,11,0],[62890,122.687961,11,0],[62980,122.687665,11,0],[63076,122.687664,4,0],[64336,122.683603,11,0],[64411,122.682294,11,0],[64498,122.681507,11,0],[64877,122.679348,11,0],[64940,122.679087,11,0],[65062,122.679051,4,0],[65198,122.678546,11,0],[65248,122.678506,11,0],[65310,122.678287,11,0],[65356,122.6781,11,0],[65447,122.677679,11,0],[65564,122.677631,11,0],[65652,122.677555,11,0],[65706,122.67563,11,0],[65791,122.671691,17,0],[65894,122.671651,11,0],[65988,122.671546,11,0],[66127,122.671491,11,0],[66318,122.67147,11,0]];
  const T_END_DAYS = DATA[DATA.length - 1][0] / 1440;
  const T_NOV02_DAYS = (Date.parse("2026-11-02T14:06:00Z") - T0_MS) / 86400000;
  const T_OCT25_DAYS = (Date.parse("2026-10-25T07:02:00Z") - T0_MS) / 86400000;

  const WINDOWS = [
    { id: "all",   label: "All 46D",       startIso: "2026-10-22T15:29:00Z" },
    { id: "post",  label: "Post-Drop 45D", startIso: "2026-10-23T23:19:00Z" },
    { id: "acc",   label: "Post-Acc 43D",  startIso: "2026-10-25T07:02:00Z" },
    { id: "ram",   label: "Stored-Leaf 35D", startIso: "2026-11-02T14:06:00Z" },
    { id: "30d",   label: "30D (Nov 7+)",  startIso: "2026-11-07T10:21:00Z" },
    { id: "7d",    label: "Final 7.8D",    startIso: "2026-11-29T21:01:00Z" }
  ];

  let activeId = "post";
  let showOLS = true;
  let showExp = true;
  let showRam = true;

  const style = document.createElement("style");
  style.textContent = `
    .cs-box { background:#fafbfd; border:1px solid #d8dee6; border-radius:9px; padding:14px 16px 12px; margin:1.6em 0; font-family:"Helvetica Neue",Helvetica,Arial,sans-serif; color:#1f2937; }
    .cs-head { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px; }
    .cs-title { font-size:14px; font-weight:700; color:#1f2937; }
    .cs-sub { font-size:11.5px; color:#5b6472; }
    .cs-controls { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:9px; align-items:center; }
    .cs-btn { background:#fff; border:1px solid #cbd5e1; border-radius:5px; padding:4px 9px; font-size:12px; color:#334155; cursor:pointer; font-family:inherit; transition:all .12s; }
    .cs-btn:hover { border-color:#2563eb; color:#1d4ed8; }
    .cs-btn.active { background:#1e40af; border-color:#1e40af; color:#fff; font-weight:600; }
    .cs-toggles { display:flex; flex-wrap:wrap; gap:12px; font-size:12px; color:#475569; margin-bottom:10px; }
    .cs-toggles label { display:inline-flex; align-items:center; gap:4px; cursor:pointer; user-select:none; }
    .cs-stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(122px,1fr)); gap:6px; margin-bottom:10px; }
    .cs-stat { background:#fff; border:1px solid #e2e8f0; border-radius:6px; padding:6px 8px; }
    .cs-stat-k { font-size:10px; text-transform:uppercase; letter-spacing:.03em; color:#64748b; }
    .cs-stat-v { font-size:13px; font-weight:700; font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace; color:#0f172a; margin-top:2px; }
    .cs-svg-wrap { position:relative; width:100%; }
    .cs-svg-wrap svg { display:block; width:100%; height:auto; }
    .cs-tip { position:absolute; pointer-events:none; background:rgba(15,23,42,0.94); color:#f8fafc; font-size:11.5px; line-height:1.4; padding:7px 10px; border-radius:6px; box-shadow:0 4px 12px rgba(0,0,0,.18); white-space:nowrap; display:none; z-index:10; }
    .cs-tip .badge-acc { display:inline-block; background:#db2777; color:#fff; padding:0 5px; border-radius:3px; font-size:10px; font-weight:700; margin-left:4px; }
    .cs-tip .badge-wait { display:inline-block; background:#475569; color:#e2e8f0; padding:0 5px; border-radius:3px; font-size:10px; margin-left:4px; }
    .cs-note { font-size:11.5px; color:#64748b; margin-top:7px; line-height:1.4; }
  `;
  document.head.appendChild(style);

  root.className = "cs-box";
  root.innerHTML = `
    <div class="cs-head">
      <div>
        <div class="cs-title">Interactive CurveSmash Frontier Explorer (<code>secp256k1-ecdlp</code>)</div>
        <div class="cs-sub">Complete 266-record frontier (Oct 22 – Dec 7, 2026) · Hover to inspect exact UTC records</div>
      </div>
    </div>
    <div class="cs-controls" id="cs-btns"></div>
    <div class="cs-toggles">
      <label><input type="checkbox" id="cs-chk-ols" checked /><span>Time-weighted OLS line</span></label>
      <label><input type="checkbox" id="cs-chk-exp" checked /><span>Exp decay fit (event-level; asymptote unstable)</span></label>
      <label><input type="checkbox" id="cs-chk-ram" checked /><span>Shade Nov 2+ stored-leaf RAM era (&le;2<sup>140.25</sup> B)</span></label>
    </div>
    <div class="cs-stats" id="cs-stats"></div>
    <div class="cs-svg-wrap" id="cs-wrap">
      <svg id="cs-svg" viewBox="0 0 706 270" width="706" height="270"></svg>
      <div class="cs-tip" id="cs-tip"></div>
    </div>
    <div class="cs-note" id="cs-note"></div>
  `;

  const btnsEl = document.getElementById("cs-btns");
  const statsEl = document.getElementById("cs-stats");
  const svgEl = document.getElementById("cs-svg");
  const tipEl = document.getElementById("cs-tip");
  const wrapEl = document.getElementById("cs-wrap");
  const noteEl = document.getElementById("cs-note");

  WINDOWS.forEach(w => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "cs-btn" + (w.id === activeId ? " active" : "");
    b.textContent = w.label;
    b.dataset.id = w.id;
    b.addEventListener("click", () => {
      activeId = w.id;
      btnsEl.querySelectorAll(".cs-btn").forEach(x => x.classList.toggle("active", x.dataset.id === activeId));
      render();
    });
    btnsEl.appendChild(b);
  });

  document.getElementById("cs-chk-ols").addEventListener("change", e => { showOLS = e.target.checked; render(); });
  document.getElementById("cs-chk-exp").addEventListener("change", e => { showExp = e.target.checked; render(); });
  document.getElementById("cs-chk-ram").addEventListener("change", e => { showRam = e.target.checked; render(); });

  function stepVal(tDays) {
    let v = DATA[0][1];
    for (let i = 0; i < DATA.length; i++) {
      if (DATA[i][0] / 1440 <= tDays + 1e-9) v = DATA[i][1];
      else break;
    }
    return v;
  }

  function ols(xs, ys) {
    const n = xs.length;
    let mx = 0, my = 0;
    for (let i = 0; i < n; i++) { mx += xs[i]; my += ys[i]; }
    mx /= n; my /= n;
    let sxx = 0, sxy = 0, sst = 0;
    for (let i = 0; i < n; i++) {
      const dx = xs[i] - mx, dy = ys[i] - my;
      sxx += dx * dx; sxy += dx * dy; sst += dy * dy;
    }
    const b = sxx > 0 ? sxy / sxx : 0;
    const a = my - b * mx;
    let ssr = 0;
    for (let i = 0; i < n; i++) {
      const e = ys[i] - (a + b * xs[i]);
      ssr += e * e;
    }
    return { a, b, r2: sst > 0 ? 1 - ssr / sst : 1 };
  }

  function fmtUtc(mins) {
    const d = new Date(T0_MS + mins * 60000);
    const mon = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getUTCMonth()];
    const hh = String(d.getUTCHours()).padStart(2, "0");
    const mm = String(d.getUTCMinutes()).padStart(2, "0");
    return `${mon} ${d.getUTCDate()}, ${hh}:${mm} UTC`;
  }

  function fmtShortDate(tDays) {
    const d = new Date(T0_MS + tDays * 86400000);
    const mon = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getUTCMonth()];
    return `${mon} ${d.getUTCDate()}`;
  }

  let currentView = null;

  function render() {
    const win = WINDOWS.find(w => w.id === activeId);
    const tStart = (Date.parse(win.startIso) - T0_MS) / 86400000;
    const subset = DATA.filter(d => d[0] / 1440 >= tStart - 1e-6);
    const t0w = subset[0][0] / 1440;
    const span = T_END_DAYS - t0w;
    const yStart = subset[0][1];
    const yEnd = subset[subset.length - 1][1];
    const dY = yEnd - yStart;
    const accCount = subset.filter(d => d[3] === 1).length;

    // Time-weighted 1-hour step-function OLS
    const gx = [], gy = [];
    for (let t = t0w; t <= T_END_DAYS + 1e-9; t += 1 / 24) {
      gx.push(t - t0w);
      gy.push(stepVal(t));
    }
    const tw = ols(gx, gy);
    const ev = ols(subset.map(d => d[0] / 1440 - t0w), subset.map(d => d[1]));

    statsEl.innerHTML = `
      <div class="cs-stat"><div class="cs-stat-k">Records / Span</div><div class="cs-stat-v">${subset.length} · ${span.toFixed(1)}d</div></div>
      <div class="cs-stat"><div class="cs-stat-k">Score Change</div><div class="cs-stat-v">${dY.toFixed(3)} bits</div></div>
      <div class="cs-stat"><div class="cs-stat-k">TW-OLS Slope</div><div class="cs-stat-v">${(tw.b * 365.25).toFixed(2)} b/yr</div></div>
      <div class="cs-stat"><div class="cs-stat-k">TW R&sup2; / Ev-OLS</div><div class="cs-stat-v">${tw.r2.toFixed(3)} · ${(ev.b * 365.25).toFixed(1)}</div></div>
      <div class="cs-stat"><div class="cs-stat-k">Accepted</div><div class="cs-stat-v" style="color:${accCount ? '#be185d' : '#64748b'}">${accCount} / ${subset.length}</div></div>
    `;

    // SVG plot geometry
    const W = 706, H = 270;
    const x0 = 58, x1 = 690, y0 = 18, y1 = 232;
    let yMin = Math.min(...subset.map(d => d[1]));
    let yMax = Math.max(...subset.map(d => d[1]));
    if (showExp && activeId !== "all") yMin = Math.min(yMin, 122.35);
    const pad = Math.max(0.05, (yMax - yMin) * 0.10);
    yMin -= pad;
    yMax += pad;

    const px = t => x0 + ((t - t0w) / Math.max(span, 0.1)) * (x1 - x0);
    const py = v => y1 - ((v - yMin) / (yMax - yMin)) * (y1 - y0);

    const parts = [];
    parts.push(`<defs><clipPath id="cs-clip"><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" /></clipPath></defs>`);
    parts.push(`<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="#ffffff" stroke="#e2e8f0" stroke-width="1" />`);

    // Stored-leaf RAM shading
    if (showRam && T_END_DAYS > T_NOV02_DAYS) {
      const rx0 = Math.max(x0, px(T_NOV02_DAYS));
      const rx1 = px(T_END_DAYS);
      if (rx1 > rx0) {
        parts.push(`<rect x="${rx0.toFixed(1)}" y="${y0}" width="${(rx1 - rx0).toFixed(1)}" height="${y1 - y0}" fill="#fef3c7" fill-opacity="0.5" />`);
        if (T_NOV02_DAYS >= t0w) {
          parts.push(`<line x1="${rx0.toFixed(1)}" y1="${y0}" x2="${rx0.toFixed(1)}" y2="${y1}" stroke="#d97706" stroke-width="1" stroke-dasharray="4 3" />`);
        }
      }
    }

    // Y gridlines (5 ticks)
    const nTicks = 5;
    for (let i = 0; i <= nTicks; i++) {
      const val = yMin + ((yMax - yMin) * i) / nTicks;
      const yy = py(val);
      parts.push(`<line x1="${x0}" y1="${yy.toFixed(1)}" x2="${x1}" y2="${yy.toFixed(1)}" stroke="#f1f5f9" stroke-width="1" />`);
      parts.push(`<text x="${x0 - 7}" y="${(yy + 3.5).toFixed(1)}" text-anchor="end" font-family="ui-monospace,monospace" font-size="10" fill="#64748b">${val.toFixed(activeId === "7d" || activeId === "30d" ? 2 : 1)}</text>`);
    }

    // X ticks (6 ticks)
    for (let i = 0; i <= 5; i++) {
      const td = t0w + (span * i) / 5;
      const xx = px(td);
      parts.push(`<line x1="${xx.toFixed(1)}" y1="${y1}" x2="${xx.toFixed(1)}" y2="${y1 + 4}" stroke="#94a3b8" stroke-width="1" />`);
      parts.push(`<text x="${xx.toFixed(1)}" y="${y1 + 17}" text-anchor="middle" font-family="Helvetica Neue,Arial,sans-serif" font-size="10" fill="#64748b">${fmtShortDate(td)}</text>`);
    }

    parts.push(`<g clip-path="url(#cs-clip)">`);
    // Exponential decay fit overlay (for post-drop windows)
    if (showExp && activeId !== "all") {
      const ya = py(122.3961);
      if (ya >= y0 && ya <= y1) {
        parts.push(`<line x1="${x0}" y1="${ya.toFixed(1)}" x2="${x1}" y2="${ya.toFixed(1)}" stroke="#0f766e" stroke-width="1.1" stroke-dasharray="4 4" stroke-opacity="0.75" />`);
      }
      const pts = [];
      const tExpStart = Math.max(t0w, T_OCT25_DAYS);
      for (let s = 0; s <= 90; s++) {
        const td = tExpStart + ((T_END_DAYS - tExpStart) * s) / 90;
        const yv = 122.3961 + 4.0836 * Math.exp(-0.0647 * (td - T_OCT25_DAYS));
        pts.push(`${px(td).toFixed(1)},${py(yv).toFixed(1)}`);
      }
      if (pts.length > 1) {
        parts.push(`<polyline points="${pts.join(" ")}" fill="none" stroke="#0f766e" stroke-width="2" stroke-dasharray="6 3" />`);
      }
    }

    // Time-weighted OLS overlay
    if (showOLS) {
      const yA = tw.a;
      const yB = tw.a + tw.b * span;
      parts.push(`<line x1="${px(t0w).toFixed(1)}" y1="${py(yA).toFixed(1)}" x2="${px(T_END_DAYS).toFixed(1)}" y2="${py(yB).toFixed(1)}" stroke="#7c3aed" stroke-width="2" stroke-opacity="0.9" />`);
    }

    // Frontier staircase path
    const pCmd = [`M ${px(subset[0][0] / 1440).toFixed(1)} ${py(subset[0][1]).toFixed(1)}`];
    for (let i = 1; i < subset.length; i++) {
      const xCur = px(subset[i][0] / 1440);
      pCmd.push(`L ${xCur.toFixed(1)} ${py(subset[i - 1][1]).toFixed(1)}`);
      pCmd.push(`L ${xCur.toFixed(1)} ${py(subset[i][1]).toFixed(1)}`);
    }
    parts.push(`<path d="${pCmd.join(" ")}" fill="none" stroke="#2563eb" stroke-width="2.1" />`);
    parts.push(`</g>`);

    // Accepted diamond if in window
    subset.forEach(d => {
      if (d[3] === 1) {
        const ax = px(d[0] / 1440), ay = py(d[1]);
        parts.push(`<polygon points="${ax.toFixed(1)},${(ay-5.5).toFixed(1)} ${(ax+5.5).toFixed(1)},${ay.toFixed(1)} ${ax.toFixed(1)},${(ay+5.5).toFixed(1)} ${(ax-5.5).toFixed(1)},${ay.toFixed(1)}" fill="#db2777" stroke="#ffffff" stroke-width="1.3" />`);
      }
    });

    // Hover crosshair group
    parts.push(`<line id="cs-vline" x1="0" y1="${y0}" x2="0" y2="${y1}" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3" visibility="hidden" />`);
    parts.push(`<circle id="cs-dot" cx="0" cy="0" r="4" fill="#1e40af" stroke="#fff" stroke-width="1.5" visibility="hidden" />`);
    parts.push(`<text x="16" y="${(y0 + y1) / 2}" text-anchor="middle" transform="rotate(-90 16 ${(y0 + y1) / 2})" font-family="Helvetica Neue,Arial,sans-serif" font-size="10.5" fill="#64748b">log₂(T) at C=1,000</text>`);
    parts.push(`<rect id="cs-hit" x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="transparent" style="cursor:crosshair" />`);

    svgEl.innerHTML = parts.join("");
    currentView = { subset, t0w, span, x0, x1, y0, y1, px, py, yStart };

    const noteMap = {
      all: "Full 46-day window is dominated by the initial 32-hour drop (145.0 → 126.37) from naive BSGS to textbook 6-class GLV Pollard’s rho.",
      post: "Excludes the Oct 22–23 easy-pickings drop. Captures the transition from low-memory Pollard’s rho to stored-leaf birthday searches (Nov 2+) and a slowing frontier. The event-level exponential fit asymptotes near 122.4 bits, but that level shifts with weighting and window.",
      acc: "Starts at the track’s sole Accepted result (blocksek, 126.0864, <2^72 B RAM). Every subsequent record is Awaiting review.",
      ram: "Stored-leaf birthday era only (peak RAM up to 2^140.25 B). Note how time-weighted slope drops to −15.80 b/yr and flattens rapidly.",
      "30d": "30-day saturation window (−8.75 b/yr TW-OLS). Even if extrapolated linearly, constant-factor squeezing of these O(√n) searches cannot go below the ~116.7-bit 1-insn/leaf floor.",
      "7d": "Final 7.8 days (48 records, 47 of them on Dec 2–7; −23.00 b/yr TW-OLS), driven by Even/Odd 6D sub-banked AArch64 kernels (≤32.94 insns/leaf claimed)."
    };
    noteEl.textContent = noteMap[activeId] || "";

    const hit = document.getElementById("cs-hit");
    const vline = document.getElementById("cs-vline");
    const dot = document.getElementById("cs-dot");

    hit.addEventListener("mousemove", e => {
      const rect = svgEl.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * W;
      const tHover = t0w + ((sx - x0) / (x1 - x0)) * span;
      // Find latest record at or before tHover (step function)
      let rec = subset[0];
      for (let i = 0; i < subset.length; i++) {
        if (subset[i][0] / 1440 <= tHover) rec = subset[i];
        else break;
      }
      const rx = px(rec[0] / 1440);
      const ry = py(rec[1]);
      vline.setAttribute("x1", rx.toFixed(1));
      vline.setAttribute("x2", rx.toFixed(1));
      vline.setAttribute("visibility", "visible");
      dot.setAttribute("cx", rx.toFixed(1));
      dot.setAttribute("cy", ry.toFixed(1));
      dot.setAttribute("fill", rec[3] ? "#db2777" : "#1e40af");
      dot.setAttribute("visibility", "visible");

      const badge = rec[3] ? `<span class="badge-acc">Accepted</span>` : `<span class="badge-wait">Awaiting review</span>`;
      const delta = (rec[1] - yStart).toFixed(4);
      tipEl.innerHTML = `<strong>${rec[1].toFixed(6)}</strong> bits (${delta} in window)<br>${fmtUtc(rec[0])} · <code>${SOLVERS[rec[2]]}</code>${badge}`;
      tipEl.style.display = "block";
      const wrapRect = wrapEl.getBoundingClientRect();
      const tipW = tipEl.offsetWidth || 210;
      let left = e.clientX - wrapRect.left + 12;
      if (left + tipW > wrapRect.width - 6) left = e.clientX - wrapRect.left - tipW - 12;
      tipEl.style.left = Math.max(4, left) + "px";
      tipEl.style.top = Math.max(4, e.clientY - wrapRect.top - 48) + "px";
    });

    hit.addEventListener("mouseleave", () => {
      vline.setAttribute("visibility", "hidden");
      dot.setAttribute("visibility", "hidden");
      tipEl.style.display = "none";
    });
  }

  render();
})();
