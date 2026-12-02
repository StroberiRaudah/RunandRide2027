/*
 * Run & Ride – shared content for both prototypes (A6 and D2).
 * Every section of the 2026 website is here, so both designs carry the same content.
 * Each page themes it with CSS variables: --rr-a (accent 1), --rr-b (accent 2), --rr-ink, --rr-muted,
 * --rr-line, --rr-head (heading font), --rr-radius.
 * Dates, categories and fees are 2027 (official programme slides, 30 Nov 2026); kit, prizes, gallery,
 * sponsors and the stage programme still come from runandride.perkeso.gov.my (2026).
 */
(function () {
  const A = (window.RR_BASE || '') + 'aset/';
  const LIVE = 'https://runandride.perkeso.gov.my/';

  const RR = {
    daftar: 'https://sers.perkeso.gov.my/RR2026',
    terma: LIVE + 'PERATURAN%20DAN%20SYARAT%20PERKESO%20RUN%20AND%20RIDE%202026.pdf',
    phone: '1-300-22-8000',
    email: 'runnride@perkeso.gov.my',

    // Programme 2027 (from the official 2027 programme slides)
    info: {
      flag: { tarikh: '18 April 2027 (Ahad)', masa: '4.00 pagi – 7.30 pagi (ikut kategori)', lokasi: 'Dataran Wawasan, W.P. Putrajaya',
        map: 'https://www.google.com/maps?q=Dataran%20Wawasan%20Putrajaya&output=embed',
        link: 'https://www.google.com/maps/search/?api=1&query=Dataran+Wawasan+Putrajaya' },
      kit: { tarikh: '15 – 17 April 2027 (Khamis hingga Sabtu)', masa: '10.00 pagi – 4.00 petang', lokasi: 'Aras 1, Menara PERKESO Putrajaya, W.P. Putrajaya',
        map: 'https://www.google.com/maps?q=Menara%20PERKESO%20Putrajaya&output=embed',
        link: 'https://www.google.com/maps/search/?api=1&query=Menara+PERKESO+Putrajaya' },
      hexagon: { tarikh: '17 April 2027 (Sabtu)', lokasi: 'Lobi Utama, Menara PERKESO Putrajaya',
        link: 'https://www.google.com/maps/search/?api=1&query=Menara+PERKESO+Putrajaya' },
    },

    // Event categories 2027: flag-off, cut-off, estimated finish and fees
    kategori: [
      { id: '3', km: '3KM', kat: 'Larian', t: 'Inclusive 3KM Run & Walk', flag: '7.30 pagi', cutoff: '1 jam 30 minit', tamat: '7.50 – 9.00 pagi', early: 'RM60', harga: 'RM65' },
      { id: '5', km: '5KM', kat: 'Larian', t: 'Larian 5KM', flag: '7.20 pagi', cutoff: '1 jam 30 minit', tamat: '7.40 – 8.50 pagi', early: 'RM60', harga: 'RM65' },
      { id: '10', km: '10KM', kat: 'Larian', t: 'Larian 10KM', flag: '7.10 pagi', cutoff: '2 jam', tamat: '7.55 – 9.10 pagi', early: 'RM60', harga: 'RM65' },
      { id: '21', km: '21KM', kat: 'Half Marathon', t: 'Half Marathon 21KM', flag: '4.00 pagi', cutoff: '4 jam', tamat: '5.30 – 8.00 pagi', early: 'RM115', harga: 'RM120' },
      { id: '35', km: '35KM', kat: 'Kayuhan', t: 'Kayuhan 35KM', flag: '7.00 pagi', cutoff: '2 jam', tamat: '8.00 – 9.00 pagi', early: 'RM70', harga: 'RM75' },
    ],

    kit: [
      { img: A + 'kit-baju.jpg', t: 'Baju Acara', s: 'Lengan pendek, uniseks · saiz XS hingga 7XL' },
      { img: A + 'kit-medal.jpg', t: 'Medal', s: 'Gabungan plastik kitar semula' },
      { img: A + 'kit-beg.jpg', t: 'Beg Sandang', s: 'Beg guna semula' },
      { img: A + 'kit-bib.jpg', t: 'Nombor Bib', s: 'Dengan keratan cabutan bertuah' },
    ],
    termasuk: [
      ['shirt', 'Baju'], ['medal', 'Medal'], ['food', 'Sarapan'], ['cert', 'E-Sijil'], ['shield', 'Insurans'], ['gift', 'Cabutan Bertuah'],
    ],
    hadiah: [
      { img: A + 'hadiah-1.jpg', n: 'Pelbagai hadiah utama', g: 'Kereta, motosikal dan EV motor', t: 'Pelbagai hadiah utama menanti anda!' },
      { img: A + 'cabutan.jpg', n: 'Hadiah cabutan bertuah', g: 'Pelbagai hadiah menarik untuk peserta', t: 'Pelbagai hadiah cabutan bertuah menanti anda!' },
      { img: A + 'hadiah-2.jpg', n: 'Proton Saga 1.5 AT', g: 'Hadiah utama', t: 'Hadiah utama: Proton Saga 1.5 AT' },
      { img: A + 'hadiah-3.jpg', n: 'Yamaha Ego Gear', g: 'Hadiah utama', t: 'Hadiah utama: Yamaha Ego Gear' },
      { img: A + 'hadiah-4.jpg', n: 'EV Motor Ezi TS1', g: 'Hadiah utama · 3 unit', t: 'Hadiah utama ×3: EV Motor Ezi TS1' },
    ],

    // Race day: flag-off times are 2027; the stage items after 8.30 follow the 2026 programme
    aturcara: [
      ['4.00', 'Flag off 21KM', 'Half marathon', true],
      ['6.30', 'Ketibaan peserta', '', false],
      ['6.45', 'Ketibaan tetamu', '', false],
      ['7.00', 'Flag off 35KM', 'Kayuhan', true],
      ['7.10', 'Flag off larian', '10KM 7.10 · 5KM 7.20 · 3KM 7.30', true],
      ['8.30', 'Acara pentas', '', false],
      ['10.00', 'Cabutan bertuah', '', false],
      ['11.00', 'Tamat', '', false],
    ],

    galeri: { total: 679, thumb: (i) => LIVE + 'assets/gallerythumb/galeri' + i + '.jpg', full: (i) => LIVE + 'assets/gallery/galeri' + i + '.jpg' },

    penaja: [
      { tier: 'Diamond', size: 'xl', logos: ['oxy-logo'] },
      { tier: 'Gold', size: 'l', logos: ['rehab-perkeso-logo', 'pro-hearing-audiolab-system-sdn-bhd', 'logo-meta-baru', 'public-bank-logo'] },
      { tier: 'Silver', size: 'm', logos: ['manulife-logo', 'cgsi-en-logo-with-tagline', 'teh-lin-logo', 'high-res-mg-logo'] },
      { tier: 'Rakan Rasmi · Stesen Air Utama', size: 'm', logos: ['logo-speedy-tigers'] },
      { tier: 'Rakan Rasmi · Stesen Air', size: 'm', logos: ['affluent-healthcare-logo'] },
      { tier: 'Bronze', size: 's', logos: ['20db-hearing-logo', 'bioapps', 'duopharma-distribution', 'ci-eartistic-hearing-and-physiotherapy-centre', 'logo-hasba-final', 'lazcorp-holdings', 'limb-brace', 'persona-logo', 'principal-cimb-logo-color', 'profile-technology-sdn-bhd', 'pusat-pemulihan-anggota-biomedik-sdn-bhd', 'rs-alfa-sdn-bhd', 'secure-logic-tech-sdn-bhd', 'varia-berhad-logo-white-no-word', 'marrybrown-logo', 'm-lab-physio-rehab-centre', 'swi-logo', 'vtf-horizontal-digital-fullcolour'] },
      { tier: 'Penyokong', size: 'xs', logos: ['logo-aiman', 'cmh-dialysis', 'eastspring', 'ilham-medik-prostetik', 'kk-pros', 'logo-merchantrade-wordmark', 'rsp-logo-copy', 'uob-am-rgb', 'logo-alam-medik', 'alpha-prima-supply-sdn-bhd', 'aminvest-logo', 'caring-synergy-dialysis-sdn-bhd', 'david-health-solutions-asia-sdn-bhd', 'logo-foresight', 'logo-black-long', 'medidis-supply-sdn-bhd', 'physiogo-sdn-bhd', 'rhb-logo', 's-n-wordmark-pms', 'tgcc-logo'] },
    ],
  };

  // ---------- icons ----------
  const P = {
    shirt: 'M8 3L3 6l2 5 2-1v10h10V10l2 1 2-5-5-3c-.5 1.8-2 3-4 3S8.5 4.8 8 3z',
    medal: 'M8 2h3l1 5M16 2h-3l-1 5M12 21a6 6 0 100-12 6 6 0 000 12zM12 12.5l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z',
    food: 'M4 11h16a8 8 0 01-16 0zM8 4c0 2 1.5 2 1.5 4M12 3c0 2 1.5 2 1.5 4M16 4c0 2 1.5 2 1.5 4',
    cert: 'M4 4h16v12H4zM8 8h8M8 11h5M15 16l-1 5 2.5-1.5L19 21l-1-5',
    shield: 'M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6zM9 12l2 2 4-4',
    gift: 'M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1.5-3-5-3.5-5-1.2C7 7 12 7 12 7zM12 7c1.5-3 5-3.5 5-1.2C17 7 12 7 12 7z',
    flag: 'M5 21V4M5 4h11l-2 4 2 4H5',
    clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',
    pin: 'M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
    cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
    bag: 'M5 8h14l-1 12H6L5 8zM9 8V6a3 3 0 016 0v2',
    phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2',
    mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
    card: 'M3 6h18v12H3zM3 10h18M7 15h4',
    left: 'M15 5l-7 7 7 7', right: 'M9 5l7 7-7 7', x: 'M6 6l12 12M18 6L6 18', down: 'M12 4v12M6 11l6 6 6-6M5 20h14',
  };
  const ico = (k, cls = 'rr-ico') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[k]}"/></svg>`;
  RR.ico = ico;

  // ---------- base styles (structure only; colours come from the page) ----------
  const css = `
  .rr-ico{width:22px;height:22px;flex:none}
  .rr-ex{font-size:11px;font-weight:700;color:var(--rr-muted);border:1px solid var(--rr-line);border-radius:4px;padding:0 5px;vertical-align:middle}
  .rr-h3{font-family:var(--rr-head,inherit);font-size:clamp(20px,1.8vw,26px);margin:0 0 14px;color:var(--rr-ink)}
  .rr-muted{color:var(--rr-muted)}
  .rr-btn{display:inline-flex;align-items:center;gap:8px;border:0;cursor:pointer;font:700 15px Inter,Segoe UI,Arial,sans-serif;border-radius:var(--rr-radius,12px);padding:12px 20px;background:var(--rr-a);color:#fff;transition:transform .2s,box-shadow .2s;text-decoration:none}
  .rr-btn:hover{transform:translateY(-2px);box-shadow:0 10px 20px rgba(0,0,0,.12)}
  .rr-btn.ghost{background:transparent;color:var(--rr-ink);box-shadow:inset 0 0 0 2px var(--rr-line)}
  /* programme info */
  .rr-info{display:grid;grid-template-columns:1fr 1fr;gap:clamp(20px,3vw,40px)}
  .rr-info-item{display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:stretch}
  .rr-info dl{margin:0;display:grid;gap:12px}
  .rr-info dt{display:flex;gap:8px;align-items:center;font-size:13px;font-weight:700;color:var(--rr-muted)}
  .rr-info dt .rr-ico{width:18px;height:18px;color:var(--rr-a)}
  .rr-info dd{margin:2px 0 0;font-weight:700;color:var(--rr-ink)}
  .rr-info iframe{width:100%;height:100%;min-height:210px;border:0;border-radius:var(--rr-radius,16px);background:#EAF3EC}
  .rr-info .rr-tag{font-family:var(--rr-head,inherit);font-size:20px;margin:0 0 12px;display:flex;align-items:center;gap:10px;color:var(--rr-ink)}
  .rr-info .rr-tag .rr-ico{color:var(--rr-b);width:26px;height:26px}
  /* race kit */
  .rr-kit{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(14px,1.8vw,26px)}
  .rr-kit figure{margin:0;cursor:zoom-in}
  .rr-kit .rr-img{overflow:hidden;border-radius:var(--rr-radius,18px);aspect-ratio:1;box-shadow:0 14px 30px rgba(14,42,74,.10)}
  .rr-kit img{width:100%;height:100%;object-fit:cover;transition:transform .6s}
  .rr-kit figure:hover img{transform:scale(1.05)}
  .rr-kit figcaption{margin-top:12px}
  .rr-kit figcaption b{display:block;font-family:var(--rr-head,inherit);font-size:18px;color:var(--rr-ink)}
  .rr-kit figcaption span{font-size:14px;color:var(--rr-muted)}
  .rr-incl{display:flex;flex-wrap:wrap;gap:clamp(16px,3vw,44px);margin:34px 0 0;padding:22px 0;border-top:1px solid var(--rr-line);border-bottom:1px solid var(--rr-line);align-items:center}
  .rr-incl > b{font-family:var(--rr-head,inherit);color:var(--rr-ink);margin-right:6px}
  .rr-incl span{display:flex;align-items:center;gap:10px;font-weight:600;color:var(--rr-ink)}
  .rr-incl .rr-ico{width:28px;height:28px;color:var(--rr-a)}
  .rr-prize{margin-top:48px;text-align:center}
  .rr-prize .rr-muted{max-width:620px;margin:0 auto}
  .rr-cf{--w:min(380px,62vw);--h:calc(var(--w) * 1.25);position:relative;height:calc(var(--h) + 50px);margin:26px auto 0;overflow:hidden;touch-action:pan-y;user-select:none}
  .rr-cf-item{position:absolute;left:50%;top:34px;width:var(--w);height:var(--h);margin:0;border-radius:var(--rr-radius,18px);overflow:hidden;background:#EEF5F0;box-shadow:0 18px 40px rgba(14,42,74,.16);cursor:pointer;transition:transform .55s cubic-bezier(.2,.8,.2,1),opacity .55s,filter .55s;opacity:0;transform:translateX(-50%) scale(.6);pointer-events:none}
  .rr-cf-item img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}
  .rr-cf-item[data-pos="c"]{opacity:1;z-index:3;transform:translateX(-50%) translateY(-24px) scale(1);pointer-events:auto;cursor:zoom-in}
  .rr-cf-item[data-pos="l"],.rr-cf-item[data-pos="r"]{opacity:1;z-index:2;filter:saturate(.75) brightness(.97);pointer-events:auto}
  .rr-cf-item[data-pos="l"]{transform:translateX(calc(-50% - var(--w) * .78)) scale(.78)}
  .rr-cf-item[data-pos="r"]{transform:translateX(calc(-50% + var(--w) * .78)) scale(.78)}
  .rr-cf-nav{position:absolute;top:50%;z-index:4;width:48px;height:48px;margin-top:-24px;border-radius:50%;border:0;background:#fff;box-shadow:0 6px 16px rgba(14,42,74,.16);cursor:pointer;display:grid;place-items:center;color:var(--rr-ink)}
  .rr-cf-nav.p{left:calc(50% - var(--w) * 1.25)}.rr-cf-nav.n{right:calc(50% - var(--w) * 1.25)}
  .rr-cf-cap{margin:4px 0 0;display:flex;flex-direction:column;align-items:center;gap:6px}
  .rr-cf-cap.in{animation:rrCapIn .5s cubic-bezier(.2,.8,.2,1)}
  @keyframes rrCapIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
  .rr-cf-cap b{font-family:var(--rr-head,inherit);font-size:clamp(26px,2.6vw,38px);line-height:1.1;color:var(--rr-ink)}
  .rr-cf-cap span{font:700 14px Inter,Segoe UI,Arial,sans-serif;color:color-mix(in srgb,var(--rr-a) 75%,#000);white-space:pre}
  @media(max-width:700px){.rr-cf-nav.p{left:4px}.rr-cf-nav.n{right:4px}}
  /* prices */
  .rr-price{width:100%;border-collapse:collapse;font-size:17px}
  .rr-price th{text-align:left;font-size:13px;font-weight:800;letter-spacing:.5px;text-transform:uppercase;color:var(--rr-ink);padding:10px 14px;border-bottom:2px solid var(--rr-line)}
  .rr-price td{padding:16px 14px;border-bottom:1px solid var(--rr-line);font-weight:600;color:var(--rr-ink)}
  .rr-price td:first-child{font-family:var(--rr-head,inherit);font-size:19px}
  .rr-price td:last-child{font-size:19px;font-weight:700}
  .rr-price .eb{color:color-mix(in srgb,var(--rr-a) 72%,#000);font-family:Inter,Segoe UI,Arial,sans-serif;font-size:21px;font-weight:800}
  .rr-notes{display:grid;gap:10px;margin:18px 0 22px;font-size:14px;color:var(--rr-muted)}
  .rr-notes p{margin:0;display:flex;gap:10px;align-items:flex-start}
  .rr-notes .rr-ico{width:18px;height:18px;color:var(--rr-b);margin-top:2px}
  .rr-actions{display:flex;gap:10px;flex-wrap:wrap}
  /* schedule */
  .rr-sched{list-style:none;margin:0;padding:0;position:relative}
  .rr-sched::before{content:"";position:absolute;left:118px;top:10px;bottom:10px;width:2px;background:linear-gradient(var(--rr-b),var(--rr-a))}
  .rr-sched li{display:grid;grid-template-columns:104px 1fr;gap:30px;padding:11px 0;position:relative}
  .rr-sched li::before{content:"";position:absolute;left:112px;top:18px;width:14px;height:14px;border-radius:50%;background:#fff;border:3px solid var(--rr-a)}
  .rr-sched li.hl::before{background:var(--rr-a)}
  .rr-sched time{text-align:right;font-family:var(--rr-head,inherit);font-size:17px;color:var(--rr-ink);padding-top:2px}
  .rr-sched b{display:block;color:var(--rr-ink);font-size:16px}
  .rr-sched span{font-size:14px;color:var(--rr-muted)}
  /* dates + timeline (shared) */
  .rr-dates{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
  .rr-dt{padding:20px 22px;border-radius:var(--rr-radius,18px);background:rgba(255,255,255,.75);border:1px solid var(--rr-line)}
  .rr-dt-d{font-family:var(--rr-head,inherit);font-size:clamp(24px,2.2vw,30px);line-height:1.1;color:var(--rr-ink)}
  .rr-dt b{display:block;margin:4px 0 0;font-size:16px;color:var(--rr-a)}
  .rr-dt p{margin:8px 0 12px;font-size:15px;line-height:1.5;color:var(--rr-muted)}
  .rr-dt a{font-weight:700;font-size:14px;color:var(--rr-b);text-decoration:none}
  .rr-dt a:hover{text-decoration:underline}
  .rr-dt.main{background:linear-gradient(135deg,var(--rr-b),var(--rr-a));border-color:transparent;box-shadow:0 16px 34px rgba(14,42,74,.18)}
  .rr-dt.main .rr-dt-d,.rr-dt.main b,.rr-dt.main a{color:#fff}
  .rr-dt.main p{color:rgba(255,255,255,.92)}
  .rr-tl{list-style:none;margin:28px 0 0;padding:0;display:grid;grid-template-columns:repeat(8,1fr);position:relative}
  .rr-tl::before{content:"";position:absolute;left:0;right:0;top:52px;height:6px;border-radius:6px;background:linear-gradient(90deg,var(--rr-a),var(--rr-b))}
  .rr-tl li{text-align:center;padding:0 6px;position:relative}
  .rr-tl time{display:block;height:34px;font-family:var(--rr-head,inherit);font-size:24px;color:var(--rr-ink)}
  .rr-tl i{display:block;width:18px;height:18px;margin:8px auto 0;border-radius:50%;background:#fff;border:4px solid var(--rr-a);position:relative}
  .rr-tl li.fo i{width:24px;height:24px;margin-top:5px;background:var(--rr-b);border-color:#fff;box-shadow:0 4px 10px rgba(14,42,74,.2)}
  .rr-tl b{display:block;margin-top:12px;font-size:15px;color:var(--rr-ink)}
  .rr-tl span{display:block;font-size:13px;color:var(--rr-muted);margin-top:2px}
  .rr-tl-note{margin:22px 0 0;font-size:14px;color:var(--rr-muted)}
  .rr-tl-note a{color:var(--rr-b);font-weight:700}
  @media(max-width:900px){
    .rr-dates{grid-template-columns:1fr}.rr-dt.main{order:-1}
    .rr-tl{grid-template-columns:1fr;gap:4px}
    .rr-tl::before{left:20px;right:auto;top:0;bottom:0;width:6px;height:auto;background:linear-gradient(180deg,var(--rr-a),var(--rr-b))}
    .rr-tl li{display:grid;grid-template-columns:46px 64px 1fr;align-items:center;text-align:left;padding:6px 0}
    .rr-tl time{grid-column:2;grid-row:1;height:auto;font-size:21px}
    .rr-tl i,.rr-tl li.fo i{grid-column:1;grid-row:1;margin:0 0 0 14px}
    .rr-tl li.fo i{margin-left:11px}
    .rr-tl div{grid-column:3}.rr-tl b{margin:0}
  }
  /* routes */
  .rr-tabs{display:flex;gap:clamp(14px,2vw,26px);border-bottom:2px solid var(--rr-line);margin-bottom:24px}
  .rr-tabs button{border:0;background:none;padding:6px 2px 10px;cursor:pointer;font-family:var(--rr-head,inherit);font-size:20px;color:var(--rr-muted);position:relative}
  .rr-tabs button::after{content:"";position:absolute;left:0;right:0;bottom:-2px;height:4px;background:var(--rr-a);transform:scaleX(0);transition:transform .25s;transform-origin:left}
  .rr-tabs button.on{color:var(--rr-ink)}.rr-tabs button.on::after{transform:scaleX(1)}
  .rr-race{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(20px,4vw,56px);align-items:center;padding:10px 0 6px}
  .rr-race .rr-h3{margin:22px 0 0}
  .rr-race .rr-map{aspect-ratio:16/9;border-radius:var(--rr-radius,18px);overflow:hidden;cursor:zoom-in;box-shadow:0 14px 30px rgba(14,42,74,.1);background:#F3F6F3}
  .rr-race .rr-stats{grid-template-columns:1fr}
  .rr-race .rr-stats div{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:14px 0;border-bottom:1px solid var(--rr-line)}
  .rr-race .rr-stats dd{margin:0}
  .rr-race .rr-stats dd{white-space:nowrap;font-size:clamp(18px,1.4vw,22px)}
  .rr-race .rr-map img{display:block;width:100%;height:100%;object-fit:cover}
  .rr-race .rr-map.rr-dummy{cursor:default}
  .rr-race .rr-map.rr-dummy img{pointer-events:none;user-select:none;-webkit-user-drag:none}
  .rr-race .rr-km{display:flex;flex-direction:column;align-items:flex-start;gap:12px;text-decoration:none;min-width:3.2ch}
  .rr-race .rr-num{font-family:var(--rr-head,inherit);font-size:clamp(52px,5.5vw,92px);line-height:.9;color:var(--rr-a);transition:transform .2s}
  .rr-race .rr-km:hover .rr-num{transform:translateY(-4px)}
  .rr-race .rr-km{align-self:flex-start;cursor:pointer}
  .rr-race .rr-km:hover .rr-num{color:color-mix(in srgb,var(--rr-a) 75%,#000)}
  .rr-stats{display:grid;grid-template-columns:repeat(3,1fr);margin:0;border-top:2px solid var(--rr-line)}
  .rr-stats div{padding:16px 18px 4px 0}
  .rr-stats dt{display:flex;gap:8px;align-items:center;font-size:13px;font-weight:700;color:var(--rr-muted)}
  .rr-stats dt .rr-ico{width:18px;height:18px;color:var(--rr-b)}
  .rr-stats dd{margin:6px 0 0;font-family:var(--rr-head,inherit);font-size:clamp(20px,1.8vw,26px);color:var(--rr-ink)}
  .rr-race .rr-muted{font-size:14px;margin:16px 0 0}
  .rr-extra{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:28px 0 0;padding-top:20px;border-top:1px solid var(--rr-line);color:var(--rr-ink)}
  .rr-extra .rr-ico{color:var(--rr-b)}
  .rr-extra a{color:var(--rr-b);font-weight:700;margin-left:auto}
  .rr-route{display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(18px,3vw,40px);align-items:start}
  .rr-route .rr-kat{border-radius:var(--rr-radius,18px);overflow:hidden;aspect-ratio:3/2}
  .rr-route .rr-kat img{width:100%;height:100%;object-fit:cover}
  .rr-route .rr-map{border-radius:var(--rr-radius,18px);overflow:hidden;cursor:zoom-in;box-shadow:0 14px 30px rgba(14,42,74,.1);max-height:560px;background:#F3F6F3}
  .rr-route .rr-map img{width:100%;height:100%;max-height:560px;object-fit:contain}
  .rr-route p{font-size:14px;color:var(--rr-muted);margin:14px 0 0}
  /* gallery */
  .rr-mosaic{display:grid;grid-template-columns:2fr 1fr 1fr 1.4fr;grid-template-rows:200px 200px;gap:12px}
  .rr-mosaic img{width:100%;height:100%;object-fit:cover;border-radius:var(--rr-radius,16px);cursor:zoom-in;transition:filter .3s}
  .rr-mosaic img:hover{filter:brightness(1.07)}
  .rr-mosaic img:nth-child(1){grid-row:span 2}.rr-mosaic img:nth-child(4){grid-row:span 2}
  .rr-galbar{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:18px;flex-wrap:wrap}
  /* sponsors */
  .rr-tier{display:grid;grid-template-columns:200px 1fr;gap:24px;align-items:center;padding:20px 0;border-top:1px solid var(--rr-line)}
  .rr-tier h4{margin:0;font-size:13px;letter-spacing:1px;text-transform:uppercase;color:var(--rr-ink)}
  .rr-logos{display:flex;flex-wrap:wrap;gap:12px;align-items:center}
  .rr-logo{display:flex;align-items:center;justify-content:center;padding:10px 14px;background:#fff;border-radius:12px;box-shadow:0 0 0 1px var(--rr-line);overflow:hidden}
  .rr-logo img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain}
  .rr-logo.rr-dark{background:var(--rr-b)}
  .xl .rr-logo{width:280px;height:130px}.l .rr-logo{width:200px;height:100px}.m .rr-logo{width:160px;height:84px}.s .rr-logo{width:128px;height:68px}.xs .rr-logo{width:108px;height:58px}
  /* contact */
  .rr-contact{display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(20px,3vw,40px);align-items:stretch}
  .rr-contact .rr-line{display:flex;gap:14px;align-items:center;padding:16px 0;border-bottom:1px solid var(--rr-line)}
  .rr-contact .rr-line .rr-ico{width:28px;height:28px;color:var(--rr-a)}
  .rr-contact .rr-line small{display:block;color:var(--rr-muted);font-size:13px}
  .rr-contact .rr-line b{font-size:18px;color:var(--rr-ink)}
  .rr-contact iframe{width:100%;min-height:300px;height:100%;border:0;border-radius:var(--rr-radius,16px);background:#EAF3EC}
  /* lightbox + gallery modal */
  .rr-lb{position:fixed;inset:0;z-index:100;background:rgba(240,247,252,.97);display:none;align-items:center;justify-content:center;padding:60px 20px 30px}
  .rr-lb.open{display:flex}
  .rr-lb img{max-width:min(1100px,100%);max-height:86vh;border-radius:14px;box-shadow:0 20px 50px rgba(14,42,74,.25)}
  .rr-lb .rr-close{position:absolute;top:16px;right:18px;width:46px;height:46px;border:0;border-radius:12px;background:#fff;box-shadow:0 4px 12px rgba(14,42,74,.12);cursor:pointer;display:grid;place-items:center;color:var(--rr-ink)}
  .rr-lb .rr-nav{position:absolute;top:50%;transform:translateY(-50%);width:50px;height:50px;border:0;border-radius:12px;background:#fff;box-shadow:0 4px 12px rgba(14,42,74,.12);cursor:pointer;display:grid;place-items:center;color:var(--rr-ink)}
  .rr-lb .rr-prev{left:16px}.rr-lb .rr-next{right:16px}
  .rr-lb .rr-dl{position:absolute;bottom:18px;left:50%;transform:translateX(-50%)}
  .rr-gm{position:fixed;inset:0;z-index:90;background:#F7FBFD;display:none;flex-direction:column}
  .rr-gm.open{display:flex}
  .rr-gm header{position:static;display:flex;align-items:center;justify-content:space-between;padding:16px clamp(16px,3vw,40px);border-bottom:1px solid var(--rr-line);background:#fff;box-shadow:none}
  .rr-gm header b{font-family:var(--rr-head,inherit);font-size:22px;color:var(--rr-ink)}
  .rr-gm .rr-grid{overflow:auto;padding:16px clamp(16px,3vw,40px) 40px;display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px}
  .rr-gm .rr-grid img{width:100%;aspect-ratio:3/2;object-fit:cover;border-radius:10px;cursor:zoom-in;background:#E8F0EA}
  @media(max-width:1000px){
    .rr-info,.rr-info-item,.rr-prize,.rr-route,.rr-contact,.rr-race,.rr-stats{grid-template-columns:1fr}
    .rr-race .rr-stats{grid-template-columns:1fr}.rr-race .rr-map{order:2}
    .rr-kit{grid-template-columns:repeat(2,1fr)}
    .rr-tier{grid-template-columns:1fr;gap:12px}
    .rr-mosaic{grid-template-columns:1fr 1fr;grid-template-rows:none}
    .rr-mosaic img{height:150px}.rr-mosaic img:nth-child(1),.rr-mosaic img:nth-child(4){grid-row:auto}
    .xl .rr-logo{width:100%}.l .rr-logo,.m .rr-logo{width:calc(50% - 6px)}.s .rr-logo,.xs .rr-logo{width:calc(33.3% - 8px)}
  }
  @media(max-width:560px){.rr-sched::before{left:86px}.rr-sched li{grid-template-columns:74px 1fr;gap:26px}.rr-sched li::before{left:80px}.rr-sched time{font-size:15px}.rr-price td,.rr-price th{padding:12px 8px}}
  `;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.prepend(style);

  // ---------- lightbox (single image, or a list with prev/next + download) ----------
  let lb, lbList = [], lbIdx = 0;
  function lightbox(list, idx) {
    if (!lb) {
      lb = document.createElement('div');
      lb.className = 'rr-lb';
      lb.innerHTML = `<button class="rr-close" aria-label="Tutup">${ico('x')}</button><button class="rr-nav rr-prev" aria-label="Sebelum">${ico('left')}</button><img alt=""><button class="rr-nav rr-next" aria-label="Seterusnya">${ico('right')}</button><a class="rr-btn rr-dl" target="_blank" rel="noopener">${ico('down')}Muat Turun</a>`;
      document.body.appendChild(lb);
      lb.addEventListener('click', (e) => { if (e.target === lb || e.target.closest('.rr-close')) lb.classList.remove('open'); });
      lb.querySelector('.rr-prev').onclick = () => show(lbIdx - 1);
      lb.querySelector('.rr-next').onclick = () => show(lbIdx + 1);
      addEventListener('keydown', (e) => {
        if (!lb.classList.contains('open')) return;
        if (e.key === 'Escape') lb.classList.remove('open');
        if (e.key === 'ArrowLeft') show(lbIdx - 1);
        if (e.key === 'ArrowRight') show(lbIdx + 1);
      });
    }
    lbList = list; show(idx || 0); lb.classList.add('open');
  }
  function show(i) {
    lbIdx = (i + lbList.length) % lbList.length;
    const src = lbList[lbIdx];
    lb.querySelector('img').src = src;
    lb.querySelector('.rr-dl').href = src;
    lb.querySelectorAll('.rr-nav').forEach((b) => (b.style.display = lbList.length > 1 ? '' : 'none'));
    lb.querySelector('.rr-dl').style.display = lbList.length > 1 ? '' : 'none';
  }
  RR.lightbox = lightbox;

  // ---------- dummy route map (placeholder until the real 2027 maps arrive) ----------
  function dummyMap(r, i) {
    const R = 70 + i * 28, cx = 400, cy = 225;
    const pts = [[0, 1], [50, .8], [110, 1.1], [170, .9], [230, 1.05], [290, .85], [340, 1]]
      .map(([a, k]) => { const t = a * Math.PI / 180; return [(cx + Math.cos(t) * R * 1.3 * k).toFixed(0), (cy + Math.sin(t) * R * .9 * k).toFixed(0)]; });
    const route = 'M' + pts.map((p) => p.join(' ')).join(' L') + ' Z';
    const [sx, sy] = pts[0];
    let streets = '';
    for (let x = 40; x < 800; x += 95) streets += `<path d="M${x} 0 L${x + 40} 450"/>`;
    for (let y = 30; y < 450; y += 85) streets += `<path d="M0 ${y} L800 ${y - 25}"/>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
      <rect width="800" height="450" fill="#F1F5EE"/>
      <path d="M-20 380 C 160 320, 260 440, 430 390 S 690 300, 820 340" fill="none" stroke="#CFE6F5" stroke-width="58"/>
      <rect x="570" y="40" width="160" height="100" rx="18" fill="#DDEFD4"/><rect x="60" y="110" width="120" height="120" rx="18" fill="#DDEFD4"/>
      <g stroke="#FFFFFF" stroke-width="9" fill="none">${streets}</g>
      <path d="${route}" fill="none" stroke="#6DB33F" stroke-width="12" stroke-linejoin="round" opacity=".35"/>
      <path d="${route}" fill="none" stroke="#0098DA" stroke-width="6" stroke-linejoin="round" stroke-dasharray="16 10"/>
      <circle cx="${sx}" cy="${sy}" r="17" fill="#6DB33F" stroke="#fff" stroke-width="5"/>
      <text x="${+sx + 26}" y="${+sy + 6}" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="18" font-weight="700" fill="#0E2A3A">MULA / TAMAT</text>
      <rect x="24" y="24" width="250" height="54" rx="10" fill="#fff"/>
      <text x="44" y="59" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="22" font-weight="800" fill="#0E2A3A">Peta laluan ${r.km}</text>
      <rect x="586" y="392" width="190" height="38" rx="8" fill="#fff" opacity=".92"/>
      <text x="681" y="417" text-anchor="middle" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="16" font-weight="700" fill="#5A7186">GAMBAR CONTOH</text>
      <g transform="rotate(-18 400 225)" font-family="Inter,Segoe UI,Arial,sans-serif" font-weight="800" fill="#0E2A3A" opacity=".12" text-anchor="middle">
        <text x="400" y="150" font-size="34">CONTOH · BUKAN LALUAN SEBENAR</text>
        <text x="400" y="250" font-size="34">CONTOH · BUKAN LALUAN SEBENAR</text>
        <text x="400" y="350" font-size="34">CONTOH · BUKAN LALUAN SEBENAR</text>
      </g>
    </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  // ---------- renderers ----------
  const $ = (sel) => document.querySelector(sel);

  RR.render = {
    info(el) {
      const box = (cls, date, title, time, place, link) => `<div class="rr-dt${cls}"><div class="rr-dt-d">${date}</div><b>${title}</b><p>${time}<br>${place}</p><a href="${link}" target="_blank" rel="noopener">Peta →</a></div>`;
      el.innerHTML = `<div class="rr-dates">${box('', '15 – 17 April', 'Ambil kit', '10.00 pagi – 4.00 petang', 'Aras 1, Menara PERKESO Putrajaya', RR.info.kit.link)}${box('', '17 April', 'Hexagon Challenge', 'Masa akan dimaklumkan', 'Lobi Utama, Menara PERKESO Putrajaya', RR.info.hexagon.link)}${box(' main', '18 April', 'Hari acara', 'Flag off dari 4.00 pagi', 'Dataran Wawasan, Putrajaya', RR.info.flag.link)}</div>`;
    },

    kit(el) {
      el.innerHTML = `<div class="rr-kit">${RR.kit.map((k, i) => `<figure data-i="${i}"><div class="rr-img"><img src="${k.img}" alt="${k.t}" loading="lazy"></div><figcaption><b>${k.t}</b><span>${k.s}</span></figcaption></figure>`).join('')}</div>
        <div class="rr-incl"><b>Termasuk</b>${RR.termasuk.map(([i, t]) => `<span>${ico(i)}${t}</span>`).join('')}</div>
        <div class="rr-prize">
          <h3 class="rr-h3">Cabutan bertuah</h3>
          <div class="rr-cf">
            ${RR.hadiah.map((h, i) => `<figure class="rr-cf-item" data-i="${i}"><img src="${h.img}" alt="${h.t}" loading="lazy" draggable="false"></figure>`).join('')}
            <button class="rr-cf-nav p" aria-label="Sebelum">${ico('left')}</button><button class="rr-cf-nav n" aria-label="Seterusnya">${ico('right')}</button>
          </div>
          <p class="rr-cf-cap"><b></b><span></span></p>
        </div>`;
      const kitImgs = RR.kit.map((k) => k.img);
      el.querySelectorAll('.rr-kit figure').forEach((f) => f.onclick = () => lightbox(kitImgs, +f.dataset.i));
      const cards = [...el.querySelectorAll('.rr-cf-item')], n = cards.length;
      let p = 0, t;
      const go = (i) => {
        p = (i + n) % n;
        cards.forEach((c, k) => {
          let d = k - p; if (d > n / 2) d -= n; if (d < -n / 2) d += n;   // -1 left, 0 centre, +1 right
          c.dataset.pos = d === 0 ? 'c' : d === -1 ? 'l' : d === 1 ? 'r' : 'x';
        });
        const cap = el.querySelector('.rr-cf-cap');
        cap.querySelector('b').textContent = RR.hadiah[p].n;
        cap.querySelector('span').textContent = RR.hadiah[p].g + '  ·  ' + (p + 1) + ' / ' + n;
        cap.classList.remove('in'); void cap.offsetWidth; cap.classList.add('in');
      };
      const restart = () => { clearInterval(t); t = setInterval(() => go(p + 1), 5000); };
      cards.forEach((c) => c.onclick = () => {
        const i = +c.dataset.i;
        if (i === p) lightbox(RR.hadiah.map((h) => h.img), p); else { go(i); restart(); }
      });
      el.querySelector('.rr-cf-nav.p').onclick = () => { go(p - 1); restart(); };
      el.querySelector('.rr-cf-nav.n').onclick = () => { go(p + 1); restart(); };
      const cf = el.querySelector('.rr-cf'); let x0 = null;
      cf.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
      cf.addEventListener('pointerup', (e) => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) { go(dx < 0 ? p + 1 : p - 1); restart(); } });
      cf.addEventListener('mouseenter', () => clearInterval(t)); cf.addEventListener('mouseleave', restart);
      go(0); restart();
    },

    harga(el) {
      el.innerHTML = `<table class="rr-price"><thead><tr><th>Kategori</th><th>Jarak</th><th>Early Bird</th><th>Harga Sebenar</th></tr></thead>
        <tbody>${RR.kategori.map((h) => `<tr><td>${h.kat}</td><td>${h.id === '3' ? 'Inclusive 3KM Run &amp; Walk' : h.km}</td><td class="eb">${h.early}</td><td>${h.harga}</td></tr>`).join('')}</tbody></table>
        <div class="rr-notes">
          <p>${ico('gift')}<span>Kadar Early Bird terhad kepada <b>5,000 penyertaan terawal</b>.</span></p>
          <p>${ico('cal')}<span>Tawaran kadar Early Bird sah untuk pendaftaran individu atau berkumpulan.</span></p>
          <p>${ico('card')}<span>Bayaran buat masa ini hanya melalui <b>kad debit atau kad kredit</b>. Bayaran melalui FPX tidak dapat dilakukan buat sementara waktu.</span></p>
        </div>
        <div class="rr-actions"><a class="rr-btn" href="${RR.daftar}" target="_blank" rel="noopener">Daftar Sekarang →</a><a class="rr-btn ghost" href="${RR.terma}" target="_blank" rel="noopener">Terma &amp; Syarat (PDF)</a></div>`;
    },

    aturcara(el) {
      el.innerHTML = `<ol class="rr-tl">${RR.aturcara.map(([t, a, s, f]) => `<li class="${f ? 'fo' : ''}"><time>${t}</time><i></i><div><b>${a}</b>${s ? `<span>${s}</span>` : ''}</div></li>`).join('')}</ol>
        <p class="rr-tl-note">Acara pentas berdasarkan aturcara 2026. <a href="#">Lihat poster 2026 →</a></p>`;
      el.querySelector('.rr-tl-note a').onclick = (e) => { e.preventDefault(); lightbox([A + 'aturcara-2026.jpg'], 0); };
    },

    laluan(el) {
      // 2027 route maps are not ready: each category shows a dummy map (dummyMap) until PERKESO sends the real ones.
      // To use a real map later, add `map: A + 'laluan-21km.jpg'` to that category in RR.kategori.
      el.innerHTML = `<div class="rr-tabs" role="tablist">${RR.kategori.map((r, i) => `<button class="${i ? '' : 'on'}" data-i="${i}" role="tab">${r.km}</button>`).join('')}</div>
        <div class="rr-race"><div class="rr-side"><a class="rr-km" href="${RR.daftar}" target="_blank" rel="noopener"><span class="rr-num"></span></a><h3 class="rr-h3"></h3>
          <dl class="rr-stats"><div><dt>${ico('flag')}Flag-off</dt><dd data-k="flag"></dd></div><div><dt>${ico('clock')}Had masa (cut-off)</dt><dd data-k="cutoff"></dd></div><div><dt>${ico('medal')}Anggaran tamat</dt><dd data-k="tamat"></dd></div></dl></div>
          <div class="rr-map"><img alt="Peta laluan"></div></div>`;
      const mapOf = (r, i) => r.map || dummyMap(r, i);
      const set = (i) => {
        const r = RR.kategori[i];
        el.querySelector('.rr-map img').src = mapOf(r, i);
        el.querySelector('.rr-map img').alt = 'Peta laluan ' + r.t;
        const box = el.querySelector('.rr-map'), img = box.querySelector('img');
        const real = RR.kategori.filter((k) => k.map);
        box.classList.toggle('rr-dummy', !r.map);
        box.onclick = r.map ? () => lightbox(real.map((k) => k.map), real.indexOf(r)) : null;
        img.draggable = !!r.map;
        img.oncontextmenu = r.map ? null : (e) => e.preventDefault();
        el.querySelector('.rr-num').textContent = r.km;
        el.querySelector('.rr-km').setAttribute('aria-label', `Daftar ${r.t}`);
        el.querySelector('.rr-km').title = `Daftar ${r.t}`;
        el.querySelector('.rr-race h3').textContent = r.t;
        el.querySelectorAll('.rr-stats dd').forEach((d) => (d.textContent = r[d.dataset.k]));
        el.querySelectorAll('.rr-tabs button').forEach((b) => b.classList.toggle('on', +b.dataset.i === i));
      };
      el.querySelectorAll('.rr-tabs button').forEach((b) => b.onclick = () => set(+b.dataset.i));
      set(0);
    },

    galeri(el, picks) {
      el.innerHTML = `<div class="rr-mosaic">${picks.map((p) => `<img src="${p}" alt="Galeri Run &amp; Ride 2026" loading="lazy">`).join('')}</div>
        <div class="rr-galbar"><span class="rr-muted">Our Memory Together · ${RR.galeri.total} gambar Run &amp; Ride 2026</span><button class="rr-btn rr-open">Lihat semua gambar →</button></div>`;
      el.querySelectorAll('.rr-mosaic img').forEach((im, i) => im.onclick = () => lightbox(picks, i));
      let gm;
      el.querySelector('.rr-open').onclick = () => {
        if (!gm) {
          gm = document.createElement('div');
          gm.className = 'rr-gm';
          gm.innerHTML = `<header><b>Galeri Run &amp; Ride 2026</b><button class="rr-btn ghost rr-x">${ico('x')}Tutup</button></header><div class="rr-grid"></div>`;
          document.body.appendChild(gm);
          const grid = gm.querySelector('.rr-grid');
          const full = [];
          for (let i = 1; i <= RR.galeri.total; i++) {
            full.push(RR.galeri.full(i));
            const im = document.createElement('img');
            im.loading = 'lazy'; im.decoding = 'async'; im.alt = ''; im.src = RR.galeri.thumb(i);
            im.onclick = () => lightbox(full, i - 1);
            grid.appendChild(im);
          }
          gm.querySelector('.rr-x').onclick = () => gm.classList.remove('open');
        }
        gm.classList.add('open');
      };
    },

    penaja(el) {
      el.innerHTML = RR.penaja.map((t) => `<div class="rr-tier ${t.size}"><h4>${t.tier}</h4><div class="rr-logos">${t.logos.map((l) => `<span class="rr-logo${l.includes('white') ? ' rr-dark' : ''}"><img src="${A}penaja/${l}.png" alt="${l.replace(/-/g, ' ')}" loading="lazy"></span>`).join('')}</div></div>`).join('');
    },

    hubungi(el) {
      el.innerHTML = `<div class="rr-contact"><div>
          <a class="rr-line" href="tel:1300228000">${ico('phone')}<span><small>Telefon</small><b>${RR.phone}</b></span></a>
          <a class="rr-line" href="mailto:${RR.email}">${ico('mail')}<span><small>Emel</small><b>${RR.email}</b></span></a>
          <a class="rr-line" href="${RR.info.kit.link}" target="_blank" rel="noopener">${ico('pin')}<span><small>Alamat</small><b>Menara PERKESO Putrajaya</b></span></a>
        </div><iframe loading="lazy" title="Peta Menara PERKESO Putrajaya" referrerpolicy="no-referrer-when-downgrade" src="${RR.info.kit.map}"></iframe></div>`;
    },
  };

  window.RR = RR;
})();
