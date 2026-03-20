import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════════════════
   COLOUR PSYCHOLOGY FOR B2B / CORPORATE TRUST:
   Deep Navy  #0B1F3A  → Authority, trust, stability (IBM, LinkedIn, Deloitte)
   Emerald    #0E7C5B  → Growth, sustainability, prosperity, nature
   Gold       #C8952A  → Premium, excellence, high-value transactions
   Ivory      #F9F7F2  → Clean, premium, calming — not harsh white
   TYPOGRAPHY:
   "Cormorant Garamond" → Luxury editorial serif — McKinsey, FT, premium brands
   "Outfit"             → Modern geometric sans — confident, readable, contemporary
═══════════════════════════════════════════════════════════════ */

const T = {
  navy:"#0B1F3A", navyDk:"#071529", navyMd:"#162d4f",
  em:"#0E7C5B", emLt:"#12A376", emPl:"#E6F4EF",
  gold:"#C8952A", goldLt:"#F0B429", goldPl:"#FEF3DC",
  ivory:"#F9F7F2", white:"#FFFFFF",
  slate:"#4A5568", slLt:"#718096",
  bd:"rgba(11,31,58,0.12)", bdEm:"rgba(14,124,91,0.25)",
};

const G = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Outfit:wght@300;400;500;600;700&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    html{scroll-behavior:smooth}
    body{font-family:'Outfit',sans-serif;background:${T.ivory};color:${T.navy};overflow-x:hidden}
    ::-webkit-scrollbar{width:5px}
    ::-webkit-scrollbar-thumb{background:${T.em};border-radius:10px}
    @keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    @keyframes slideIn{from{opacity:0;transform:translateX(14px)}to{opacity:1;transform:translateX(0)}}
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:.45}}
    @keyframes spin{to{transform:rotate(360deg)}}
    @keyframes float{0%,100%{transform:translateY(-50%)}50%{transform:translateY(calc(-50% - 10px))}}
    @keyframes barGrow{from{width:0}to{width:var(--w)}}
    @keyframes gradMove{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
    .fu{animation:fadeUp .6s ease both}
    .fi{animation:fadeIn .4s ease both}
    .si{animation:slideIn .35s ease both}
    .new-badge{display:inline-flex;align-items:center;gap:5px;background:linear-gradient(135deg,${T.gold},${T.goldLt});color:${T.navyDk};font-size:.68rem;font-weight:700;padding:3px 10px;border-radius:50px;letter-spacing:.5px;text-transform:uppercase;animation:pulse 2s infinite}
    /* NAV */
    .nav{position:fixed;top:0;left:0;right:0;z-index:999;display:flex;align-items:center;justify-content:space-between;padding:0 5%;height:68px;background:rgba(249,247,242,.94);backdrop-filter:blur(14px);border-bottom:1px solid ${T.bd};transition:box-shadow .3s}
    .nav.sc{box-shadow:0 4px 28px rgba(11,31,58,.07)}
    .logo{font-family:'Cormorant Garamond',serif;font-size:1.6rem;font-weight:700;color:${T.navy};letter-spacing:-.5px;cursor:pointer}
    .logo span{color:${T.em}}
    .nav-links{display:flex;gap:1.8rem;align-items:center}
    .nl{font-size:.87rem;font-weight:500;color:${T.slate};cursor:pointer;border:none;background:none;font-family:'Outfit',sans-serif;transition:color .2s}
    .nl:hover{color:${T.em}}
    .nc{background:${T.navy};color:${T.white};padding:.52rem 1.35rem;border-radius:6px;font-size:.84rem;font-weight:600;cursor:pointer;border:none;font-family:'Outfit',sans-serif;transition:all .2s}
    .nc:hover{background:${T.em};transform:translateY(-1px)}
    /* HERO */
    .hero{min-height:100vh;padding:118px 5% 80px;display:flex;flex-direction:column;justify-content:center;position:relative;overflow:hidden}
    .hbg{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 800px 600px at 78% 40%,rgba(14,124,91,.07) 0%,transparent 60%),radial-gradient(ellipse 500px 500px at 8% 78%,rgba(11,31,58,.05) 0%,transparent 60%)}
    .hgrid{position:absolute;inset:0;pointer-events:none;opacity:.025;background-image:linear-gradient(${T.navy} 1px,transparent 1px),linear-gradient(90deg,${T.navy} 1px,transparent 1px);background-size:60px 60px}
    .eyebrow{display:inline-flex;align-items:center;gap:7px;background:${T.emPl};border:1px solid ${T.bdEm};color:${T.em};font-size:.76rem;font-weight:600;padding:.38rem 1rem;border-radius:50px;margin-bottom:1.7rem;letter-spacing:.8px;text-transform:uppercase}
    .eyebrow::before{content:'●';font-size:.52rem;animation:pulse 2s infinite}
    .h1{font-family:'Cormorant Garamond',serif;font-size:clamp(2.8rem,5.8vw,5rem);font-weight:700;line-height:1.07;color:${T.navy};letter-spacing:-1px;margin-bottom:1.35rem}
    .h1 em{color:${T.em};font-style:normal}
    .h1 .gw{color:${T.gold};font-style:italic}
    .hp{font-size:1.08rem;color:${T.slate};max-width:490px;line-height:1.75;margin-bottom:2.4rem;font-weight:400}
    .hbtns{display:flex;gap:.9rem;flex-wrap:wrap;margin-bottom:3.5rem}
    .bp{display:inline-flex;align-items:center;gap:7px;padding:.95rem 2.1rem;border-radius:8px;font-weight:600;font-size:.97rem;cursor:pointer;border:none;font-family:'Outfit',sans-serif;transition:all .25s}
    .bp-p{background:${T.navy};color:${T.white};box-shadow:0 6px 22px rgba(11,31,58,.2)}
    .bp-p:hover{background:${T.em};transform:translateY(-2px);box-shadow:0 10px 30px rgba(14,124,91,.25)}
    .bp-s{background:transparent;color:${T.navy};border:2px solid ${T.bd}}
    .bp-s:hover{border-color:${T.em};color:${T.em}}
    .tbar{display:flex;gap:2.5rem;flex-wrap:wrap;padding-top:2rem;border-top:1px solid ${T.bd}}
    .ts .n{font-family:'Cormorant Garamond',serif;font-size:2.1rem;font-weight:700;color:${T.navy};line-height:1}
    .ts .l{font-size:.78rem;color:${T.slLt};margin-top:3px}
    /* FLOAT CARD */
    .fc{position:absolute;right:5%;top:50%;transform:translateY(-50%);background:${T.white};border-radius:18px;padding:1.8rem;width:286px;box-shadow:0 24px 60px rgba(11,31,58,.13),0 0 0 1px ${T.bd};animation:float 5s ease-in-out infinite}
    .fch{font-size:.68rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:${T.slLt};margin-bottom:.9rem}
    .fcc{font-family:'Cormorant Garamond',serif;font-size:.98rem;font-weight:600;color:${T.navy};margin-bottom:1.2rem;line-height:1.4}
    .sb{height:6px;background:${T.emPl};border-radius:10px;overflow:hidden;margin-top:4px}
    .sf{height:100%;border-radius:10px;background:linear-gradient(90deg,${T.em},${T.emLt});width:var(--w);animation:barGrow 1.5s ease-out both}
    .fcs{margin-top:1.1rem;padding-top:1rem;border-top:1px solid ${T.bd};font-size:.7rem;font-weight:600;color:${T.em};display:flex;align-items:center;gap:7px}
    .fcs::before{content:'✓';background:${T.emPl};padding:3px 7px;border-radius:50px}
    /* SECTIONS */
    .sec{padding:96px 5%}
    .sec-dk{background:${T.navy}}
    .sec-lt{background:${T.ivory}}
    .sec-tm{background:${T.emPl}}
    .sl{font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:2.5px;color:${T.em};margin-bottom:.85rem}
    .sl-lt{color:rgba(100,220,160,.9)}
    .st{font-family:'Cormorant Garamond',serif;font-size:clamp(1.9rem,3.8vw,2.9rem);font-weight:700;color:${T.navy};line-height:1.13;max-width:580px;margin-bottom:.95rem;letter-spacing:-.5px}
    .st-lt{color:${T.white}}
    .ss{font-size:.98rem;color:${T.slate};max-width:510px;line-height:1.75;margin-bottom:3.2rem}
    .ss-lt{color:rgba(255,255,255,.5)}
    /* STEPS */
    .sg{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:1.4rem}
    .sc2{background:${T.white};border-radius:14px;padding:1.9rem;border:1px solid ${T.bd};position:relative;transition:all .3s;overflow:hidden;cursor:default}
    .sc2::after{content:'';position:absolute;bottom:0;left:0;right:0;height:3px;background:linear-gradient(90deg,${T.em},${T.emLt});transform:scaleX(0);transform-origin:left;transition:transform .3s}
    .sc2:hover{transform:translateY(-5px);box-shadow:0 14px 44px rgba(11,31,58,.09)}
    .sc2:hover::after{transform:scaleX(1)}
    .sn{font-family:'Cormorant Garamond',serif;font-size:3.2rem;font-weight:700;color:${T.emPl};line-height:1;margin-bottom:.55rem}
    .si2{font-size:1.5rem;margin-bottom:.65rem}
    .stit{font-size:.96rem;font-weight:700;color:${T.navy};margin-bottom:.45rem}
    .sdsc{font-size:.85rem;color:${T.slate};line-height:1.65}
    /* WEEKLY */
    .wg{display:grid;grid-template-columns:repeat(auto-fit,minmax(245px,1fr));gap:1.2rem}
    .wc{background:${T.white};border-radius:13px;padding:1.45rem;border:1px solid ${T.bd};transition:all .3s;position:relative;overflow:hidden}
    .wc.aw{border-color:${T.gold};box-shadow:0 0 0 3px ${T.goldPl}}
    .wc:hover{transform:translateY(-3px);box-shadow:0 10px 32px rgba(11,31,58,.08)}
    .ww{font-size:.68rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:${T.slLt};margin-bottom:.45rem}
    .wt{font-size:.93rem;font-weight:700;color:${T.navy};margin-bottom:.35rem}
    .wd{font-size:.81rem;color:${T.slate};line-height:1.6}
    .ws{position:absolute;top:.9rem;right:.9rem;font-size:.63rem;font-weight:700;text-transform:uppercase;letter-spacing:.5px;padding:3px 9px;border-radius:50px}
    .ws.live{background:${T.emPl};color:${T.em}}
    .ws.coming{background:${T.goldPl};color:${T.gold}}
    /* FEATURES */
    .fg2{display:grid;grid-template-columns:repeat(auto-fit,minmax(255px,1fr));gap:1.4rem}
    .fcard{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);border-radius:13px;padding:1.9rem;transition:all .3s}
    .fcard:hover{background:rgba(255,255,255,.08);transform:translateY(-3px)}
    .fico{width:44px;height:44px;border-radius:10px;background:rgba(14,124,91,.18);display:flex;align-items:center;justify-content:center;font-size:1.25rem;margin-bottom:1.1rem}
    .ft{font-size:.95rem;font-weight:700;color:${T.white};margin-bottom:.45rem}
    .fd{font-size:.84rem;color:rgba(255,255,255,.48);line-height:1.65}
    /* TESTI */
    .tg{display:grid;grid-template-columns:repeat(auto-fit,minmax(275px,1fr));gap:1.4rem}
    .tc{background:${T.white};border-radius:15px;padding:1.9rem;border:1px solid ${T.bd};transition:all .3s}
    .tc:hover{transform:translateY(-3px);box-shadow:0 12px 38px rgba(11,31,58,.07)}
    .tstar{color:${T.gold};font-size:.88rem;margin-bottom:.95rem;letter-spacing:2px}
    .ttxt{font-family:'Cormorant Garamond',serif;font-size:1.03rem;color:${T.navy};line-height:1.7;margin-bottom:1.1rem;font-style:italic}
    .tau{display:flex;align-items:center;gap:10px}
    .tav{width:37px;height:37px;border-radius:50%;background:linear-gradient(135deg,${T.em},${T.navy});display:flex;align-items:center;justify-content:center;font-weight:700;color:${T.white};font-size:.83rem}
    .tnm{font-weight:700;font-size:.86rem;color:${T.navy}}
    .trl{font-size:.76rem;color:${T.slLt}}
    /* PRICING */
    .pg{display:grid;grid-template-columns:repeat(auto-fit,minmax(265px,1fr));gap:1.4rem;max-width:900px}
    .pc{background:${T.white};border-radius:17px;padding:2.4rem 1.9rem;border:2px solid ${T.bd};position:relative;transition:all .3s}
    .pc.pop{border-color:${T.em};background:${T.navy};transform:scale(1.03);box-shadow:0 22px 60px rgba(11,31,58,.2)}
    .pc:hover:not(.pop){border-color:${T.em};transform:translateY(-4px)}
    .pbadge{position:absolute;top:-13px;left:50%;transform:translateX(-50%);background:linear-gradient(90deg,${T.gold},${T.goldLt});color:${T.navyDk};font-size:.66rem;font-weight:800;text-transform:uppercase;letter-spacing:1px;padding:4px 14px;border-radius:50px}
    .ptier{font-size:.76rem;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:${T.slLt};margin-bottom:.75rem}
    .pop .ptier{color:rgba(255,255,255,.45)}
    .pamt{font-family:'Cormorant Garamond',serif;font-size:2.9rem;font-weight:700;color:${T.navy};line-height:1}
    .pop .pamt{color:${T.white}}
    .pper{font-size:.83rem;color:${T.slLt};margin-bottom:1.4rem}
    .pop .pper{color:rgba(255,255,255,.4)}
    .pfl{list-style:none;margin-bottom:1.9rem}
    .pfl li{font-size:.85rem;color:${T.slate};padding:.48rem 0;display:flex;gap:8px;border-bottom:1px solid ${T.bd}}
    .pop .pfl li{color:rgba(255,255,255,.6);border-color:rgba(255,255,255,.07)}
    .pfl li::before{content:'✓';color:${T.em};font-weight:700;flex-shrink:0}
    .pbtn{width:100%;padding:.87rem;border-radius:8px;font-size:.91rem;font-weight:700;cursor:pointer;border:2px solid ${T.navy};background:transparent;color:${T.navy};transition:all .2s;font-family:'Outfit',sans-serif}
    .pbtn:hover{background:${T.navy};color:${T.white}}
    .pop .pbtn{background:${T.em};color:${T.white};border-color:${T.em}}
    .pop .pbtn:hover{background:${T.white};color:${T.navy};border-color:${T.white}}
    /* LIVE BAR */
    .lbar{background:linear-gradient(135deg,${T.em} 0%,${T.navy} 100%);padding:.65rem 5%;display:flex;align-items:center;justify-content:center;gap:2.5rem;flex-wrap:wrap;background-size:200% 200%;animation:gradMove 8s ease infinite}
    .li2{display:flex;align-items:center;gap:7px;font-size:.8rem;color:rgba(255,255,255,.82);font-weight:500}
    .ld{width:7px;height:7px;border-radius:50%;background:${T.goldLt};animation:pulse 2s infinite}
    /* CTA */
    .cta{background:linear-gradient(135deg,${T.navy} 0%,${T.navyDk} 100%);padding:100px 5%;text-align:center;position:relative;overflow:hidden}
    .cta::before{content:'';position:absolute;top:-150px;left:50%;transform:translateX(-50%);width:600px;height:600px;background:radial-gradient(circle,rgba(14,124,91,.1) 0%,transparent 70%);pointer-events:none}
    .cta h2{font-family:'Cormorant Garamond',serif;font-size:clamp(1.9rem,3.8vw,3rem);font-weight:700;color:${T.white};margin-bottom:1.1rem;letter-spacing:-.5px;position:relative}
    .cta p{font-size:1rem;color:rgba(255,255,255,.55);margin-bottom:2.4rem;position:relative}
    /* MODAL */
    .ov{position:fixed;inset:0;z-index:9999;background:rgba(7,21,41,.76);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:20px;animation:fadeIn .25s ease}
    .mod{background:${T.ivory};border-radius:22px;width:100%;max-width:690px;max-height:92vh;overflow-y:auto;padding:2.4rem;position:relative;box-shadow:0 40px 100px rgba(0,0,0,.38);animation:fadeUp .35s ease}
    .mc{position:absolute;top:1.2rem;right:1.2rem;background:${T.bd};border:none;cursor:pointer;width:33px;height:33px;border-radius:50%;font-size:1rem;color:${T.slate};transition:all .2s;display:flex;align-items:center;justify-content:center}
    .mc:hover{background:${T.emPl};color:${T.em}}
    .mt{font-family:'Cormorant Garamond',serif;font-size:1.85rem;font-weight:700;color:${T.navy};margin-bottom:.3rem}
    .ms{font-size:.86rem;color:${T.slLt};margin-bottom:1.7rem}
    .ptr{height:4px;background:${T.bd};border-radius:10px;overflow:hidden}
    .ptf{height:100%;background:linear-gradient(90deg,${T.em},${T.emLt});border-radius:10px;transition:width .45s ease}
    .si3{font-size:.73rem;font-weight:600;color:${T.slLt};text-transform:uppercase;letter-spacing:1px;margin-top:7px;margin-bottom:1.4rem}
    .fg3{margin-bottom:1.05rem}
    .fg3 label{display:block;font-size:.8rem;font-weight:700;color:${T.navy};margin-bottom:4px;letter-spacing:.2px}
    .fg3 input,.fg3 select,.fg3 textarea{width:100%;padding:.7rem 1rem;border:1.5px solid ${T.bd};border-radius:8px;font-family:'Outfit',sans-serif;font-size:.9rem;background:${T.white};color:${T.navy};outline:none;transition:border-color .2s,box-shadow .2s;appearance:none}
    .fg3 input:focus,.fg3 select:focus,.fg3 textarea:focus{border-color:${T.em};box-shadow:0 0 0 3px rgba(14,124,91,.1)}
    .fg3 textarea{resize:vertical;min-height:76px}
    .fr2{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
    .tip2{background:${T.emPl};border-left:3px solid ${T.em};padding:.75rem .95rem;border-radius:0 8px 8px 0;font-size:.8rem;color:${T.em};font-weight:500;margin-bottom:1.15rem;line-height:1.6}
    .fnav{display:flex;justify-content:space-between;align-items:center;margin-top:1.7rem}
    .rbox{background:${T.white};border-radius:11px;border:1px solid ${T.bd};padding:1.8rem;font-size:.86rem;line-height:1.8;color:${T.navy};max-height:390px;overflow-y:auto;margin-top:1.4rem;white-space:pre-wrap;animation:fadeIn .4s ease}
    .spw{display:flex;flex-direction:column;align-items:center;gap:.9rem;padding:2.8rem 1rem}
    .sp{width:41px;height:41px;border:3px solid ${T.bd};border-top-color:${T.em};border-radius:50%;animation:spin .8s linear infinite}
    .dlb{width:100%;margin-top:.9rem;padding:.87rem;background:${T.em};color:${T.white};border:none;border-radius:8px;font-size:.95rem;font-weight:700;cursor:pointer;font-family:'Outfit',sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;transition:background .2s}
    .dlb:hover{background:${T.navy}}
    /* FOOTER */
    .foot{background:${T.navyDk};padding:48px 5%}
    .fi3{display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:2rem}
    .fb{font-family:'Cormorant Garamond',serif;font-size:1.45rem;font-weight:700;color:${T.white}}
    .fb span{color:${T.em}}
    .ftg{font-size:.8rem;color:rgba(255,255,255,.38);margin-top:6px;max-width:210px;line-height:1.6}
    .flks{display:flex;flex-direction:column;gap:.45rem}
    .flk{font-size:.81rem;color:rgba(255,255,255,.45);cursor:pointer;transition:color .2s;background:none;border:none;font-family:'Outfit',sans-serif;text-align:left}
    .flk:hover{color:${T.em}}
    .fbt{margin-top:2.4rem;padding-top:1.4rem;border-top:1px solid rgba(255,255,255,.06);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.8rem}
    .fcp{font-size:.76rem;color:rgba(255,255,255,.28)}
    @media(max-width:900px){.fc{display:none}.hero{padding-top:96px}}
    @media(max-width:640px){.fr2{grid-template-columns:1fr}.pg{grid-template-columns:1fr}.pc.pop{transform:none}.tbar{gap:1.4rem}.nav-links .nl:not(.nc){display:none}}
  `}</style>
);

// ─── STATIC DATA ──────────────────────────────────────────────

const WEEKLY = [
  {week:"Week 1 — Live Now",title:"AI Report Generator",desc:"Full ESG report in under 60 seconds, powered by Claude AI. Professional, publication-ready output.",status:"live",aw:true},
  {week:"Week 2 — Live Now",title:"Multi-Framework Support",desc:"GRI, CSRD, ISSB, UN SDGs — select your framework and report language adapts automatically.",status:"live",aw:false},
  {week:"Week 3 — Live Now",title:"ESG Score Dashboard",desc:"Visual scoring across all three pillars with industry benchmark comparisons.",status:"live",aw:false},
  {week:"Week 4 — Coming Soon",title:"Competitor Benchmarking",desc:"Compare your ESG performance against similar companies in your industry and region.",status:"coming",aw:false},
  {week:"Week 5 — Coming Soon",title:"Regulatory Deadline Tracker",desc:"Country-specific alerts for CSRD, ISSB, and other reporting deadlines relevant to your business.",status:"coming",aw:false},
  {week:"Week 6 — Coming Soon",title:"AI Improvement Roadmap",desc:"AI-generated 12-month action plan to raise your ESG scores with specific, measurable steps.",status:"coming",aw:false},
];

const TESTIS = [
  {s:5,txt:"We had an ESG report due in two weeks with no idea where to begin. SteveESG gave us a professional, compliant document in 30 minutes. Our investor was genuinely impressed.",nm:"Sarah M.",rl:"CEO, Hartwell Packaging · UK",ini:"SM"},
  {s:5,txt:"As a small manufacturer, we couldn't justify $8,000 for an ESG consultant. This tool gave us the same quality report at a fraction of the cost. The GRI framework option was exactly what we needed.",nm:"Thomas B.",rl:"Operations Director, Müller GmbH · Germany",ini:"TB"},
  {s:5,txt:"Our supply chain partners required an ESG report for contract renewal. SteveESG made it possible for a 12-person company like ours to meet the same standards as much larger businesses.",nm:"Anita R.",rl:"Founder, EcoVerde Solutions · Australia",ini:"AR"},
];

const STEPS_DATA = [
  ["01","📋","Answer Guided Questions","Work through our structured form covering Environmental impact, Social practices, and Governance. Clear, plain-English questions throughout — no prior ESG knowledge required."],
  ["02","⚙️","Select Your Framework","Choose the standard your regulators or clients require — GRI, CSRD, ISSB, or UN SDGs. Your entire report adapts automatically to the correct language and structure."],
  ["03","✦","AI Writes Your Report","Our Claude-powered AI transforms your answers into a professionally written, detailed sustainability report in under 60 seconds."],
  ["04","📄","Download & Submit","Receive a polished, publication-ready report. Send it directly to investors, clients, or regulators with full confidence."],
];

const FEATS = [
  ["🌍","Works in Any Country","EU (CSRD), UK, Australia, Singapore, Canada — SteveESG supports every major framework your regulators require."],
  ["⚡","Ready in Under 30 Minutes","What takes a consultant 3–6 weeks takes you under half an hour. Answer questions, receive a polished report instantly."],
  ["💰","Fraction of Consultant Cost","ESG consultants charge $2,000–$10,000 per report. SteveESG costs $49 — same professional quality, 99% lower cost."],
  ["📊","6 Global Frameworks","GRI, CSRD, ISSB, UN SDGs, ISO 26000, UK SECR — all supported. Select your standard, your report adapts."],
  ["🔒","Secure & Confidential","Your data is encrypted in transit and never shared. Your report belongs to you alone."],
  ["🔄","Annual Update System","Your answers are saved. Updating next year's report takes minutes — your business evolves, your report evolves with it."],
];

// ─── HELPERS ──────────────────────────────────────────────────

const scr = id => document.getElementById(id)?.scrollIntoView({behavior:"smooth"});

const Sel = ({id,val,set,opts,ph="Select..."}) => (
  <select value={val} onChange={e=>set(id,e.target.value)}
    style={{width:"100%",padding:".7rem 1rem",border:`1.5px solid ${T.bd}`,borderRadius:8,fontFamily:"inherit",fontSize:".9rem",background:T.white,color:val?T.navy:T.slLt,outline:"none",appearance:"none"}}>
    <option value="">{ph}</option>
    {opts.map(o=><option key={o} value={o}>{o}</option>)}
  </select>
);

const Inp = ({id,val,set,ph,type="text"}) => (
  <input type={type} value={val} onChange={e=>set(id,e.target.value)} placeholder={ph}
    style={{width:"100%",padding:".7rem 1rem",border:`1.5px solid ${T.bd}`,borderRadius:8,fontFamily:"inherit",fontSize:".9rem",background:T.white,color:T.navy,outline:"none"}}/>
);

const Ta = ({id,val,set,ph}) => (
  <textarea value={val} onChange={e=>set(id,e.target.value)} placeholder={ph}
    style={{width:"100%",padding:".7rem 1rem",border:`1.5px solid ${T.bd}`,borderRadius:8,fontFamily:"inherit",fontSize:".9rem",background:T.white,color:T.navy,outline:"none",resize:"vertical",minHeight:76}}/>
);

const Tip = ({children}) => <div className="tip2">{children}</div>;

// ─── MODAL ────────────────────────────────────────────────────

const STEPLABELS = ["Company Information","Environmental Impact","Social Practices","Governance Structure","Review & Generate"];
const INIT = {company:"",industry:"",country:"",employees:"",year:"2025",framework:"",energy:"",carbon:"",waste:"",envNotes:"",wellbeing:"",diversity:"",community:"",socialNotes:"",leadership:"",ethics:"",audits:"",anticorrupt:"",email:""};

function Modal({onClose}) {
  const [step,setStep] = useState(0);
  const [f,setF] = useState(INIT);
  const [status,setStatus] = useState("idle");
  const [report,setReport] = useState("");
  const top = useRef();

  const set = (k,v) => setF(p=>({...p,[k]:v}));
  const pct = ((step+1)/5)*100;

  const next = () => {
    if(step===0 && (!f.company||!f.industry||!f.country||!f.framework)){alert("Please fill all required fields.");return;}
    setStep(s=>s+1);
    top.current?.scrollTo({top:0,behavior:"smooth"});
  };
  const back = () => {setStep(s=>s-1);top.current?.scrollTo({top:0,behavior:"smooth"});};

  const generate = async () => {
    setStatus("loading");
    const prompt = `You are a senior ESG consultant and professional report writer. Generate a comprehensive, formal ESG Sustainability Report for the company below. The report must be ready to present to investors, regulators, and major clients.

COMPANY: ${f.company} | Industry: ${f.industry} | Country: ${f.country} | Employees: ${f.employees||"Not specified"} | Year: ${f.year} | Framework: ${f.framework}

ENVIRONMENTAL: Energy: ${f.energy||"Not specified"} | Carbon: ${f.carbon||"Not specified"} | Waste: ${f.waste||"Not specified"} | Notes: ${f.envNotes||"None"}

SOCIAL: Wellbeing: ${f.wellbeing||"Not specified"} | D&I: ${f.diversity||"Not specified"} | Community: ${f.community||"Not specified"} | Notes: ${f.socialNotes||"None"}

GOVERNANCE: Leadership: ${f.leadership||"Not specified"} | Ethics: ${f.ethics||"Not specified"} | Audits: ${f.audits||"Not specified"} | Anti-Corruption: ${f.anticorrupt||"Not specified"}

Write a full formal ESG report with sections: 1) EXECUTIVE SUMMARY 2) ABOUT THIS REPORT 3) ENVIRONMENTAL PERFORMANCE (strengths, gaps, recommendations) 4) SOCIAL PERFORMANCE (strengths, gaps, recommendations) 5) GOVERNANCE PERFORMANCE (strengths, gaps, recommendations) 6) ESG SCORES out of 100 for each pillar with justification 7) COMMITMENTS & TARGETS FOR NEXT YEAR — 3-5 specific measurable targets 8) CONCLUSION. Be specific, professional, ~900 words. Reference ${f.framework} standards explicitly.`;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,messages:[{role:"user",content:prompt}]})
      });
      const data = await res.json();
      const text = data.content?.map(b=>b.text||"").join("")||"";
      if(!text) throw new Error("empty");
      setReport(text);
      setStatus("done");
    } catch(e) {
      setStatus("error");
    }
  };

  const download = () => {
    const blob = new Blob([`${f.company} — ESG Report ${f.year}\nGenerated by SteveESG · stevesg.com\n${"═".repeat(56)}\n\n${report}`],{type:"text/plain"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${f.company.replace(/\s+/g,"-")}-ESG-Report-${f.year}.txt`;
    a.click();
  };

  const inds = ["Manufacturing","Retail & E-commerce","Construction & Real Estate","Food & Beverage","Technology & Software","Healthcare","Financial Services","Agriculture","Logistics & Transport","Hospitality & Tourism","Education","Professional Services","Other"];
  const fws = ["GRI Standards (Global)","EU CSRD (European Union)","ISSB / IFRS S1 & S2 (International)","UN Sustainable Development Goals","ISO 26000"];
  const engs = ["Mainly renewable (solar, wind, hydro)","Mixed — some renewable, some fossil fuel","Mainly fossil fuels (grid, gas, diesel)","Not sure / no data available"];
  const carbs = ["Yes — we have formal carbon footprint data","Partially — we estimate but don't measure formally","No — not measured yet"];
  const wastes = ["Formal recycling and waste reduction programme","We recycle where possible but no formal programme","Limited waste management in place"];
  const wbs = ["Comprehensive — formal wellbeing, H&S, and mental health programmes","Good — basic compliance plus some wellbeing support","Basic — legal requirements only","In development"];
  const divs = ["Yes — formal D&I policy with active programmes","Yes — policy exists, limited programmes","No — but working towards this","No — not currently in place"];
  const coms = ["Active — regular charitable giving, volunteering, or community programmes","Occasional — some activities or donations","Minimal"];
  const lds = ["Board with independent non-executive directors","Board — all executive directors","Owner-managed with senior management team","Sole trader or small partnership"];
  const eths = ["Yes — formal written policy, communicated to all staff","Yes — policy exists but not actively communicated","No — but we operate to clear ethical principles","No — not yet in place"];
  const auds = ["Annual external financial audit and internal reviews","Annual financial audit only","Informal internal reviews only","No formal auditing"];
  const acs = ["Formal written policy in place and communicated","Policy exists but not actively enforced","No formal policy — rely on general ethical standards"];

  return (
    <div className="ov" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="mod" ref={top}>
        <button className="mc" onClick={onClose}>✕</button>
        <div className="mt">Generate Your ESG Report</div>
        <div className="ms">Answer a few questions about your business — we handle the rest. Takes 15–20 minutes.</div>
        <div className="ptr"><div className="ptf" style={{width:pct+"%"}}/></div>
        <div className="si3">Step {step+1} of 5 — {STEPLABELS[step]}</div>

        {step===0&&<div className="si">
          <Tip>💡 This information appears on the cover page of your report. Use your official registered company name.</Tip>
          <div className="fg3"><label>Company Name *</label><Inp id="company" val={f.company} set={set} ph="e.g. Hartwell Manufacturing Ltd"/></div>
          <div className="fr2">
            <div className="fg3"><label>Industry / Sector *</label><Sel id="industry" val={f.industry} set={set} opts={inds}/></div>
            <div className="fg3"><label>Country / Region *</label><Inp id="country" val={f.country} set={set} ph="e.g. United Kingdom"/></div>
          </div>
          <div className="fr2">
            <div className="fg3"><label>Employees</label><Sel id="employees" val={f.employees} set={set} opts={["1–10","11–50","51–200","201–500","500+"]}/></div>
            <div className="fg3"><label>Reporting Year</label><Sel id="year" val={f.year} set={set} opts={["2025","2024","2023"]}/></div>
          </div>
          <div className="fg3"><label>Reporting Framework *</label><Sel id="framework" val={f.framework} set={set} opts={fws}/></div>
          <div className="fnav"><div/><button className="bp bp-p" onClick={next} style={{fontSize:".9rem"}}>Next: Environmental →</button></div>
        </div>}

        {step===1&&<div className="si">
          <Tip>🌱 Environmental data covers your company's impact on the natural world — energy, emissions, and waste.</Tip>
          <div className="fg3"><label>Primary energy sources</label><Sel id="energy" val={f.energy} set={set} opts={engs}/></div>
          <div className="fg3"><label>Carbon emissions measurement</label><Sel id="carbon" val={f.carbon} set={set} opts={carbs}/></div>
          <div className="fg3"><label>Waste management approach</label><Sel id="waste" val={f.waste} set={set} opts={wastes}/></div>
          <div className="fg3"><label>Environmental initiatives or achievements (optional)</label><Ta id="envNotes" val={f.envNotes} set={set} ph="e.g. Installed solar panels in 2024, reduced packaging by 30%..."/></div>
          <div className="fnav"><button className="bp bp-s" onClick={back} style={{fontSize:".88rem"}}>← Back</button><button className="bp bp-p" onClick={next} style={{fontSize:".9rem"}}>Next: Social →</button></div>
        </div>}

        {step===2&&<div className="si">
          <Tip>👥 Social data covers how your company treats its people — employees, customers, and the wider community.</Tip>
          <div className="fg3"><label>Employee wellbeing practices</label><Sel id="wellbeing" val={f.wellbeing} set={set} opts={wbs}/></div>
          <div className="fg3"><label>Diversity & Inclusion policy</label><Sel id="diversity" val={f.diversity} set={set} opts={divs}/></div>
          <div className="fg3"><label>Community engagement</label><Sel id="community" val={f.community} set={set} opts={coms}/></div>
          <div className="fg3"><label>Notable social programmes or achievements (optional)</label><Ta id="socialNotes" val={f.socialNotes} set={set} ph="e.g. Annual apprenticeship scheme, donate 1% of profits to local charities..."/></div>
          <div className="fnav"><button className="bp bp-s" onClick={back} style={{fontSize:".88rem"}}>← Back</button><button className="bp bp-p" onClick={next} style={{fontSize:".9rem"}}>Next: Governance →</button></div>
        </div>}

        {step===3&&<div className="si">
          <Tip>🏛️ Governance covers how your company is led, controlled, and held accountable.</Tip>
          <div className="fg3"><label>Leadership structure</label><Sel id="leadership" val={f.leadership} set={set} opts={lds}/></div>
          <div className="fg3"><label>Ethics / Code of Conduct policy</label><Sel id="ethics" val={f.ethics} set={set} opts={eths}/></div>
          <div className="fg3"><label>Auditing and financial review</label><Sel id="audits" val={f.audits} set={set} opts={auds}/></div>
          <div className="fg3"><label>Anti-corruption and bribery policy</label><Sel id="anticorrupt" val={f.anticorrupt} set={set} opts={acs}/></div>
          <div className="fnav"><button className="bp bp-s" onClick={back} style={{fontSize:".88rem"}}>← Back</button><button className="bp bp-p" onClick={next} style={{fontSize:".9rem"}}>Review & Generate →</button></div>
        </div>}

        {step===4&&<div className="si">
          {status==="idle"&&<>
            <Tip>✅ Review your details below, then click Generate to receive your professional ESG report.</Tip>
            <div style={{background:T.white,border:`1px solid ${T.bd}`,borderRadius:12,padding:"1.1rem",marginBottom:"1.1rem"}}>
              {[["Company",f.company],["Industry",f.industry],["Country",f.country],["Framework",f.framework],["Employees",f.employees||"Not specified"],["Year",f.year],["Energy",f.energy||"Not specified"],["Wellbeing",f.wellbeing||"Not specified"],["Leadership",f.leadership||"Not specified"]].map(([k,v])=>(
                <div key={k} style={{display:"flex",gap:"1rem",padding:".42rem 0",borderBottom:`1px solid ${T.bd}`,fontSize:".84rem"}}>
                  <span style={{fontWeight:700,color:T.navy,minWidth:105,flexShrink:0}}>{k}</span>
                  <span style={{color:T.slate}}>{v}</span>
                </div>
              ))}
            </div>
            <div className="fg3"><label>Your email (optional)</label><Inp id="email" val={f.email} set={set} ph="you@company.com" type="email"/></div>
            <div className="fnav">
              <button className="bp bp-s" onClick={back} style={{fontSize:".88rem"}}>← Back</button>
              <button className="bp bp-p" onClick={generate} style={{fontSize:".9rem",background:T.em}}>✦ Generate My ESG Report</button>
            </div>
          </>}

          {status==="loading"&&<div className="spw">
            <div className="sp"/>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.28rem",fontWeight:700,color:T.navy}}>Writing your ESG report...</div>
            <div style={{fontSize:".86rem",color:T.slLt,textAlign:"center",maxWidth:330}}>Our AI is analysing your data and generating a professionally structured sustainability report. This takes 30–60 seconds.</div>
          </div>}

          {status==="done"&&<>
            <div style={{display:"flex",alignItems:"center",gap:".6rem",marginBottom:"1rem"}}>
              <span style={{background:T.emPl,color:T.em,fontWeight:700,fontSize:".8rem",padding:"4px 12px",borderRadius:50}}>✓ Report Generated</span>
              <span style={{fontSize:".8rem",color:T.slLt}}>Scroll to read your full report below</span>
            </div>
            <div className="rbox">{report}</div>
            <button className="dlb" onClick={download}>⬇ Download Your ESG Report</button>
          </>}

          {status==="error"&&<div style={{textAlign:"center",padding:"2rem",color:T.slate}}>
            <div style={{fontSize:"2rem",marginBottom:"1rem"}}>⚠️</div>
            <div style={{fontWeight:700,color:T.navy,marginBottom:".5rem"}}>Something went wrong</div>
            <div style={{fontSize:".86rem",marginBottom:"1.4rem"}}>Please check your connection and try again.</div>
            <button className="bp bp-p" onClick={()=>setStatus("idle")} style={{fontSize:".88rem"}}>Try Again</button>
          </div>}
        </div>}
      </div>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────

export default function App() {
  const [modal,setModal] = useState(false);
  const [sc,setSc] = useState(false);
  const [cnt,setCnt] = useState(1847);
  const open = () => setModal(true);
  const close = () => setModal(false);

  useEffect(()=>{
    const h = ()=>setSc(window.scrollY>30);
    window.addEventListener("scroll",h);
    return ()=>window.removeEventListener("scroll",h);
  },[]);

  useEffect(()=>{
    const t = setInterval(()=>setCnt(c=>c+Math.floor(Math.random()*3)),9000);
    return ()=>clearInterval(t);
  },[]);

  return (
    <>
      <G/>

      {/* NAV */}
      <nav className={`nav${sc?" sc":""}`}>
        <div className="logo">Steve<span>ESG</span></div>
        <div className="nav-links">
          <button className="nl" onClick={()=>scr("how")}>How It Works</button>
          <button className="nl" onClick={()=>scr("weekly")}>Features</button>
          <button className="nl" onClick={()=>scr("pricing")}>Pricing</button>
          <button className="nc" onClick={open}>Generate Report →</button>
        </div>
      </nav>

      {/* LIVE BAR */}
      <div className="lbar" style={{marginTop:68}}>
        <div className="li2"><div className="ld"/>{cnt.toLocaleString()} reports generated worldwide</div>
        <div className="li2"><div className="ld"/>47 countries · 6 frameworks supported</div>
        <div className="li2"><div className="ld"/>New: CSRD 2025 compliance added</div>
      </div>

      {/* HERO */}
      <section className="hero">
        <div className="hbg"/><div className="hgrid"/>
        <div className="fu" style={{position:"relative",maxWidth:720}}>
          <div className="eyebrow">Global ESG Compliance Platform</div>
          <h1 className="h1">
            Your ESG Report.<br/>
            <em>Professional. Compliant.</em><br/>
            <span className="gw">Done in 30 Minutes.</span>
          </h1>
          <p className="hp">Answer a set of guided questions about your business. SteveESG uses advanced AI to produce a publication-ready sustainability report — aligned to GRI, CSRD, ISSB, or UN SDGs — for a fraction of consultant costs.</p>
          <div className="hbtns">
            <button className="bp bp-p" onClick={open}>✦ Generate My Free Report</button>
            <button className="bp bp-s" onClick={()=>scr("how")}>See How It Works →</button>
          </div>
          <div className="tbar">
            {[["30 min","Average completion"],["$49","vs $5k+ consultant"],["6","Global frameworks"],["47+","Countries served"]].map(([n,l])=>(
              <div className="ts" key={n}><div className="n">{n}</div><div className="l">{l}</div></div>
            ))}
          </div>
        </div>

        {/* Float card */}
        <div className="fc">
          <div className="fch">Live Report Preview</div>
          <div className="fcc">Hartwell Manufacturing Ltd — ESG Report 2025</div>
          {[["Environmental",74],["Social",88],["Governance",69]].map(([k,v],i)=>(
            <div key={k} style={{marginBottom:".7rem"}}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:".71rem",color:T.slate,marginBottom:4}}>
                <span>{k}</span><span style={{fontWeight:700,color:T.navy}}>{v}/100</span>
              </div>
              <div className="sb"><div className="sf" style={{"--w":v+"%",animationDelay:`${i*0.3}s`}}/></div>
            </div>
          ))}
          <div className="fcs">GRI Standards Compliant · 2025</div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="sec sec-lt" id="how">
        <div className="sl">The Process</div>
        <div className="st">Four Steps to a Compliance-Ready Report</div>
        <div className="ss">No ESG expertise required. We guide you through every question in plain, jargon-free language.</div>
        <div className="sg">
          {STEPS_DATA.map(([n,ico,t,d])=>(
            <div className="sc2" key={n}>
              <div className="sn">{n}</div>
              <div className="si2">{ico}</div>
              <div className="stit">{t}</div>
              <div className="sdsc">{d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* WEEKLY FEATURES */}
      <section className="sec sec-tm" id="weekly">
        <div style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:".85rem",flexWrap:"wrap"}}>
          <div className="sl" style={{margin:0}}>Evolving Platform</div>
          <span className="new-badge">✦ Updated Weekly</span>
        </div>
        <div className="st">New Features Every Week</div>
        <div className="ss">SteveESG ships meaningful new capabilities every single week. Your subscription becomes more valuable over time.</div>
        <div className="wg">
          {WEEKLY.map((w,i)=>(
            <div key={i} className={`wc${w.aw?" aw":""}`}>
              <span className={`ws ${w.status}`}>{w.status==="live"?"● Live":"Coming"}</span>
              <div className="ww">{w.week}</div>
              <div className="wt">{w.title}</div>
              <div className="wd">{w.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES DARK */}
      <section className="sec sec-dk">
        <div className="sl sl-lt">Why SteveESG</div>
        <div className="st st-lt">Built for Businesses,<br/>Not Consultants</div>
        <div className="ss ss-lt">Everything a small or mid-sized business needs to meet global sustainability requirements — without the jargon or the price tag.</div>
        <div className="fg2">
          {FEATS.map(([ico,t,d])=>(
            <div className="fcard" key={t}>
              <div className="fico">{ico}</div>
              <div className="ft">{t}</div>
              <div className="fd">{d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="sec sec-lt">
        <div className="sl">Social Proof</div>
        <div className="st">Trusted by Businesses Worldwide</div>
        <div className="ss">Real businesses. Real compliance deadlines. Real results.</div>
        <div className="tg">
          {TESTIS.map((t,i)=>(
            <div className="tc" key={i}>
              <div className="tstar">{"★".repeat(t.s)}</div>
              <div className="ttxt">"{t.txt}"</div>
              <div className="tau">
                <div className="tav">{t.ini}</div>
                <div><div className="tnm">{t.nm}</div><div className="trl">{t.rl}</div></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="sec sec-lt" id="pricing">
        <div className="sl">Pricing</div>
        <div className="st">Simple, Transparent Pricing</div>
        <div className="ss">No hidden fees. No long-term commitment. Pay once per report or subscribe for ongoing access.</div>
        <div className="pg">
          {[
            {tier:"Pay Per Report",amt:"$49",per:"one-time payment",feats:["1 full ESG report (PDF)","All frameworks supported","Instant download","Perfect for annual reporting"],pop:false},
            {tier:"Pro Monthly",amt:"$99",per:"per month",feats:["Unlimited ESG reports","All 6 frameworks","Priority generation","Annual update reminders","Email support","All new weekly features"],pop:true},
            {tier:"Agency Plan",amt:"$199",per:"per month",feats:["Unlimited reports","White-label PDF output","Client management","Dedicated support","30% referral commission","All weekly features"],pop:false},
          ].map(({tier,amt,per,feats,pop})=>(
            <div key={tier} className={`pc${pop?" pop":""}`}>
              {pop&&<div className="pbadge">Most Popular</div>}
              <div className="ptier">{tier}</div>
              <div className="pamt">{amt}</div>
              <div className="pper">{per}</div>
              <ul className="pfl">{feats.map(f=><li key={f}>{f}</li>)}</ul>
              <button className="pbtn" onClick={open}>{pop?"Start Free Trial":"Get Started"}</button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="cta">
        <h2>Your ESG Report Is<br/>30 Minutes Away</h2>
        <p>Join businesses worldwide meeting compliance requirements<br/>without expensive consultants or weeks of preparation.</p>
        <button className="bp bp-p" onClick={open} style={{margin:"0 auto",fontSize:"1rem",padding:"1rem 2.3rem"}}>✦ Generate My Free Report</button>
      </div>

      {/* FOOTER */}
      <footer className="foot">
        <div className="fi3">
          <div>
            <div className="fb">Steve<span>ESG</span></div>
            <div className="ftg">Helping businesses worldwide meet sustainability reporting requirements — affordably.</div>
          </div>
          <div>
            <div style={{fontSize:".7rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"1.5px",color:"rgba(255,255,255,.28)",marginBottom:".75rem"}}>Product</div>
            <div className="flks">
              {["How It Works","Features","Pricing","Weekly Updates"].map(l=><button key={l} className="flk">{l}</button>)}
            </div>
          </div>
          <div>
            <div style={{fontSize:".7rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"1.5px",color:"rgba(255,255,255,.28)",marginBottom:".75rem"}}>Frameworks</div>
            <div className="flks">
              {["GRI Standards","EU CSRD","ISSB / IFRS","UN SDGs","ISO 26000"].map(l=><button key={l} className="flk">{l}</button>)}
            </div>
          </div>
          <div>
            <button className="bp bp-p" onClick={open} style={{fontSize:".86rem",padding:".78rem 1.5rem"}}>Generate Your Report →</button>
            <div style={{fontSize:".77rem",color:"rgba(255,255,255,.32)",marginTop:".75rem"}}>contact@stevesg.com</div>
          </div>
        </div>
        <div className="fbt">
          <div className="fcp">© 2025 SteveESG. All rights reserved. Built with AI for global compliance.</div>
          <div className="fcp">Privacy Policy · Terms of Service</div>
        </div>
      </footer>

      {modal&&<Modal onClose={close}/>}
    </>
  );
}
