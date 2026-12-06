/* Тренажёр НОК · Kval Exams. Вставка: <div id="kval-nok"></div> и этот скрипт. Файлы nok-topics.json и nok-demo.json лежат рядом со скриптом. */
(function(){
var BASE = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '');
function start(){
if (!document.getElementById('kval-nok')) return;
if (!document.getElementById('kval-nok-font')) { var l = document.createElement('link'); l.id = 'kval-nok-font'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600&display=swap'; document.head.appendChild(l); }
var st = document.createElement('style'); st.textContent = "#kval-nok{color-scheme:light;\n--bg:light-dark(#fff,#10181f);--ink:light-dark(#1b2631,#e6edf2);--mut:light-dark(#6b7784,#8e9ba8);--line:light-dark(#e6ebef,#24313c);\n--soft:light-dark(#f4f8f9,#16212b);--navy:light-dark(#19486e,#9cc3e4);--btn:light-dark(#19486e,#2c6496);--gold:#d8b43f;\n--ok:light-dark(#1d7a4c,#5cc896);--okbg:light-dark(#f0f8f3,#14281f);--bad:light-dark(#b3261e,#ff8f86);--badbg:light-dark(#fdf3f2,#2c1717)}\n#kval-nok{color-scheme:light}\n#kval-nok *{box-sizing:border-box;min-width:0}\n#kval-nok{margin:0;background:#EBFAFA;color:var(--ink);font:16px/1.6 Montserrat,\"Segoe UI\",Arial,sans-serif;overflow-x:clip}\n#kval-nok button,#kval-nok input{font:inherit;color:inherit}\n#kval-nok button{cursor:pointer}\n#kval-nok :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n#kval-nok header{border-bottom:1px solid var(--line)}\n#kval-nok .in{max-width:1100px;margin:0 auto;padding:0 20px}\n#kval-nok header .in{display:flex;align-items:center;gap:20px;min-height:64px;flex-wrap:wrap}\n#kval-nok .logo{font-weight:600;color:var(--navy);text-decoration:none;font-size:16px}\n#kval-nok main.in{padding:32px 20px 56px;box-sizing:content-box}\n#kval-nok h1{font-size:clamp(28px,5vw,40px);line-height:1.15;font-weight:600;margin:0 0 10px;color:var(--navy);text-wrap:balance}\n#kval-nok h2{font-size:14px;font-weight:600;color:var(--mut);margin:28px 0 10px}\n#kval-nok p{margin:0 0 12px}\n#kval-nok .mut{color:var(--mut)}\n#kval-nok .small{font-size:14px}\n#kval-nok .line{height:3px;background:var(--line);border-radius:2px;overflow:hidden}\n#kval-nok .line i{display:block;height:100%;background:var(--gold)}\n#kval-nok .stats{display:flex;gap:28px;flex-wrap:wrap;margin:26px 0 12px;font-size:14px;color:var(--mut)}\n#kval-nok .stats b{display:block;font-size:22px;font-weight:600;color:var(--ink)}\n#kval-nok .rows a,#kval-nok .rows button{display:flex;align-items:center;gap:16px;width:100%;text-align:left;border:0;border-bottom:1px solid var(--line);background:none;padding:18px 0;text-decoration:none;color:inherit}\n#kval-nok .rows>*:first-child{border-top:1px solid var(--line)}\n#kval-nok .rows b{display:block;font-weight:600;color:var(--navy)}\n#kval-nok .rows span.d{display:block;font-size:14px;color:var(--mut)}\n#kval-nok .rows .ar{margin-left:auto;color:var(--mut);flex:none;font-size:14px;white-space:nowrap}\n#kval-nok .rows a:hover b,#kval-nok .rows button:hover b{text-decoration:underline;text-underline-offset:3px}\n#kval-nok .btn{border:1px solid var(--btn);background:var(--btn);color:#fff;border-radius:15px;padding:11px 20px;min-height:44px;font-weight:500}\n#kval-nok .btn.o{background:none;color:var(--navy);border-color:var(--line)}\n#kval-nok .btn:disabled{opacity:.4;cursor:default}\n#kval-nok .row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}\n#kval-nok .bar{position:sticky;top:0;z-index:5;background:#EBFAFA;display:flex;gap:14px;align-items:center;flex-wrap:wrap;padding:12px 0;border-bottom:1px solid var(--line);margin-bottom:28px}\n#kval-nok .bar .r{margin-left:auto;display:flex;gap:8px}\n#kval-nok .timer{font-variant-numeric:tabular-nums;font-weight:600}\n#kval-nok .timer.low{color:var(--bad)}\n#kval-nok .meta{font-size:13px;color:var(--mut);margin-bottom:8px}\n#kval-nok .qt{font-size:17px;font-weight:500;white-space:pre-line;margin-bottom:20px}\n#kval-nok .qimg{display:block;max-width:100%;border:1px solid var(--line);border-radius:10px;padding:6px;background:#fff;margin:0 0 20px}\n#kval-nok .opts{display:grid;gap:8px}\n#kval-nok .opt{display:grid;grid-template-columns:22px minmax(0,1fr);gap:12px;text-align:left;border:1px solid var(--line);background:#fff;border-radius:12px;padding:12px 16px;min-height:48px}\n#kval-nok .opt i{font-style:normal;color:var(--mut);font-weight:500}\n#kval-nok .opt:hover{border-color:var(--navy)}\n#kval-nok .opt.sel{border-color:var(--navy);box-shadow:inset 3px 0 0 var(--navy)}\n#kval-nok .opt.sel i{color:var(--navy)}\n#kval-nok .opt.right{border-color:var(--ok);background:var(--okbg)}\n#kval-nok .opt.right i{color:var(--ok)}\n#kval-nok .opt.wrong{border-color:var(--bad);background:var(--badbg)}\n#kval-nok .opt.wrong i{color:var(--bad)}\n#kval-nok .opt[disabled]{cursor:default}\n#kval-nok .ex{margin-top:20px;padding-top:16px;border-top:1px solid var(--line);font-size:15px}\n#kval-nok .ex .tab{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px;white-space:pre;overflow-x:auto;display:block}\n#kval-nok .note{margin-top:14px;padding-left:14px;border-left:2px solid var(--gold);font-size:14px;color:var(--mut)}\n#kval-nok .verdict{font-weight:600;margin-bottom:6px}\n#kval-nok .ok{color:var(--ok)}\n#kval-nok .no{color:var(--bad)}\n#kval-nok .navg{display:grid;grid-template-columns:repeat(auto-fill,minmax(36px,1fr));gap:4px;margin-top:32px}\n#kval-nok .navg button{border:1px solid var(--line);background:none;border-radius:8px;height:36px;font-size:12px;color:var(--mut);font-variant-numeric:tabular-nums}\n#kval-nok .navg button.ans{color:var(--navy);border-color:var(--navy)}\n#kval-nok .navg button.cur{background:var(--navy);color:var(--bg);border-color:var(--navy)}\n#kval-nok .navg button.flag{box-shadow:inset 0 -3px 0 var(--gold)}\n#kval-nok .mods details{border-bottom:1px solid var(--line)}\n#kval-nok .mods details:first-child{border-top:1px solid var(--line)}\n#kval-nok .mods summary{list-style:none;display:flex;gap:12px;align-items:center;padding:16px 0;cursor:pointer}\n#kval-nok .mods summary::-webkit-details-marker{display:none}\n#kval-nok .mods summary b{font-weight:500;color:var(--navy)}\n#kval-nok .mods summary .c{margin-left:auto;font-size:13px;color:var(--mut);white-space:nowrap}\n#kval-nok .mods summary:after{content:\"+\";color:var(--mut);width:14px;text-align:center}\n#kval-nok .mods details[open] summary:after{content:\"−\"}\n#kval-nok .tp{display:flex;gap:12px;align-items:flex-start;padding:8px 0 8px 32px;font-size:15px;cursor:pointer}\n#kval-nok .tp .c{margin-left:auto;font-size:13px;color:var(--mut);white-space:nowrap}\n#kval-nok .mods details>div{padding-bottom:12px}\n#kval-nok input[type=checkbox]{width:20px;height:20px;margin:2px 0 0;flex:none;accent-color:#19486e}\n#kval-nok .big{font-size:clamp(40px,8vw,56px);font-weight:600;line-height:1;color:var(--navy)}\n#kval-nok .big.pass{color:var(--ok)}\n#kval-nok .big.fail{color:var(--bad)}\n#kval-nok input.ans,#kval-nok input.search{border:1px solid var(--line);border-radius:12px;padding:11px 14px;font-size:17px;background:#fff;min-height:46px}\n#kval-nok input.ans{width:220px}\n#kval-nok input.search{width:100%}\n#kval-nok input.ans:focus,#kval-nok input.search:focus{border-color:var(--navy);outline:none}\n#kval-nok .task{font-size:17px}\n#kval-nok .task table{border-collapse:collapse;margin:12px 0;font-size:15px}\n#kval-nok .task td,#kval-nok .task th{border-bottom:1px solid var(--line);padding:6px 12px 6px 0;text-align:right;font-weight:400}\n#kval-nok .task th{color:var(--mut)}\n#kval-nok .sol{margin-top:20px;padding-top:16px;border-top:1px solid var(--line);font-size:15px}\n#kval-nok .sol p{margin:0 0 8px}\n#kval-nok .sol code{font-family:inherit;white-space:nowrap}\n#kval-nok .list>div{border-top:1px solid var(--line);padding:28px 0}\n#kval-nok .chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}\n#kval-nok .chip{border:1px solid var(--line);background:none;border-radius:999px;padding:7px 14px;font-size:14px;min-height:38px;color:var(--mut)}\n#kval-nok .chip.on{border-color:var(--navy);color:var(--navy)}\n#kval-nok .res{display:flex;gap:40px;flex-wrap:wrap;margin:24px 0 28px}\n#kval-nok .res p{margin:6px 0 0;font-size:14px;color:var(--mut)}\n#kval-nok .br{display:grid;grid-template-columns:minmax(0,1fr) 70px;gap:4px 16px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line);font-size:15px}\n#kval-nok .br small{text-align:right;color:var(--mut)}\n#kval-nok .back{display:block;width:max-content;color:var(--mut);text-decoration:none;font-size:14px;padding:8px 0;margin-bottom:12px}\n#kval-nok .back:hover{color:var(--navy)}\n#kval-nok .tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}\n#kval-nok .tile{display:flex;flex-direction:column;gap:14px;border-radius:15px;padding:20px;text-decoration:none;color:#19486e;background:#fff;font-weight:700;font-size:20px;line-height:1.3;transition:transform .15s}\n#kval-nok .tile:hover{transform:translateY(-2px)}\n#kval-nok .tile small{font-weight:400;font-size:14px;margin-top:4px;color:#566573;display:block}\n#kval-nok .tile.wide{grid-column:1/-1}\n#kval-nok .tile.navy{background:#19486e;color:#fff}\n#kval-nok .tile.navy small{color:#c9d8e4}\n#kval-nok .tile .hd{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}\n#kval-nok .tile .num{font-size:44px;line-height:1;font-weight:600}\n#kval-nok .tile .rr{display:flex;gap:14px;align-items:center;margin-top:auto}\n#kval-nok .tile .num{min-width:84px;text-align:center}\n#kval-nok .rg{width:84px;height:84px;flex:none}\n#kval-nok .chs{display:flex;gap:18px;align-items:flex-start}\n#kval-nok .chs .grp{flex:1 1 0}\n#kval-nok .chs .grp>span{display:block;font-size:12px;font-weight:400;color:#c9d8e4;margin-top:6px}\n#kval-nok .chs .bars{display:flex;gap:4px;align-items:flex-end;height:70px}\n#kval-nok .chs .bars i{flex:1;background:rgba(255,255,255,.16);border-radius:4px;height:100%;position:relative;overflow:hidden}\n#kval-nok .chs .bars i b{position:absolute;left:0;right:0;bottom:0;background:#d8b43f;border-radius:4px}\n#kval-nok .sq{display:grid;grid-template-columns:repeat(13,minmax(0,1fr));gap:5px}\n#kval-nok .sq i{aspect-ratio:1;border-radius:4px;background:#d6e6ea}\n#kval-nok .sq i.t{background:#d8b43f}\n#kval-nok .sq i.k{background:#19486e}\n#kval-nok .leg{display:flex;gap:14px;flex-wrap:wrap;font-size:12px;font-weight:400;color:#566573}\n#kval-nok .leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:-1px}\n#kval-nok .sbox{display:flex;gap:8px;margin:0 0 20px}\n#kval-nok .sbox input{flex:1}\n#kval-nok .mh{font-size:20px;font-weight:700;color:var(--navy);margin:32px 0 10px}\n@media(max-width:700px){#kval-nok .tiles{grid-template-columns:repeat(2,minmax(0,1fr))}\n#kval-nok .tile.w2{grid-column:1/-1}}\n@media(max-width:480px){#kval-nok .tiles{grid-template-columns:minmax(0,1fr)}\n#kval-nok .chs{gap:10px}\n#kval-nok .sq{grid-template-columns:repeat(9,minmax(0,1fr))}}\n@media(prefers-reduced-motion:reduce){#kval-nok .tile{transition:none}\n#kval-nok .tile:hover{transform:none}}\n#kval-nok .cont{display:flex;align-items:center;gap:16px;background:#19486e;color:#fff;border-radius:15px;padding:18px 20px;text-decoration:none;margin-bottom:12px;border:0;width:100%;text-align:left}\n#kval-nok .cont small{display:block;color:#c9d8e4;font-size:14px;font-weight:400}\n#kval-nok .cont b{font-weight:700;font-size:20px}\n#kval-nok .cont .go{margin-left:auto;background:#d8b43f;color:#14212e;border-radius:12px;padding:10px 16px;font-weight:600;white-space:nowrap;flex:none}\n#kval-nok .prog{height:6px;border-radius:3px;background:#e3edf0;overflow:hidden;margin-top:12px}\n#kval-nok .prog i{display:block;height:100%;background:#d8b43f;transition:width .3s}\n#kval-nok .chap{border-bottom:1px solid var(--line);padding:16px 0}\n#kval-nok .mods>.chap:first-child{border-top:1px solid var(--line)}\n#kval-nok .chap .top{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 16px;align-items:center}\n#kval-nok .chap .nm{font-weight:500;color:var(--navy)}\n#kval-nok .chap .info{font-size:13px;color:var(--mut);display:flex;gap:12px;flex-wrap:wrap;margin-top:4px;align-items:center}\n#kval-nok .chap .info .pb{width:90px;height:5px;border-radius:3px;background:#e3edf0;overflow:hidden;display:inline-block}\n#kval-nok .chap .info .pb i{display:block;height:100%;background:#d8b43f}\n#kval-nok .ex-w{background:#EBFAFA;color:#19486e;border-radius:6px;padding:1px 8px;font-weight:500}\n#kval-nok .btn.sm{padding:8px 14px;min-height:38px;font-size:14px}\n#kval-nok .tog{background:none;border:0;color:var(--mut);font-size:13px;padding:6px 0;margin-top:6px}\n#kval-nok .tl{display:none;margin-top:6px}\n#kval-nok .chap.open .tl{display:block}\n#kval-nok .tl button{display:flex;width:100%;gap:12px;align-items:center;text-align:left;background:none;border:0;border-top:1px solid var(--line);padding:10px 0 10px 16px;font-size:15px}\n#kval-nok .tl button:hover span:first-child{color:var(--navy);text-decoration:underline;text-underline-offset:3px}\n#kval-nok .tl .c{margin-left:auto;font-size:13px;color:var(--mut);white-space:nowrap}\n#kval-nok .keys{font-size:12px;color:var(--mut);margin-top:14px}\n#kval-nok .sumrow{display:flex;gap:10px;flex-wrap:wrap;margin-top:8px}\n#kval-nok .kicker{display:inline-block;font-size:13px;font-weight:600;color:#19486e;background:#fff;border-radius:8px;padding:4px 10px;margin-bottom:10px}\n#kval-nok .qual{font-size:14px;color:var(--mut);margin:-2px 0 18px}\n#kval-nok .plan{display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:14px;color:var(--mut);margin:-2px 0 14px}\n#kval-nok .plan b{color:var(--navy)}\n#kval-nok .plan a{color:var(--navy)}\n#kval-nok .steps{display:flex;gap:6px;margin-top:2px}\n#kval-nok .steps i{flex:1;height:8px;border-radius:4px;background:#d6e6ea}\n#kval-nok .steps i.on{background:#19486e}\n#kval-nok .info h3{font-size:20px;font-weight:700;color:var(--navy);margin:32px 0 12px}\n#kval-nok .fmt{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n#kval-nok .fmt>div{background:#fff;border-radius:15px;padding:18px 20px}\n#kval-nok .fmt b{display:block;color:#19486e;font-size:20px;margin-bottom:8px}\n#kval-nok .fmt ul,#kval-nok .info ul{margin:0;padding-left:18px}\n#kval-nok .fmt li,#kval-nok .info li{margin:4px 0}\n#kval-nok .chk{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-bottom:1px solid var(--line);cursor:pointer}\n#kval-nok .chk:first-child{border-top:1px solid var(--line)}\n#kval-nok .chk span b{display:block;font-weight:600;color:var(--navy)}\n#kval-nok .chk span small{color:var(--mut);font-size:14px}\n#kval-nok .chk input:checked+span b{text-decoration:line-through;color:var(--mut)}\n#kval-nok .pl{background:#19486e;color:#fff;border-radius:15px;padding:20px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:16px;align-items:center}\n#kval-nok .pl label{font-size:14px;color:#c9d8e4}\n#kval-nok .pl input{display:block;margin-top:6px;border:0;border-radius:12px;padding:10px 12px;font-size:16px;min-height:44px;color:#14212e}\n#kval-nok .pl .k{text-align:right}\n#kval-nok .pl .k b{font-size:40px;line-height:1;display:block}\n#kval-nok .pl .k small{color:#c9d8e4;font-size:14px}\n#kval-nok .pl p{grid-column:1/-1;margin:0;font-size:15px;color:#e6eef4}\n#kval-nok .src a{color:var(--navy)}\n@media(max-width:560px){#kval-nok .fmt{grid-template-columns:minmax(0,1fr)}\n#kval-nok .pl{grid-template-columns:minmax(0,1fr)}\n#kval-nok .pl .k{text-align:left}}\n#kval-nok .hero{background:#19486e;color:#fff;border-radius:20px;padding:clamp(22px,3vw,36px);display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:28px;align-items:center}\n#kval-nok .hero .kk{color:#d8b43f;font-size:14px;font-weight:600;margin-bottom:8px}\n#kval-nok .hero h1{color:#fff;margin:0 0 6px}\n#kval-nok .hero .qq{color:#c9d8e4;font-size:14px;margin:0 0 22px}\n#kval-nok .hero .acts{display:flex;gap:10px;flex-wrap:wrap}\n#kval-nok .hb{border-radius:15px;padding:13px 20px;min-height:48px;font-weight:600;font-size:16px;border:1px solid transparent;text-decoration:none;display:inline-flex;align-items:center;gap:8px}\n#kval-nok .hb.g{background:#d8b43f;color:#14212e}\n#kval-nok .hb.w{background:transparent;color:#fff;border-color:rgba(255,255,255,.35)}\n#kval-nok .hb small{font-weight:400;opacity:.75}\n#kval-nok .hero .pln{margin-top:18px;font-size:14px;color:#c9d8e4}\n#kval-nok .hero .pln b{color:#fff}\n#kval-nok .hero .pln a{color:#d8b43f}\n#kval-nok .fc{background:rgba(255,255,255,.07);border-radius:16px;padding:18px 20px;text-align:center}\n#kval-nok .fc svg{width:100%;max-width:260px;height:auto;display:block;margin:0 auto}\n#kval-nok .fc .lb{font-size:14px;color:#c9d8e4;margin-top:4px}\n#kval-nok .cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:16px}\n#kval-nok .card{background:#fff;border-radius:18px;padding:22px}\n#kval-nok .card h3{font-size:20px;font-weight:700;color:#19486e;margin:0 0 4px;display:flex;justify-content:space-between;gap:12px;align-items:baseline}\n#kval-nok .card h3 a{font-size:14px;font-weight:500;color:#19486e;text-decoration:none;white-space:nowrap}\n#kval-nok .card .sub{font-size:14px;color:#566573;margin-bottom:16px}\n#kval-nok .chs.lt .grp>span{color:#566573}\n#kval-nok .chs.lt .bars i{background:#e3edf0}\n#kval-nok .chs.lt .bars i b{background:#19486e}\n#kval-nok .mini{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:18px}\n#kval-nok .mini a{background:#f4f9fa;border-radius:14px;padding:14px;text-decoration:none;color:#19486e;display:flex;flex-direction:column;gap:6px}\n#kval-nok .mini a b{font-size:15px}\n#kval-nok .mini a .v{font-size:26px;font-weight:600;line-height:1.1}\n#kval-nok .mini a small{font-size:13px;color:#566573}\n#kval-nok .spark{display:flex;gap:4px;align-items:flex-end;height:34px;position:relative}\n#kval-nok .spark i{flex:1;max-width:14px;border-radius:3px;background:#19486e}\n#kval-nok .spark i.ok{background:#1d7a4c}\n#kval-nok .spark:after{content:\"\";position:absolute;left:0;right:0;bottom:80%;border-top:1px dashed #d8b43f}\n#kval-nok .weak{display:grid;gap:0}\n#kval-nok .weak>div{display:grid;grid-template-columns:minmax(0,1fr) 110px auto;gap:16px;align-items:center;padding:12px 0;border-top:1px solid var(--line)}\n#kval-nok .weak .nm{font-size:15px;color:#1b2631}\n#kval-nok .weak .nm small{display:block;color:#566573;font-size:13px}\n#kval-nok .weak .pc{font-size:13px;color:#566573}\n#kval-nok .weak .pc div{height:6px;border-radius:3px;background:#e3edf0;overflow:hidden;margin-top:4px}\n#kval-nok .weak .pc div i{display:block;height:100%}\n#kval-nok .days{display:grid;grid-template-columns:repeat(14,minmax(0,1fr));gap:5px;margin:4px 0 8px}\n#kval-nok .days i{aspect-ratio:1;border-radius:5px;background:#e3edf0;max-height:34px}\n#kval-nok .days i.l1{background:#9cc3e4}\n#kval-nok .days i.l2{background:#3d75a6}\n#kval-nok .days i.l3{background:#19486e}\n#kval-nok .dl{display:flex;justify-content:space-between;font-size:12px;color:#566573}\n#kval-nok .empty{font-size:14px;color:#566573;background:#f4f9fa;border-radius:12px;padding:14px}\n#kval-nok .links{display:flex;gap:18px;flex-wrap:wrap;margin-top:16px;font-size:14px}\n#kval-nok .links a{color:#19486e}\n@media(max-width:820px){#kval-nok .hero,#kval-nok .cols{grid-template-columns:minmax(0,1fr)}}\n@media(max-width:520px){#kval-nok .weak>div{grid-template-columns:minmax(0,1fr) auto}\n#kval-nok .weak .pc{grid-column:1/-1;grid-row:2}\n#kval-nok .hb{width:100%;justify-content:center}}\n#kval-nok .loader{padding:60px 0;color:var(--mut)}\n@media(max-width:560px){#kval-nok main.in{padding-top:28px}\n#kval-nok input.ans{width:100%}\n#kval-nok .tp{padding-left:0}\n#kval-nok .qt{font-size:16px}}\n#kval-nok{background:#EBFAFA;padding:32px 20px 56px;text-align:left;font-family:Montserrat,\"Segoe UI\",Arial,sans-serif}\n#kval-nok h1,#kval-nok h2,#kval-nok p{letter-spacing:normal}"; document.head.appendChild(st);
document.getElementById('kval-nok').innerHTML = '<div class="loader">Загружаем тренажёр…</div>';
{
const ROOT = document.getElementById('kval-nok');
const $ = s => ROOT.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L = 'ABCDE';
const rnd = (a, b) => a + Math.random() * (b - a);
const ri = (a, b) => Math.floor(rnd(a, b + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const step = (a, b, s) => Math.round(rnd(a, b) / s) * s;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const nf = (x, d = 2) => { const s = (Math.round(x * 10 ** d) / 10 ** d).toFixed(d); const [i, f] = s.split('.'); return i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (f ? ',' + f : ''); };
const nf0 = x => nf(x, 0);
const trimz = s => s.replace(/,(\d*?)0+$/, (m, a) => a ? ',' + a : '');
const n = (x, d = 4) => trimz(nf(x, d));
const plural = (k, a, b, c) => { const m = k % 100, l = k % 10; return m > 10 && m < 20 ? c : l === 1 ? a : l >= 2 && l <= 4 ? b : c; };
const mmss = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };

const KEY = 'kval-nok-bd-v1';
let st = { done: {}, wrong: {}, hist: [], tdone: 0, tok: 0 };
try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s) st = Object.assign(st, s); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} schedulePush(); };

/* ---------- доступ по ключу и синхронизация прогресса (Yandex Cloud Function + YDB) ---------- */
const API = 'https://functions.yandexcloud.net/d4eapijusd13pd1u7fov';
const BUY = 'https://fsfrexams.ru/#rec488790972';
const DBASE = typeof BASE === 'undefined' ? '' : BASE;
const AKEY = 'kval-nok-access', DKEY = 'kval-nok-dev';
let acc = { key: '', exp: 0, dev: 0, max: 0, at: 0 }, FULL = false, accErr = '';
try { acc = Object.assign(acc, JSON.parse(localStorage.getItem(AKEY) || '{}')); } catch (e) {}
let DEV = ''; try { DEV = localStorage.getItem(DKEY) || ''; } catch (e) {}
if (!DEV) { DEV = Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, '0')).join(''); try { localStorage.setItem(DKEY, DEV); } catch (e) {} }
const saveAcc = () => { try { localStorage.setItem(AKEY, JSON.stringify(acc)); } catch (e) {} };
const ERR = { bad_key: 'Ключ не найден. Проверьте, что он введён без ошибок.', disabled: 'Ключ отключён. Напишите нам: fsfr-exams@yandex.ru.',
  expired: 'Срок действия ключа закончился. Напишите нам, чтобы продлить доступ: fsfr-exams@yandex.ru.',
  device_limit: 'Ключ уже активирован на максимальном числе устройств. Напишите нам, и мы сбросим список устройств: fsfr-exams@yandex.ru.',
  net: 'Не удалось связаться с сервером. Проверьте интернет и попробуйте ещё раз.' };
let pushT = null;
const FIELDS = ['done','wrong','hist','tstat','days','chk','examDate','last'];
const payload = () => { const o = {}; FIELDS.forEach(k => { if (st[k] !== undefined) o[k] = st[k]; }); return o; };
async function api(body, keepalive){
  let r; try { r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(body), keepalive: !!keepalive }); }
  catch (e) { const x = new Error('net'); x.code = 'net'; throw x; }
  let j = {}; try { j = await r.json(); } catch (e) {}
  if (!r.ok) { const e = new Error(j.error || ('HTTP ' + r.status)); e.code = j.error || 'net'; throw e; }
  return j;
}
function merge(a, b){
  a = a || {}; b = b || {}; const m = {};
  m.done = Object.assign({}, b.done || {}, a.done || {});
  const w = Object.assign({}, b.wrong || {}, a.wrong || {}); m.wrong = {};
  Object.keys(w).forEach(k => { if (m.done[k] !== 1) m.wrong[k] = 1; });
  const seen = new Set(); m.hist = [...(b.hist || []), ...(a.hist || [])].filter(h => { const k = h.k + h.s + h.n + h.d; if (seen.has(k)) return false; seen.add(k); return true; }).sort((x, y) => (x.d || 0) - (y.d || 0)).slice(-30);
  m.tstat = {}; [b.tstat || {}, a.tstat || {}].forEach(t => Object.keys(t).forEach(k => { const x = m.tstat[k] || [0, 0]; m.tstat[k] = [Math.max(x[0], t[k][0]), Math.max(x[1], t[k][1])]; }));
  m.days = {}; [b.days || {}, a.days || {}].forEach(t => Object.keys(t).forEach(k => { m.days[k] = Math.max(m.days[k] || 0, t[k]); }));
  m.chk = {}; [b.chk || {}, a.chk || {}].forEach(t => Object.keys(t).forEach(k => { m.chk[k] = m.chk[k] || t[k]; }));
  m.examDate = a.examDate || b.examDate; m.last = a.last || b.last;
  return m;
}
function schedulePush(){ if (!FULL) return; clearTimeout(pushT); pushT = setTimeout(push, 15000); }
async function push(keepalive){
  if (!FULL) return; clearTimeout(pushT); pushT = null;
  try { await api({ action: 'put', key: acc.key, dev: DEV, data: payload() }, keepalive); acc.at = Date.now(); saveAcc(); } catch (e) {}
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && pushT) push(true); });
async function authorize(key){
  const j = await api({ action: 'auth', key, dev: DEV });
  acc = { key, exp: j.expires, dev: j.devices, max: j.max_dev, at: Date.now() }; saveAcc();
  Object.assign(st, merge(st, j.data)); try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
}
async function loadFull(){
  const j = await api({ action: 'content', key: acc.key, dev: DEV });
  const bin = Uint8Array.from(atob(j.z), c => c.charCodeAt(0));
  const txt = await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  setQ(JSON.parse(txt)); FULL = true;
}
async function loadDemo(){ const r = await fetch(DBASE + 'nok-demo.json'); setQ(await r.json()); FULL = false; }
const lockIco = '<svg width="14" height="14" viewBox="0 0 24 24" style="vertical-align:-2px;margin-right:6px" fill="currentColor"><path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2zm-7-2a2 2 0 0 1 4 0v2h-4z"/></svg>';
const FREE_TASKS = ['eff', 'npv', 'vm'];
const locked = (mi, ci) => !FULL && !(mi === 0 && ci === 0);
const taskLocked = g => !FULL && !FREE_TASKS.includes(g.id);
function keyView(){
  const d = acc.exp ? new Date(acc.exp * 1000).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  app.innerHTML = `${back()}<h1>${FULL ? 'Доступ открыт' : 'Доступ к тренажёру'}</h1>
  ${FULL ? `<div class="card" style="margin-top:20px"><div class="small mut">Ключ доступа</div><div style="font-size:clamp(22px,5vw,32px);font-weight:600;color:#19486e;letter-spacing:.03em;margin:6px 0 10px">${esc(acc.key)}</div>
    <p class="small mut" style="margin:0 0 4px">Действует до ${esc(d)} · устройств: ${acc.dev} из ${acc.max}</p>
    <p class="small mut" id="st" style="margin:0 0 16px">${acc.at ? 'Прогресс сохранён на сервере: ' + new Date(acc.at).toLocaleString('ru-RU', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) : ''}</p>
    <div class="row"><button class="btn" id="sn">Сохранить прогресс сейчас</button></div>
    <p class="small mut" style="margin:16px 0 0">Чтобы заниматься на другом устройстве, откройте там тренажёр и введите этот же ключ — прогресс подтянется.</p></div>
    <p style="margin-top:20px"><button class="tog" id="off">Выйти на этом устройстве</button></p>`
  : `${S.lockMsg ? `<p class="mut">${esc(S.lockMsg)}</p>` : ''}
    <div class="card" style="margin-top:20px"><h3>Введите ключ доступа</h3><p class="small mut">Ключ выдаётся вместе с курсом подготовки к НОК. Он открывает все 18 глав, пробные экзамены и все типы расчётных задач, а прогресс сохраняется на сервере и доступен на любом устройстве.</p>
    <div class="row"><input class="ans" id="kk" placeholder="KVAL-XXXX-XXXX-XXXX" autocomplete="off" style="text-transform:uppercase;width:300px"><button class="btn" id="go">Активировать</button></div>
    <p class="small ${accErr ? 'no' : 'mut'}" id="st" style="margin:12px 0 0">${esc(accErr)}</p></div>
    <div class="card" style="margin-top:12px"><h3>Ещё нет ключа?</h3><p class="small mut">Сейчас открыта демо-версия: глава 1 «Рынок ценных бумаг» и три типа расчётных задач.</p><a class="btn o" href="${BUY}" style="text-decoration:none;display:inline-block">Курс подготовки к НОК</a></div>`}`;
  S.lockMsg = '';
  const msg = (t, bad) => { const e = $('#st'); if (e) { e.textContent = t; e.className = 'small ' + (bad ? 'no' : 'mut'); } };
  if (FULL) {
    $('#sn').onclick = async () => { msg('Сохраняем…'); await push(); keyView(); };
    $('#off').onclick = () => { if (!S.offc) { S.offc = 1; $('#off').textContent = 'Точно выйти? Нажмите ещё раз'; return; } S.offc = 0; push().finally(() => { acc = { key: '', exp: 0, dev: 0, max: 0, at: 0 }; saveAcc(); loadDemo().then(() => go('home')); }); };
  } else {
    const activate = async () => {
      let k = $('#kk').value.toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (k.startsWith('KVAL')) k = k.slice(4);
      if (k.length !== 12) { msg('Ключ выглядит так: KVAL-XXXX-XXXX-XXXX', true); return; }
      const key = 'KVAL-' + k.slice(0, 4) + '-' + k.slice(4, 8) + '-' + k.slice(8);
      $('#go').disabled = true; msg('Проверяем ключ…');
      try { await authorize(key); msg('Загружаем все вопросы…'); await loadFull(); accErr = ''; await push(); go('home'); }
      catch (e) { $('#go').disabled = false; msg(ERR[e.code] || ERR.net, true); }
    };
    $('#go').onclick = activate; $('#kk').onkeydown = e => { if (e.key === 'Enter') activate(); };
  }
}

/* Структура курса — topics.json (модули → главы → темы); у каждого вопроса q.m = [модуль, глава, тема] */
let Q = [], M = [], byId = {}, QK = {}, TOTAL = 0;
function setQ(list){ Q = list.filter(q => q.m); byId = {}; QK = {}; Q.forEach(q => { byId[qid(q)] = q; (QK[tkey(q)] = QK[tkey(q)] || []).push(q); }); }
const chTotal = (mi, ci) => M[mi].chapters[ci].topics.reduce((s, t) => s + (t.n || 0), 0);
const qid = q => q.s + ':' + q.c;
const tkey = q => q.m.join('.');
const chOf = q => M[q.m[0]].chapters[q.m[1]];
const topicTitle = q => chOf(q).topics[q.m[2]].t;
const chLabel = (mi, ci) => `Модуль ${mi+1}, глава ${ci+1}`;
const modTitle = q => chLabel(q.m[0], q.m[1]) + '. ' + chOf(q).t;
/* Распределение 80 вопросов экзамена по разделам — по спецификации оценочного средства квалификации */
const inCh = (q, mi, ci) => q.m[0]===mi && q.m[1]===ci;
const EXAM = [[3,q=>inCh(q,0,0)],[5,q=>inCh(q,0,1)],[4,q=>inCh(q,0,2)],[3,q=>inCh(q,0,3)],[2,q=>inCh(q,0,4)],[2,q=>inCh(q,0,5)],[3,q=>inCh(q,0,6)],
  [14,q=>inCh(q,0,7)||inCh(q,1,3)],[7,q=>inCh(q,1,0)],[2,q=>inCh(q,1,1)],[2,q=>inCh(q,1,2)],[4,q=>inCh(q,1,4)&&q.m[2]===0],[12,q=>inCh(q,1,4)&&q.m[2]>0],
  [5,q=>inCh(q,1,5)],[4,q=>inCh(q,1,6)],[4,q=>inCh(q,1,7)],[4,q=>inCh(q,1,8)||inCh(q,1,9)]];
let EXW = {};
function calcW(){ EXW = {}; const tp = M.flatMap((m,mi)=>m.chapters.flatMap((c,ci)=>c.topics.map((t,ti)=>({m:[mi,ci,ti],n:t.n||0})))); TOTAL = tp.reduce((s,t)=>s+t.n,0);
  EXAM.forEach(([k,f])=>{ const g=tp.filter(f), n=g.reduce((s,t)=>s+t.n,0); g.forEach(t=>{ const id=t.m[0]+'.'+t.m[1]; EXW[id]=(EXW[id]||0)+k*t.n/(n||1); }); }); }
const chapters = () => M.flatMap((m,mi)=>m.chapters.map((c,ci)=>({mi,ci,t:c.t,qs:Q.filter(q=>q.m[0]===mi&&q.m[1]===ci)})));
const ring = (v, th, label, sub) => { const R=34, C=2*Math.PI*R, a=(th*360-90)*Math.PI/180; return `<svg viewBox="0 0 84 84" class="rg"><circle cx="42" cy="42" r="${R}" fill="none" stroke="#d6e6ea" stroke-width="9"/>${v!=null?`<circle cx="42" cy="42" r="${R}" fill="none" stroke="${v>=th?'#1d7a4c':'#19486e'}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C*Math.max(v,.001)} ${C}" transform="rotate(-90 42 42)"/>`:''}<line x1="${42+28*Math.cos(a)}" y1="${42+28*Math.sin(a)}" x2="${42+41*Math.cos(a)}" y2="${42+41*Math.sin(a)}" stroke="#d8b43f" stroke-width="3" stroke-linecap="round"/><text x="42" y="${sub?42:48}" text-anchor="middle" font-size="18" font-weight="600" fill="#19486e" font-family="Montserrat,Arial">${label}</text>${sub?`<text x="42" y="56" text-anchor="middle" font-size="10" fill="#6b7784" font-family="Montserrat,Arial">${sub}</text>`:''}</svg>`; };
const unbreak = s => s.replace(/([^.:;!?\n])\n\n(?=[а-яёa-z(«"])/g, '$1 ');
function fmtText(s) {
  let t = unbreak(s).replace(/\n{2,}/g, '\n');
  t = t.replace(/([;.:])\s*((?:IV|V?I{1,3}|V)\.\s?)(?=[А-ЯЁA-Z«"])/g, '$1\n$2');
  return esc(t);
}
function fmtEx(s) {
  s = unbreak(s).replace(/^\s*[Øü]\s*/gm, '• ');
  return s.split('\n').map(l => /\S {3,}\S/.test(l) ? '<span class="tab">' + esc(l) + '</span>' : esc(l)).join('<br>').replace(/(<\/span>)<br>(<span class="tab">)/g, '$1$2');
}

/* ---------- практические задачи ---------- */
const Z = { 90: 1.28, 95: 1.65, 97.5: 1.96, 99: 2.33 };
const G = [
 {id:'eff', cat:'Финансовая математика', name:'Эффективная ставка', f(){
   const m = pick([2,4,12]), r = step(6,24,.5)/100, a = ((1+r/m)**m-1)*100;
   return {text:`Банк начисляет проценты ${m===12?'ежемесячно':m===4?'ежеквартально':'раз в полгода'} по номинальной ставке ${n(r*100)}% годовых. Найдите эффективную годовую ставку.`, ans:a, unit:'%', d:2, tol:.011,
   sol:`<p>Эффективная ставка учитывает капитализацию процентов: <code>r<sub>эф</sub> = (1 + r/m)<sup>m</sup> − 1</code>, где m — число начислений в год.</p><p><code>(1 + ${n(r)}/${m})<sup>${m}</sup> − 1 = ${n(a/100,6)}</code> → <b>${nf(a)}%</b></p>`};}},
 {id:'nom', cat:'Финансовая математика', name:'Номинальная ставка по эффективной', f(){
   const m = pick([2,4,12]), r0 = step(6,20,.5)/100, ef = Math.round(((1+r0/m)**m-1)*10000)/10000, a = m*((1+ef)**(1/m)-1)*100;
   return {text:`Эффективная годовая ставка равна ${n(ef*100)}%. Найдите эквивалентную номинальную годовую ставку при начислении процентов ${m===12?'ежемесячно':m===4?'ежеквартально':'раз в полгода'}.`, ans:a, unit:'%', d:2, tol:.011,
   sol:`<p>Из <code>(1 + r/m)<sup>m</sup> = 1 + r<sub>эф</sub></code> следует <code>r = m × ((1 + r<sub>эф</sub>)<sup>1/m</sup> − 1)</code>.</p><p><code>${m} × (${n(1+ef)}<sup>1/${m}</sup> − 1) = ${n(a/100,6)}</code> → <b>${nf(a)}%</b></p>`};}},
 {id:'pv', cat:'Финансовая математика', name:'Сумма вклада сегодня', f(){
   const FV = step(100000,900000,10000), r = step(8,20,1)/100, m = pick([1,4,12]), y = ri(1,3), k = (1+r/m)**(m*y), a = FV/k;
   return {text:`Инвестор хочет через ${y} ${plural(y,'год','года','лет')} получить ${nf0(FV)} ₽. Банк начисляет сложные проценты по ставке ${n(r*100)}% годовых ${m===1?'раз в год':m===4?'ежеквартально':'ежемесячно'}. Какую сумму нужно разместить сегодня? Ответ в рублях с точностью до копеек.`, ans:a, unit:'₽', d:2, tol:1,
   sol:`<p><code>PV = FV / (1 + r/m)<sup>m·n</sup></code></p><p><code>${nf0(FV)} / (1 + ${n(r)}/${m})<sup>${m*y}</sup> = ${nf0(FV)} / ${n(k,6)}</code> = <b>${nf(a)} ₽</b></p>`};}},
 {id:'simple', cat:'Финансовая математика', name:'Простые проценты за период', f(){
   const PV = step(100000,2000000,50000), r = step(6,22,.5)/100, dd = ri(30,300), a = PV*(1+r*dd/365);
   return {text:`Клиент разместил ${nf0(PV)} ₽ на ${dd} ${plural(dd,'день','дня','дней')} под ${n(r*100)}% годовых (простые проценты, база 365 дней). Какую сумму он получит в конце срока?`, ans:a, unit:'₽', d:2, tol:1,
   sol:`<p><code>FV = PV × (1 + r × t/365)</code></p><p><code>${nf0(PV)} × (1 + ${n(r)} × ${dd}/365) = </code><b>${nf(a)} ₽</b></p>`};}},
 {id:'annS', cat:'Доходность портфеля', name:'Годовая доходность (простой процент)', f(){
   const PV = step(10,50,1), FV = Math.round(PV*rnd(1.02,1.3)*10)/10, dd = step(60,300,10), a = (FV-PV)/PV*365/dd*100;
   return {text:`Менеджер управлял портфелем ${dd} дней. В начале периода в портфель инвестировали ${n(PV)} млн ₽, в конце его стоимость составила ${n(FV)} млн ₽. Определите доходность управления в расчёте на год на основе простого процента (год — 365 дней).`, ans:a, unit:'%', d:2, tol:.011,
   sol:`<p><code>r = (FV − PV) / PV × 365 / t</code></p><p><code>(${n(FV)} − ${n(PV)}) / ${n(PV)} × 365 / ${dd} = ${n(a/100,6)}</code> → <b>${nf(a)}%</b></p>`};}},
 {id:'annE', cat:'Доходность портфеля', name:'Годовая доходность (эффективный процент)', f(){
   const PV = step(10,50,1), FV = Math.round(PV*rnd(1.02,1.2)*10)/10, dd = step(60,300,10), a = ((FV/PV)**(365/dd)-1)*100;
   return {text:`Менеджер управлял портфелем ${dd} дней. В начале периода в портфель инвестировали ${n(PV)} млн ₽, в конце его стоимость составила ${n(FV)} млн ₽. Определите доходность управления в расчёте на год на основе эффективного (сложного) процента (год — 365 дней).`, ans:a, unit:'%', d:2, tol:.02,
   sol:`<p>Доходность за период: <code>${n(FV)} / ${n(PV)} − 1 = ${n(FV/PV-1,6)}</code>. Период повторяется за год 365/${dd} = ${n(365/dd,4)} раза.</p><p><code>r<sub>эф</sub> = (FV/PV)<sup>365/t</sup> − 1 = ${n(FV/PV,6)}<sup>${n(365/dd,4)}</sup> − 1</code> → <b>${nf(a)}%</b></p>`};}},
 {id:'twr', cat:'Доходность портфеля', name:'Доходность с вводом и выводом средств', f(){
   const V0 = step(10,30,1), g = () => rnd(-.05,.25), r1 = x => Math.round(x*10)/10;
   const E1 = r1(V0*(1+g())), c1 = pick([-3,-2,-1,1,2,3]), E2 = r1((E1+c1)*(1+g())), c2 = pick([-3,-2,-1,1,2,3]), E3 = r1((E2+c2)*(1+g()));
   const p = E1/V0*E2/(E1+c1)*E3/(E2+c2), a = (p**(1/3)-1)*100, s = x => x>0?`внесли ${n(x)} млн ₽`:`изъяли ${n(-x)} млн ₽`;
   return {text:`Менеджер управлял портфелем три года. В начале первого года в портфель инвестировали ${n(V0)} млн ₽, в конце года его стоимость составила ${n(E1)} млн ₽. В начале второго года ${s(c1)}; в конце года стоимость составила ${n(E2)} млн ₽. В начале третьего года ${s(c2)}; в конце года стоимость составила ${n(E3)} млн ₽. Определите среднегодовую доходность управления на основе сложного процента.`, ans:a, unit:'%', d:2, tol:.02,
   sol:`<p>Доходность считается по каждому году отдельно, чтобы ввод и вывод средств не искажали результат:</p><p><code>${n(E1)}/${n(V0)} × ${n(E2)}/(${n(E1)} ${c1>0?'+':'−'} ${Math.abs(c1)}) × ${n(E3)}/(${n(E2)} ${c2>0?'+':'−'} ${Math.abs(c2)}) = ${n(p,6)}</code></p><p>Среднегодовая: <code>${n(p,6)}<sup>1/3</sup> − 1</code> → <b>${nf(a)}%</b></p>`};}},
 {id:'sharpe', cat:'Доходность портфеля', name:'Коэффициент Шарпа', f(){
   const R = step(8,30,.5), rf = step(4,16,.5), sg = step(4,25,.5), a = (R-rf)/sg;
   return {text:`Среднегодовая доходность портфеля — ${n(R)}%, стандартное отклонение доходности — ${n(sg)}%, безрисковая ставка — ${n(rf)}% годовых. Рассчитайте коэффициент Шарпа.`, ans:a, unit:'', d:2, tol:.011,
   sol:`<p><code>Sharpe = (R<sub>p</sub> − r<sub>f</sub>) / σ<sub>p</sub> = (${n(R)} − ${n(rf)}) / ${n(sg)}</code> = <b>${nf(a)}</b></p>`};}},
 {id:'npv', cat:'Инвестиционные проекты', name:'Чистая приведённая стоимость (NPV)', f(){
   const cf = flows(), r = step(8,20,1)/100, a = cf.reduce((s,c,t)=>s+c/(1+r)**t,0);
   return {text:`Денежные потоки проекта по годам (млн ₽):${cfTable(cf)}Ставка дисконтирования — ${n(r*100)}% годовых. Рассчитайте NPV проекта (млн ₽).`, ans:a, unit:'млн ₽', d:2, tol:.05,
   sol:`<p><code>NPV = Σ CF<sub>t</sub> / (1 + r)<sup>t</sup></code></p><p><code>${cf.map((c,t)=>t?`${n(c)}/${n(1+r)}<sup>${t}</sup>`:n(c)).join(' + ').replace(/\+ -/g,'− ')}</code></p><p><code>= ${cf.map((c,t)=>nf(c/(1+r)**t)).join(' + ').replace(/\+ -/g,'− ')}</code> = <b>${nf(a)} млн ₽</b></p>`};}},
 {id:'irr', cat:'Инвестиционные проекты', name:'Внутренняя норма доходности (IRR)', f(){
   const cf = flows(), a = irr(cf)*100;
   return {text:`Денежные потоки проекта по годам (млн ₽):${cfTable(cf)}Рассчитайте внутреннюю норму доходности (IRR) проекта.`, ans:a, unit:'%', d:2, tol:.05,
   sol:`<p>IRR — ставка, при которой NPV = 0: <code>Σ CF<sub>t</sub> / (1 + IRR)<sup>t</sup> = 0</code>. На экзамене её находят подбором или функцией ВСД (IRR) в Excel.</p><p>Проверка: при ставке ${nf(a)}% NPV = ${nf(cf.reduce((s,c,t)=>s+c/(1+a/100)**t,0),4)}. Ответ: <b>${nf(a)}%</b></p>`};}},
 {id:'pb', cat:'Инвестиционные проекты', name:'Срок окупаемости', f(){
   const cf = flows(); let cum = cf[0], k = 0; while (cum + cf[k+1] < 0) { k++; cum += cf[k]; } const a = k + (-cum)/cf[k+1];
   let acc = cf[0]; const rows = cf.slice(1).map((c,i)=>{acc+=c;return `год ${i+1}: ${nf(acc)}`;}).join('; ');
   return {text:`Денежные потоки проекта по годам (млн ₽):${cfTable(cf)}Определите простой (недисконтированный) срок окупаемости проекта в годах.`, ans:a, unit:'лет', d:2, tol:.011,
   sol:`<p>Накопленный поток: ${rows}.</p><p>Окупаемость наступает в году ${k+1}: <code>${k} + ${nf(-cum)} / ${n(cf[k+1])}</code> = <b>${nf(a)} года</b></p>`};}},
 {id:'er', cat:'Риск и портфель', name:'Ожидаемая доходность по сценариям', f(){
   const P = pick([[.2,.5,.3],[.3,.4,.3],[.25,.5,.25],[.1,.6,.3],[.2,.3,.5]]), A = [0,0,0].map(()=>step(-10,40,5)), B = [0,0,0].map(()=>step(-10,40,5)), w = step(.2,.8,.1);
   const EA = P.reduce((s,p,i)=>s+p*A[i],0), EB = P.reduce((s,p,i)=>s+p*B[i],0), a = w*EA+(1-w)*EB;
   return {text:`Прогноз доходности акций A и B по сценариям:<table><tr><th>Сценарий</th><th>Вероятность</th><th>A</th><th>B</th></tr>${P.map((p,i)=>`<tr><td>${i+1}</td><td>${n(p)}</td><td>${A[i]}%</td><td>${B[i]}%</td></tr>`).join('')}</table>Доли акций в портфеле: A — ${n(w*100)}%, B — ${n((1-w)*100)}%. Определите ожидаемую доходность портфеля.`, ans:a, unit:'%', d:2, tol:.011,
   sol:`<p><code>E(A) = ${P.map((p,i)=>`${n(p)}×${A[i]}`).join(' + ')} = ${n(EA)}%</code></p><p><code>E(B) = ${P.map((p,i)=>`${n(p)}×${B[i]}`).join(' + ')} = ${n(EB)}%</code></p><p><code>E(P) = ${n(w)}×${n(EA)} + ${n(1-w)}×${n(EB)}</code> = <b>${nf(a)}%</b></p>`};}},
 {id:'sigma', cat:'Риск и портфель', name:'Риск портфеля из двух активов', f(){
   const w = step(.2,.8,.1), sa = step(10,35,1), sb = step(5,30,1), rho = step(-.5,.9,.1), v = w*w*sa*sa+(1-w)*(1-w)*sb*sb+2*w*(1-w)*rho*sa*sb, a = Math.sqrt(v);
   return {text:`Портфель состоит из двух активов: доля актива A — ${n(w*100)}%, актива B — ${n((1-w)*100)}%. Стандартное отклонение доходности A — ${sa}%, B — ${sb}%, коэффициент корреляции доходностей — ${n(rho)}. Найдите стандартное отклонение доходности портфеля.`, ans:a, unit:'%', d:2, tol:.011,
   sol:`<p><code>σ<sub>p</sub> = √(w<sub>A</sub>²σ<sub>A</sub>² + w<sub>B</sub>²σ<sub>B</sub>² + 2w<sub>A</sub>w<sub>B</sub>ρσ<sub>A</sub>σ<sub>B</sub>)</code></p><p><code>√(${n(w)}²×${sa}² + ${n(1-w)}²×${sb}² + 2×${n(w)}×${n(1-w)}×${n(rho)}×${sa}×${sb}) = √${n(v)}</code> = <b>${nf(a)}%</b></p>`};}},
 {id:'var', cat:'Риск и портфель', name:'Value at Risk', f(){
   const V = step(10,50,5), s = step(2,8,1), t = pick([1,3,6,12]), c = pick([90,95,97.5,99]), z = Z[c], a = V*s/100*Math.sqrt(t)*z;
   return {text:`Портфель из одного актива стоит ${V} млн ₽. Стандартное отклонение доходности актива за месяц — ${s}%. Определите ${t===1?'одно':t===3?'трёх':t===6?'шести':'двенадцати'}месячный VaR с доверительной вероятностью ${n(c)}% (млн ₽).`, ans:a, unit:'млн ₽', d:2, tol:.011,
   sol:`<p><code>VaR = V × σ × √T × z</code>. Квантиль нормального распределения для ${n(c)}% — ${n(z)} (как в экзаменационной базе).</p><p><code>${V} × ${n(s/100)} × √${t} × ${n(z)}</code> = <b>${nf(a)} млн ₽</b></p>`};}},
 {id:'capm', cat:'Риск и портфель', name:'Модель CAPM', f(){
   const rf = step(4,15,.5), b = step(.4,1.8,.1), rm = rf+step(3,12,.5), a = rf+b*(rm-rf);
   return {text:`Безрисковая ставка — ${n(rf)}%, ожидаемая доходность рыночного портфеля — ${n(rm)}%, бета акции — ${n(b)}. Определите требуемую доходность акции по модели CAPM.`, ans:a, unit:'%', d:2, tol:.011,
   sol:`<p><code>E(R) = r<sub>f</sub> + β × (R<sub>m</sub> − r<sub>f</sub>) = ${n(rf)} + ${n(b)} × (${n(rm)} − ${n(rf)})</code> = <b>${nf(a)}%</b></p>`};}},
 {id:'aci', cat:'Облигации', name:'Накопленный купонный доход', f(){
   const c = step(6,16,.5), C = Math.round(1000*c/100/2*100)/100, t = ri(5,175), a = C*t/182;
   return {text:`Облигация номиналом 1 000 ₽ с полугодовым купоном по ставке ${n(c)}% годовых (купонный период — 182 дня, размер купона ${nf(C)} ₽). С даты начала купонного периода прошло ${t} ${plural(t,'день','дня','дней')}. Рассчитайте НКД на одну облигацию.`, ans:a, unit:'₽', d:2, tol:.011,
   sol:`<p><code>НКД = C × t / T = ${nf(C)} × ${t} / 182</code> = <b>${nf(a)} ₽</b></p>`};}},
 {id:'deal', cat:'Облигации', name:'Сумма сделки с облигациями', f(){
   const q = step(10,500,10), p = step(92,106,.1), c = step(6,16,.5), C = Math.round(1000*c/100/2*100)/100, t = ri(5,175), aci = Math.round(C*t/182*100)/100, a = q*(p/100*1000+aci);
   return {text:`Клиент покупает ${q} облигаций номиналом 1 000 ₽ по чистой цене ${n(p)}% от номинала. Купон — ${nf(C)} ₽ раз в полгода (период 182 дня), с начала купонного периода прошло ${t} ${plural(t,'день','дня','дней')}. Какую сумму клиент заплатит продавцу (без комиссий)? НКД округлите до копеек.`, ans:a, unit:'₽', d:2, tol:.6,
   sol:`<p>НКД: <code>${nf(C)} × ${t} / 182 = ${nf(aci)} ₽</code>.</p><p>Полная (грязная) цена: <code>${n(p)}% × 1 000 + ${nf(aci)} = ${nf(p*10+aci)} ₽</code>.</p><p>Сумма: <code>${q} × ${nf(p*10+aci)}</code> = <b>${nf(a)} ₽</b></p>`};}},
 {id:'price', cat:'Облигации', name:'Цена облигации по доходности', f(){
   const c = step(5,15,.5)/100, y = step(6,18,.5)/100, N = ri(2,5), C = 1000*c; let pv = 0; for (let t=1;t<=N;t++) pv += C/(1+y)**t; pv += 1000/(1+y)**N;
   return {text:`Облигация номиналом 1 000 ₽ погашается через ${N} ${plural(N,'год','года','лет')}, купон ${n(c*100)}% выплачивается раз в год. Доходность к погашению — ${n(y*100)}% годовых. Определите справедливую цену облигации (₽).`, ans:pv, unit:'₽', d:2, tol:.06,
   sol:`<p>Цена — сумма дисконтированных купонов и номинала: <code>P = Σ C/(1+y)<sup>t</sup> + N/(1+y)<sup>n</sup></code>, купон C = ${nf(C)} ₽.</p><p><code>${Array.from({length:N},(_,i)=>`${n(C)}/${n(1+y)}<sup>${i+1}</sup>`).join(' + ')} + 1000/${n(1+y)}<sup>${N}</sup></code> = <b>${nf(pv)} ₽</b></p>`};}},
 {id:'cy', cat:'Облигации', name:'Текущая доходность', f(){
   const c = step(5,16,.5), p = step(85,110,.5), a = c/p*100;
   return {text:`Облигация с купоном ${n(c)}% годовых от номинала торгуется по цене ${n(p)}% от номинала. Определите текущую доходность облигации.`, ans:a, unit:'%', d:2, tol:.011,
   sol:`<p><code>Текущая доходность = годовой купон / цена = ${n(c)} / ${n(p)}</code> = <b>${nf(a)}%</b></p>`};}},
 {id:'vm', cat:'Срочный рынок', name:'Вариационная маржа', f(){
   const lot = pick([10,100,1000]), k = ri(1,50), p0 = step(100,400,.5), p1 = Math.round(p0*rnd(.95,1.05)*2)/2, side = pick([1,-1]), a = (p1-p0)*lot*k*side;
   return {text:`Клиент ${side>0?'купил':'продал'} ${k} ${plural(k,'фьючерс','фьючерса','фьючерсов')} на акции (в контракте ${lot} акций) по цене ${nf(p0)} ₽ за акцию. Расчётная цена по итогам дня — ${nf(p1)} ₽. Какую вариационную маржу получит (со знаком «+») или заплатит (со знаком «−») клиент по итогам дня?`, ans:a, unit:'₽', d:2, tol:.5,
   sol:`<p><code>ВМ = (P<sub>расч</sub> − P<sub>сделки</sub>) × лот × число контрактов × (${side>0?'+1 для покупателя':'−1 для продавца'})</code></p><p><code>(${nf(p1)} − ${nf(p0)}) × ${lot} × ${k} × (${side})</code> = <b>${nf(a)} ₽</b></p>`};}},
 {id:'opt', cat:'Срочный рынок', name:'Результат по опциону', f(){
   const type = pick(['колл','пут']), side = pick([1,-1]), K = step(80,200,5), pr = step(2,15,.5), S = K+step(-30,30,1), q = pick([10,100,1000]);
   const pay = type==='колл'?Math.max(S-K,0):Math.max(K-S,0), a = side*(pay-pr)*q;
   return {text:`Инвестор ${side>0?'купил':'продал'} опцион ${type} на ${q} акций со страйком ${K} ₽ и премией ${n(pr)} ₽ за акцию. К дате исполнения цена акции составила ${S} ₽. Определите финансовый результат инвестора с учётом премии (прибыль со знаком «+», убыток — «−»).`, ans:a, unit:'₽', d:2, tol:.5,
   sol:`<p>Выплата по опциону ${type}: <code>${type==='колл'?`max(S − K; 0) = max(${S} − ${K}; 0)`:`max(K − S; 0) = max(${K} − ${S}; 0)`} = ${pay}</code> ₽ на акцию${pay?'':' — опцион не исполняется'}.</p><p>${side>0?'Покупатель: выплата минус уплаченная премия':'Продавец: полученная премия минус выплата'}: <code>${side>0?`(${pay} − ${n(pr)})`:`(${n(pr)} − ${pay})`} × ${q}</code> = <b>${nf(a)} ₽</b></p>`};}},
 {id:'lev', cat:'Брокерское обслуживание и налоги', name:'Доля собственных средств при маржинальной покупке', f(){
   const E = step(100000,1000000,50000), Lk = step(.5,1.5,.25), Lo = E*Lk, P = step(100,500,5), Sh = Math.floor((E+Lo)/P), P2 = Math.round(P*rnd(.75,.95)), V2 = Sh*P2, a = (V2-Lo)/V2*100;
   return {text:`У клиента на счёте ${nf0(E)} ₽. Он покупает акции по ${P} ₽, используя заём брокера ${nf0(Lo)} ₽, — всего ${nf0(Sh)} акций на все средства (остаток денег не учитывайте). Цена акций упала до ${P2} ₽. Какую долю (%) составляют собственные средства клиента в стоимости его портфеля?`, ans:a, unit:'%', d:2, tol:.011,
   sol:`<p>Стоимость портфеля: <code>${nf0(Sh)} × ${P2} = ${nf0(V2)} ₽</code>. Собственные средства — стоимость портфеля минус долг брокеру: <code>${nf0(V2)} − ${nf0(Lo)} = ${nf0(V2-Lo)} ₽</code>.</p><p><code>${nf0(V2-Lo)} / ${nf0(V2)}</code> = <b>${nf(a)}%</b></p>`};}},
 {id:'mcall', cat:'Брокерское обслуживание и налоги', name:'Цена, при которой брокер закроет позицию', f(){
   const E = step(100000,1000000,50000), Lo = E*step(.5,1.5,.25), P = step(100,500,5), Sh = Math.floor((E+Lo)/P), x = pick([.2,.25,.3,.35]), a = Lo/(Sh*(1-x));
   return {text:`Клиент купил ${nf0(Sh)} акций по ${P} ₽ на собственные ${nf0(E)} ₽ и заём брокера ${nf0(Lo)} ₽. По договору брокер закрывает позицию, когда доля собственных средств в стоимости портфеля падает до ${n(x*100)}%. При какой цене акции это произойдёт?`, ans:a, unit:'₽', d:2, tol:.011,
   sol:`<p>Условие: <code>(N × P − Заём) / (N × P) = ${n(x)}</code>, откуда <code>P = Заём / (N × (1 − ${n(x)}))</code>.</p><p><code>${nf0(Lo)} / (${nf0(Sh)} × ${n(1-x)})</code> = <b>${nf(a)} ₽</b></p>`};}},
 {id:'ndfl', cat:'Брокерское обслуживание и налоги', name:'НДФЛ по сделкам с акциями', f(){
   const q = step(100,3000,100), p1 = step(50,500,1), p2 = Math.round(p1*rnd(1.05,1.6)), c = pick([.03,.05,.1]), b = q*p1, s = q*p2, cb = Math.round(b*c)/100, cs = Math.round(s*c)/100, fr = s-b-cb-cs, a = Math.round(fr*.13);
   return {text:`Клиент — налоговый резидент РФ — купил на бирже ${nf0(q)} акций по ${p1} ₽ и в том же году продал их по ${p2} ₽. Комиссия брокера — ${n(c)}% от суммы каждой сделки. Других операций и доходов от ценных бумаг в году не было. Какую сумму НДФЛ удержит брокер? Ответ в целых рублях.`, ans:a, unit:'₽', d:0, tol:1,
   sol:`<p>Доход: <code>${nf0(q)} × ${p2} = ${nf0(s)} ₽</code>. Расходы: покупка <code>${nf0(b)} ₽</code> и комиссии <code>${nf(cb)} + ${nf(cs)} ₽</code>.</p><p>Финансовый результат: <code>${nf0(s)} − ${nf0(b)} − ${nf(cb)} − ${nf(cs)} = ${nf(fr)} ₽</code> — меньше 2,4 млн ₽, ставка 13%.</p><p><code>${nf(fr)} × 13%</code> = <b>${nf0(a)} ₽</b> (НДФЛ округляется до полных рублей)</p>`};}},
 {id:'pif', cat:'Фундаментальный анализ и фонды', name:'Цена погашения пая', f(){
   const A = step(20,200,5), Lb = step(1,A/5,.5), U = step(10000,200000,5000), sk = pick([0,1,1.5,2,3]), v = (A-Lb)*1e6/U, a = v*(1-sk/100);
   return {text:`Стоимость активов открытого ПИФа — ${A} млн ₽, обязательства — ${n(Lb)} млн ₽, в обращении ${nf0(U)} паёв. Скидка при погашении — ${n(sk)}% расчётной стоимости пая. Рассчитайте цену погашения пая.`, ans:a, unit:'₽', d:2, tol:.011,
   sol:`<p>Расчётная стоимость пая: <code>(${A} − ${n(Lb)}) млн / ${nf0(U)} = ${nf(v)} ₽</code>.</p><p>Цена погашения: <code>${nf(v)} × (1 − ${n(sk/100)})</code> = <b>${nf(a)} ₽</b></p>`};}},
 {id:'pe', cat:'Фундаментальный анализ и фонды', name:'Прибыль на акцию и P/E', f(){
   const NP = step(50,900,10), PD = step(0,NP/4,5), S = step(1,20,1), P = step(20,400,1), eps = (NP-PD)/S, a = P/eps;
   return {text:`Чистая прибыль компании — ${NP} млн ₽, из неё на дивиденды по привилегированным акциям направлено ${PD} млн ₽. В обращении ${S} млн обыкновенных акций, рыночная цена обыкновенной акции — ${P} ₽. Рассчитайте коэффициент P/E.`, ans:a, unit:'', d:2, tol:.011,
   sol:`<p>EPS: <code>(${NP} − ${PD}) / ${S} = ${nf(eps,4)} ₽</code> на акцию.</p><p><code>P/E = ${P} / ${nf(eps,4)}</code> = <b>${nf(a)}</b></p>`};}}
];
function flows() {
  for (;;) { const c0 = -step(100,500,10), k = ri(3,4), cf = [c0]; for (let i=0;i<k;i++) cf.push(step(-c0*.15,-c0*.6,5)); if (cf.slice(1).reduce((a,b)=>a+b,0) > -c0*1.15) return cf; }
}
const cfTable = cf => `<table><tr><th>Год</th>${cf.map((_,i)=>`<th>${i}</th>`).join('')}</tr><tr><th>CF</th>${cf.map(c=>`<td>${nf0(c)}</td>`).join('')}</tr></table>`;
function irr(cf) { let lo = -.99, hi = 5; const f = r => cf.reduce((s,c,t)=>s+c/(1+r)**t,0); for (let i=0;i<200;i++){ const m=(lo+hi)/2; if (f(m)>0) lo=m; else hi=m; } return (lo+hi)/2; }
const CATS = [...new Set(G.map(g=>g.cat))];
const parseNum = s => { s = String(s).replace(/[\s %₽]/g,'').replace(',', '.').replace(/[−–]/g,'-'); return s === '' || isNaN(+s) ? null : +s; };
const okNum = (v, t) => v !== null && Math.abs(v - t.ans) <= Math.max(t.tol, Math.abs(t.ans) * 1e-4);



let S = {}, timerId = null;
ROOT.innerHTML = '<div class="nk-app"></div>'; const app = ROOT.firstChild;
function setNav(){}
const back = (to='home') => `<a class="back" href="#${to}">← Назад</a>`;
let VIEW = 'home';
const toTop = () => { const r = ROOT.getBoundingClientRect(); if (r.top < 0) window.scrollBy(0, r.top - 80); };
function go(v){ VIEW = v; route(); }
ROOT.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && ROOT.contains(a)) { e.preventDefault(); go(a.getAttribute('href').slice(1)); } });
document.addEventListener('keydown', e => { if (S.key) S.key(e); });
function route(){
  clearInterval(timerId); S.key = null;
  let v = VIEW;
  if (!FULL && (v==='exam'||v==='tasks-exam')) { S.lockMsg = v==='exam' ? 'Пробный экзамен доступен по ключу доступа.' : 'Пробная практика доступна по ключу доступа.'; v = 'key'; }
  const views = {home, info, key: keyView, exam:examStart, topics, errors, search, tasks, 'tasks-exam':taskExamStart};
  app.style.maxWidth = v==='home' ? '1100px' : '760px'; app.style.marginLeft = app.style.marginRight = 'auto'; (views[v]||home)(); toTop();
}

/* Прогноз балла: точность по каждому разделу экзамена × число вопросов раздела в билете */
function forecast(){
  if (!FULL) return null; const ans = Q.filter(q=>qid(q) in st.done); if (ans.length < 30) return null;
  const all = ans.filter(q=>st.done[qid(q)]===1).length / ans.length;
  let sum = 0, cov = 0;
  EXAM.forEach(([k,f])=>{ const a = ans.filter(f); const r = a.filter(q=>st.done[qid(q)]===1).length;
    const acc = (r + 2*all*0.9) / (a.length + 2); sum += k*acc; if (a.length >= 5) cov += k; });
  return { score: Math.round(sum), cov: Math.round(cov/80*100), n: ans.length };
}
function gauge(v){
  const R=100, cx=120, cy=118, A=t=>Math.PI*(1-t), P=t=>[cx+R*Math.cos(A(t)), cy-R*Math.sin(A(t))];
  const arc=(t0,t1,c,w)=>{ const [x0,y0]=P(t0),[x1,y1]=P(t1); return `<path d="M${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
  const th=.8, [tx0,ty0]=[cx+(R-16)*Math.cos(A(th)),cy-(R-16)*Math.sin(A(th))], [tx1,ty1]=[cx+(R+16)*Math.cos(A(th)),cy-(R+16)*Math.sin(A(th))];
  return `<svg viewBox="0 0 240 140">${arc(0,1,'rgba(255,255,255,.15)',16)}${v!=null?arc(0,Math.max(v/80,.01),v>=64?'#4fc38a':'#d8b43f',16):''}
  <line x1="${tx0}" y1="${ty0}" x2="${tx1}" y2="${ty1}" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  <text x="${tx1+4}" y="${ty1-4}" fill="#c9d8e4" font-size="11" font-family="Montserrat,Arial">64</text>
  <text x="120" y="104" text-anchor="middle" fill="#fff" font-size="44" font-weight="600" font-family="Montserrat,Arial">${v!=null?v:'—'}</text>
  <text x="120" y="128" text-anchor="middle" fill="#c9d8e4" font-size="13" font-family="Montserrat,Arial">${v!=null?'из 80':'нет данных'}</text></svg>`;
}
function home(){
  const done = Q.filter(q=>qid(q) in st.done).length, wrong = Object.keys(st.wrong).filter(k=>byId[k]).length;
  const exs = st.hist.filter(h=>h.k==='t').slice(-8), txs = st.hist.filter(h=>h.k==='p').slice(-8), ex = exs[exs.length-1], tx = txs[txs.length-1];
  const ch = chapters(), ts = st.tstat||{}, nxt = nextChapter(), nc = nxt && M[nxt[0]].chapters[nxt[1]], pln = planInfo(), fc = forecast();
  const grp = mi => `<div class="grp" style="flex-grow:${M[mi].chapters.length}"><div class="bars">${ch.filter(c=>c.mi===mi).map(c=>{ const d=c.qs.filter(q=>qid(q) in st.done).length; return `<i title="${esc(chLabel(c.mi,c.ci)+'. '+c.t)}: ${d} из ${c.qs.length}"><b style="height:${c.qs.length&&d?Math.max(d/c.qs.length*100,6):0}%"></b></i>`; }).join('')}</div><span>Модуль ${mi+1}</span></div>`;
  const weak = ch.map(c=>{ const a=c.qs.filter(q=>qid(q) in st.done), r=a.filter(q=>st.done[qid(q)]===1).length; return {c, n:a.length, acc:a.length?r/a.length:0}; }).filter(x=>x.n>=5).sort((a,b)=>a.acc-b.acc).slice(0,3);
  const tried = Object.keys(ts).filter(k=>G.some(g=>g.id===k)).length;
  const dayKeys = [...Array(14)].map((_,i)=>{ const d=new Date(); d.setDate(d.getDate()-13+i); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); });
  const dd = st.days||{}; let streak=0; for (let i=13;i>=0;i--){ if (dd[dayKeys[i]]) streak++; else if (i<13) break; }
  const spark = (h, th, n) => `<div class="spark">${h.map(x=>`<i class="${x.s>=th?'ok':''}" style="height:${Math.max(x.s/n*100,6)}%"></i>`).join('')}</div>`;
  app.innerHTML = `<section class="hero">
    <div><div class="kk">Брокерская и дилерская деятельность</div><h1>Тренажёр НОК</h1>
      <p class="qq">Квалификация «Специалист по брокерско-дилерской деятельности», 6 уровень (08.00400.04)</p>
      <div class="acts">${nc?`<button class="hb g" id="cont">${st.last?'Продолжить':'Начать'} · гл. ${nxt[1]+1} <small>модуль ${nxt[0]+1}</small></button>`:''}${FULL?'<a class="hb w" href="#exam">Пробный экзамен</a>':'<a class="hb w" href="#key">Ввести ключ доступа</a>'}</div>
      ${FULL?'':`<div class="pln" style="color:#d8b43f">Демо-версия: открыта глава 1 и 3 типа задач. Полный доступ — по ключу, который выдаётся с курсом.</div>`}
      <div class="pln">${pln?`До экзамена <b>${pln.days} ${plural(pln.days,'день','дня','дней')}</b> · норма <b>${pln.perDay}</b> ${plural(pln.perDay,'вопрос','вопроса','вопросов')} в день · <a href="#info">план</a>`:`<a href="#info">Укажите дату экзамена</a> — рассчитаем дневную норму`}</div></div>
    <div class="fc">${gauge(fc?fc.score:null)}<div class="lb">${fc?`Прогноз балла на экзамене сегодня · порог 64`:FULL?`Прогноз появится после 30 решённых вопросов`:`Прогноз балла доступен в полной версии`}</div></div>
  </section>
  <div class="cols">
    <div class="card"><h3>Теория <a href="#topics">Все темы →</a></h3><div class="sub">${nf0(done)} из ${nf0(TOTAL||Q.length)} вопросов решено</div>
      <div class="chs lt">${M.map((_,mi)=>grp(mi)).join('')}</div>
      <div class="mini">
        <a href="${FULL?'#exam':'#key'}"><b>${FULL?'':lockIco}Пробный экзамен</b>${exs.length?spark(exs,64,80):''}<span class="v">${ex?ex.s+' / 80':'—'}</span><small>${ex?(ex.s>=64?'последний сдан':'нужно 64'):'80 вопросов · 2 часа'}</small></a>
        <a href="#errors"><b>Мои ошибки</b><span class="v">${wrong}</span><small>${wrong?'повторить ошибки':'ошибок пока нет'}</small></a>
      </div></div>
    <div class="card"><h3>Практика <a href="#tasks">Все задачи →</a></h3><div class="sub">${tried?`${G.filter(g=>ts[g.id]&&ts[g.id][0]).length} из ${G.length} типов задач решено верно`:`${G.length} типов расчётных задач`}</div>
      ${tried?`<div class="sq">${G.map(g=>{ const x=ts[g.id]; return `<i class="${x?(x[0]?'k':'t'):''}" title="${esc(g.name)}"></i>`; }).join('')}</div>
      <div class="leg" style="margin-top:10px"><span><i style="background:#19486e"></i>решено</span><span><i style="background:#d8b43f"></i>с ошибками</span><span><i style="background:#d6e6ea"></i>не решали</span></div>`:`<div class="empty">Решите первые задачи — здесь появится карта: какие типы расчётов уже получаются, а какие нет.</div>`}
      <div class="mini">
        <a href="${FULL?'#tasks-exam':'#key'}"><b>${FULL?'':lockIco}Пробная практика</b>${txs.length?spark(txs,12,16):''}<span class="v">${tx?tx.s+' / 16':'—'}</span><small>${tx?(tx.s>=12?'последняя сдана':'нужно 12'):'16 задач · 90 минут'}</small></a>
        <a href="#tasks"><b>Случайная задача</b><span class="v">${G.length}</span><small>типов с решением</small></a>
      </div></div>
  </div>
  <div class="cols">
    <div class="card"><h3>Что подтянуть</h3><div class="sub">Главы с самой низкой долей верных ответов</div>
      ${weak.length?`<div class="weak">${weak.map(w=>`<div><div class="nm">${esc(w.c.t)}<small>${chLabel(w.c.mi,w.c.ci)} · решено ${w.n}</small></div><div class="pc">${nf(w.acc*100,0)}% верно<div><i style="width:${w.acc*100}%;background:${w.acc>=.8?'#1d7a4c':w.acc>=.6?'#d8b43f':'#b3261e'}"></i></div></div><button class="btn sm" data-c="${w.c.mi}.${w.c.ci}">Тренировать</button></div>`).join('')}</div>`:`<div class="empty">Решите хотя бы по 5 вопросов в нескольких главах — тренажёр покажет, где больше всего ошибок.</div>`}</div>
    <div class="card"><h3>Активность <span style="font-size:14px;font-weight:500;color:#566573">${streak?`${streak} ${plural(streak,'день','дня','дней')} подряд`:''}</span></h3><div class="sub">Последние 14 дней</div>
      <div class="days">${dayKeys.map(k=>{ const v=dd[k]||0; return `<i class="${v>=40?'l3':v>=15?'l2':v?'l1':''}" title="${k}: ${v}"></i>`; }).join('')}</div>
      <div class="dl"><span>2 недели назад</span><span>сегодня</span></div>
      <div class="links"><a href="#key">${FULL?'Ключ доступа и устройства':'Ввести ключ доступа'}</a><a href="#info">Запись на экзамен</a><a href="#topics">Поиск вопроса</a></div></div>
  </div>`;
  if($('#cont')) $('#cont').onclick=()=>session(nxt[0],nxt[1]);
  app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{ const [mi,ci]=b.dataset.c.split('.').map(Number); session(mi,ci); });
}
function nextChapter(){
  const ch = chapters(); if(!ch.length) return null;
  const left = c => c.qs.filter(q=>!(qid(q) in st.done)||st.wrong[qid(q)]).length;
  if(st.last){ const c=ch.find(c=>c.mi===st.last[0]&&c.ci===st.last[1]); if(c&&left(c)) return st.last; }
  const c = ch.find(c=>left(c)); return c?[c.mi,c.ci]:[0,0];
}
/* Сессия по главе или теме: сначала ошибки, потом нерешённые, потом остальные */
function session(mi, ci, ti){
  const pool = Q.filter(q=>inCh(q,mi,ci)&&(ti==null||q.m[2]===ti));
  const pr = q => st.wrong[qid(q)]?0:!(qid(q) in st.done)?1:2;
  const qs = shuffle(pool).sort((a,b)=>pr(a)-pr(b)).slice(0,20);
  st.last=[mi,ci]; save();
  const c = M[mi].chapters[ci];
  train(qs, ti==null?c.t:c.topics[ti].t, 'topics');
}

function qHTML(q, o){
  const ch = o.chosen, rv = o.reveal;
  return `<div class="meta">${esc(topicTitle(q))}</div><div class="qt">${fmtText(q.q)}</div>${q.i?`<img class="qimg" src="${q.i}" alt="График к вопросу">`:''}
  <div class="opts">${q.o.map((t,i)=>{ let c=''; if(rv){ if(i===q.a)c='right'; else if(i===ch)c='wrong'; } else if(i===ch)c='sel';
    return `<button class="opt ${c}" data-i="${i}" ${rv?'disabled':''}><i>${L[i]}</i><span>${fmtText(t)}</span></button>`; }).join('')}</div>
  ${rv?`<div class="ex">${o.noVerdict?'':`<div class="verdict ${ch===q.a?'ok':'no'}">${ch===q.a?'Верно':ch==null?'Нет ответа. Правильный ответ — '+L[q.a]:'Неверно. Правильный ответ — '+L[q.a]}</div>`}${q.e?fmtEx(q.e):''}</div>${q.n?`<div class="note">${esc(q.n)}</div>`:''}`:''}`;
}
const today = () => { const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
function mark(q, ok){ st.days=st.days||{}; st.days[today()]=(st.days[today()]||0)+1; const id=qid(q); st.done[id]=ok?1:0; if(ok) delete st.wrong[id]; else st.wrong[id]=1; }

/* Запись на экзамен: шаги, документы, план подготовки */
const CHK = [
  ['Выбрать центр оценки квалификаций (ЦОК)', 'В реестре на сайте nok-nark.ru найдите ЦОК, который проводит экзамен по квалификации 08.00400.04. Сравните цены, даты и формат: очно или онлайн.'],
  ['Подать заявление', 'Заявление о проведении профессионального экзамена с указанием квалификации и согласием на обработку персональных данных. Обычно подаётся через сайт или личный кабинет ЦОК.'],
  ['Приложить документы', 'Копия паспорта, копия документа об образовании (включая переподготовку и повышение квалификации). Многие ЦОК также просят копию СНИЛС.'],
  ['Заключить договор и оплатить', 'Экзамен проводится по договору с ЦОК. Оплатить может сам соискатель или работодатель.'],
  ['Выбрать дату и проверить технику', 'Для онлайн-экзамена нужен компьютер с камерой и микрофоном: оператор подключается к экрану и следит за прохождением.'],
  ['Пройти пробный экзамен в тренажёре', 'Добейтесь стабильного результата от 64 из 80 по теории и от 12 из 16 по практике, прежде чем идти на экзамен.']
];
function planInfo(){
  if (!st.examDate) return null;
  const days = Math.ceil((new Date(st.examDate + 'T00:00:00') - new Date(new Date().toDateString())) / 864e5);
  if (days < 1) return null;
  const left = Q.filter(q => !(qid(q) in st.done) || st.wrong[qid(q)]).length;
  return { days, left, perDay: Math.max(1, Math.ceil(left / Math.max(1, days - 2))) };
}
function info(){
  const pl = planInfo(), c = st.chk || {};
  app.innerHTML = `${back()}<span class="kicker">Брокерская и дилерская деятельность</span><h1>Экзамен НОК: запись и подготовка</h1>
  <div class="info">
  <h3>План подготовки</h3>
  <div class="pl"><div><label>Дата экзамена<input type="date" id="ed" value="${esc(st.examDate||'')}"></label></div>
    <div class="k">${pl?`<b>${pl.days}</b><small>${plural(pl.days,'день','дня','дней')} до экзамена</small>`:`<small>Укажите дату, и тренажёр рассчитает дневную норму</small>`}</div>
    ${pl?`<p>Осталось ${nf0(pl.left)} ${plural(pl.left,'вопрос','вопроса','вопросов')} (нерешённые и ошибки). Решайте по ${pl.perDay} в день — тогда за 2 дня до экзамена останется время на пробные экзамены.</p>`:''}</div>
  <h3>Как проходит экзамен</h3>
  <div class="fmt">
    <div><b>Теория</b><ul><li>80 тестовых вопросов, 120 минут</li><li>Нужно 64 верных ответа (80%)</li><li>Можно пропускать вопросы и возвращаться к ним</li><li>После «Завершить» ответы не изменить</li></ul></div>
    <div><b>Практика</b><ul><li>Расчётные задачи, 90 минут</li><li>Нужно не меньше 75% верных ответов</li><li>Число задач зависит от ЦОК: от 2 крупных задач с развёрнутым решением до 16 небольших</li><li>Начинается после 15-минутного перерыва</li></ul></div>
  </div>
  <p class="small mut" style="margin-top:12px">Онлайн-экзамен идёт с прокторингом: оператор видит экран и подключается к камере и микрофону. Результаты экспертная комиссия обрабатывает до 3 рабочих дней.</p>
  <h3>Как записаться</h3>
  <div>${CHK.map(([t,d],i)=>`<label class="chk"><input type="checkbox" data-k="${i}" ${c[i]?'checked':''}><span><b>${i+1}. ${t}</b><small>${d}</small></span></label>`).join('')}</div>
  <h3>Документы</h3>
  <ul><li>Заявление о проведении профессионального экзамена</li><li>Копия паспорта</li><li>Копия документа об образовании, а также о переподготовке и повышении квалификации, если есть</li><li>Копия СНИЛС — если требует ЦОК</li><li>Подтверждение оплаты</li></ul>
  <h3>После экзамена</h3>
  <ul><li>При успешной сдаче ЦОК выдаёт свидетельство о квалификации, обычно в течение 30 дней</li><li>Срок действия свидетельства — 3 года</li><li>Если экзамен не сдан, выдаётся заключение о прохождении экзамена с рекомендациями</li></ul>
  <p class="small mut" style="margin-top:20px">Порядок и состав документов у разных ЦОК могут немного отличаться — сверяйтесь с сайтом выбранного центра.</p>
  </div>`;
  $('#ed').onchange = e => { st.examDate = e.target.value; save(); info(); };
  app.querySelectorAll('.chk input').forEach(x => x.onchange = () => { st.chk = st.chk || {}; st.chk[x.dataset.k] = x.checked; save(); });
}
function examStart(){
  app.innerHTML = `${back()}<h1>Пробный экзамен</h1><p class="mut">80 вопросов · 120 минут · сдача от 64 верных</p><p class="small mut">Вопросы распределены по разделам так же, как на экзамене.</p><div class="row" style="margin-top:24px"><button class="btn" id="go">Начать</button></div>`;
  $('#go').onclick=()=>{
    const qs = shuffle(EXAM.flatMap(([k,f])=>shuffle(Q.filter(f)).slice(0,k)));
    S = {qs, ans:Array(qs.length).fill(null), flag:Array(qs.length).fill(false), i:0, end:Date.now()+120*60e3};
    examView(); timerId=setInterval(tick,1000);
  };
}
function tick(){ const left=(S.end-Date.now())/1000, t=$('#timer'); if(t){t.textContent=mmss(left); t.classList.toggle('low',left<600);} if(left<=0){clearInterval(timerId); examFinish();} }
function examView(){
  const q = S.qs[S.i];
  app.innerHTML = `<div class="bar"><span class="timer" id="timer">${mmss((S.end-Date.now())/1000)}</span><span class="mut small">${S.i+1} / ${S.qs.length}</span><span class="r"><button class="btn o" id="fl">${S.flag[S.i]?'Снять отметку':'Отметить'}</button><button class="btn" id="fin">Завершить</button></span></div>
  ${qHTML(q,{chosen:S.ans[S.i]})}
  <div class="row" style="margin-top:24px"><button class="btn o" id="pr" ${S.i?'':'disabled'}>Назад</button><button class="btn" id="nx">${S.i<S.qs.length-1?'Далее':'К вопросам без ответа'}</button></div>
  <div class="navg">${S.qs.map((_,i)=>`<button data-j="${i}" class="${S.ans[i]!=null?'ans':''} ${i===S.i?'cur':''} ${S.flag[i]?'flag':''}">${i+1}</button>`).join('')}</div>`;
  app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{ S.ans[S.i]=+b.dataset.i; examView(); });
  app.querySelectorAll('.navg button').forEach(b=>b.onclick=()=>{ S.i=+b.dataset.j; examView(); });
  $('#pr').onclick=()=>{ S.i--; examView(); };
  $('#nx').onclick=()=>{ if(S.i<S.qs.length-1) S.i++; else { const j=S.ans.indexOf(null); if(j>=0) S.i=j; } examView(); };
  $('#fl').onclick=()=>{ S.flag[S.i]=!S.flag[S.i]; examView(); };
  S.key = e => { const k=e.key; if(/^[1-5]$/.test(k)&&+k<=q.o.length){ S.ans[S.i]=+k-1; examView(); } else if(k==='Enter'||k==='ArrowRight'){ if(S.i<S.qs.length-1){ S.i++; examView(); } } else if(k==='ArrowLeft'&&S.i){ S.i--; examView(); } };
  $('#fin').onclick=()=>{ const left=S.ans.filter(a=>a==null).length; if(left && !S.confirm){ S.confirm=1; $('#fin').textContent=`Без ответа: ${left}. Завершить?`; return; } examFinish(); };
}
function examFinish(){
  clearInterval(timerId);
  const sc = S.qs.reduce((s,q,i)=>s+(S.ans[i]===q.a?1:0),0), N = S.qs.length, need = Math.ceil(N*.8);
  S.qs.forEach((q,i)=>mark(q,S.ans[i]===q.a));
  st.hist.push({k:'t',s:sc,n:N,d:Date.now()}); st.hist=st.hist.slice(-30); save();
  const by = {}; S.qs.forEach((q,i)=>{ const k=q.m[0]+'.'+q.m[1]; by[k]=by[k]||[0,0]; by[k][1]++; if(S.ans[i]===q.a) by[k][0]++; });
  const wr = S.qs.map((q,i)=>i).filter(i=>S.ans[i]!==S.qs[i].a);
  app.innerHTML = `<h1>Результат</h1>
  <div class="res"><div><div class="big ${sc>=need?'pass':'fail'}">${sc} / ${N}</div><p>${sc>=need?'Экзамен сдан':'До проходного балла не хватает '+(need-sc)}</p></div><div><div class="big">${mmss(120*60-Math.max(0,(S.end-Date.now())/1000))}</div><p>затрачено времени</p></div></div>
  <div class="row"><button class="btn" id="again">Новый экзамен</button><a class="btn o" href="#errors" style="text-decoration:none">Работа над ошибками</a></div>
  <h2>По главам — слабые сверху</h2>${Object.entries(by).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).map(([k,[r,t]])=>{ const [mi,ci]=k.split('.').map(Number); return `<div class="br"><div>${esc(chLabel(mi,ci)+'. '+M[mi].chapters[ci].t)}<div class="line" style="margin-top:6px"><i style="width:${r/t*100}%"></i></div></div><small>${r} из ${t}${r<t?`<br><button class="tog" data-c="${k}">тренировать</button>`:''}</small></div>`; }).join('')}
  <h2>Ошибки · ${wr.length}</h2><div class="list">${wr.map(i=>`<div>${qHTML(S.qs[i],{chosen:S.ans[i],reveal:true})}</div>`).join('')||'<p>Ошибок нет.</p>'}</div>`;
  $('#again').onclick=()=>examStart();
  app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{ const [mi,ci]=b.dataset.c.split('.').map(Number); session(mi,ci); });
}

let openC = new Set();
function topics(){
  const byT = k => QK[k] || [];
  app.innerHTML = `${back()}<h1>Темы курса</h1>
  <form class="sbox" id="sf" style="margin:14px 0 10px"><input class="search" id="sq" placeholder="Найти вопрос по словам" autocomplete="off"></form><p class="small mut">Сессия — до 20 вопросов: сначала ошибки, затем нерешённые. «На экзамене» — сколько вопросов главы в среднем попадается в билете из 80.</p>
  ${M.map((m,mi)=>`<div class="mh">${esc(m.t)}</div><div class="mods">${m.chapters.map((c,ci)=>{ if (locked(mi,ci)) return `<div class="chap"><div class="top"><div><div class="nm" style="color:var(--mut)">${lockIco}${ci+1}. ${esc(c.t)}</div><div class="info"><span>${chTotal(mi,ci)} вопросов</span><span class="ex-w">на экзамене ≈ ${Math.max(1,Math.round(EXW[mi+'.'+ci]||0))}</span></div></div><a class="btn sm o" href="#key" style="text-decoration:none">Открыть</a></div></div>`; const qs=Q.filter(q=>inCh(q,mi,ci)), d=qs.filter(q=>qid(q) in st.done).length, w=qs.filter(q=>st.wrong[qid(q)]).length, id=mi+'.'+ci;
    return `<div class="chap ${openC.has(id)?'open':''}" data-c="${id}"><div class="top"><div><div class="nm">${ci+1}. ${esc(c.t)}</div>
      <div class="info"><span class="pb"><i style="width:${qs.length?d/qs.length*100:0}%"></i></span><span>${d} из ${qs.length}</span>${w?`<span style="color:var(--bad)">ошибок ${w}</span>`:''}<span class="ex-w">на экзамене ≈ ${Math.max(1,Math.round(EXW[id]||0))}</span></div></div>
      <button class="btn sm" data-s="${id}">${d?'Продолжить':'Начать'}</button></div>
      <button class="tog" data-t="${id}">${openC.has(id)?'Скрыть темы':'Темы · '+c.topics.filter((_,ti)=>byT(mi+'.'+ci+'.'+ti).length).length}</button>
      <div class="tl">${c.topics.map((t,ti)=>{ const tq=byT(mi+'.'+ci+'.'+ti); if(!tq.length) return ''; const d2=tq.filter(q=>qid(q) in st.done).length; return `<button data-p="${id}.${ti}"><span>${ci+1}.${ti+1}. ${esc(t.t)}</span><span class="c">${d2} / ${tq.length} →</span></button>`; }).join('')}</div></div>`; }).join('')}</div>`).join('')}`;
  $('#sf').onsubmit=e=>{ e.preventDefault(); S.q=$('#sq').value; go('search'); };
  app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{ const [mi,ci]=b.dataset.s.split('.').map(Number); session(mi,ci); });
  app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{ const id=b.dataset.t; openC.has(id)?openC.delete(id):openC.add(id); const y=scrollY; topics(); window.scrollTo(0,y); });
  app.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{ const [mi,ci,ti]=b.dataset.p.split('.').map(Number); session(mi,ci,ti); });
}
function errors(){
  const qs = shuffle(Object.keys(st.wrong).map(k=>byId[k]).filter(Boolean));
  if(!qs.length){ app.innerHTML=`${back()}<h1>Мои ошибки</h1><p class="mut">Пока ошибок нет.</p>`; return; }
  train(qs,'Работа над ошибками','home');
}
function train(qs, title, back){
  S = {qs, i:0, ch:null, ok:0, ans:0, miss:[]};
  const pick = i => { const q=S.qs[S.i]; if(S.ch!=null||i>=q.o.length) return; S.ch=i; S.ans++; if(i===q.a) S.ok++; else S.miss.push(q); mark(q,i===q.a); save(); view(); const e=$('.ex'); if(e&&e.getBoundingClientRect().bottom>innerHeight) e.scrollIntoView({behavior:'smooth',block:'nearest'}); };
  const nx = () => { if(S.i<S.qs.length-1){ S.i++; S.ch=null; view(); toTop(); } else done(); };
  const done = () => { S.key=null; const again=S.miss.slice();
    app.innerHTML=`${back==='topics'?`<a class="back" href="#topics">← Темы</a>`:''}<h1>Сессия завершена</h1><div class="res"><div><div class="big ${S.ok===S.ans?'pass':''}">${S.ok} / ${S.ans}</div><p>верных ответов</p></div></div>
    <div class="sumrow">${again.length?`<button class="btn" id="ag">Повторить ошибки · ${again.length}</button>`:''}${st.last?`<button class="btn ${again.length?'o':''}" id="nxs">Следующие 20 вопросов</button>`:''}<a class="btn o" href="#home" style="text-decoration:none">На главную</a></div>`;
    if($('#ag')) $('#ag').onclick=()=>train(shuffle(again),'Повтор ошибок',back);
    if($('#nxs')) $('#nxs').onclick=()=>session(st.last[0],st.last[1]); };
  const view = () => {
    const q = S.qs[S.i], rv = S.ch!=null;
    app.innerHTML = `<div class="bar"><span class="small" style="max-width:60%">${esc(title)}</span><span class="r"><button class="btn o sm" id="ex">Завершить</button></span><div style="flex-basis:100%"><div class="prog" style="margin-top:2px"><i style="width:${(S.i+(rv?1:0))/S.qs.length*100}%"></i></div><div class="small mut" style="margin-top:6px">${S.i+1} из ${S.qs.length} · верно ${S.ok}</div></div></div>
    ${qHTML(q,{chosen:S.ch,reveal:rv})}<div class="row" style="margin-top:24px">${rv?`<button class="btn" id="nx">${S.i<S.qs.length-1?'Следующий':'Итоги'}</button>`:`<button class="btn o" id="sk">Пропустить</button>`}</div>
    <div class="keys">Клавиши: 1–${q.o.length} — ответ, Enter — дальше</div>`;
    app.querySelectorAll('.opt:not([disabled])').forEach(b=>b.onclick=()=>pick(+b.dataset.i));
    $('#ex').onclick=()=>S.ans?done():go(back);
    if($('#nx')) $('#nx').onclick=nx; if($('#sk')) $('#sk').onclick=nx;
  };
  S.key = e => { if(e.target.tagName==='INPUT') return; const k=e.key; if(/^[1-5]$/.test(k)) pick(+k-1); else if(k==='Enter'&&S.ch!=null){ e.preventDefault(); nx(); } };
  view();
}

function search(){
  app.innerHTML = `${back('topics')}<h1>Поиск</h1><input class="search" id="s" placeholder="Например: специальный брокерский счет" autocomplete="off" style="margin-top:12px"><p class="small mut" id="cnt" style="margin-top:8px"></p><div class="list" id="res"></div>`;
  const inp=$('#s'); let tmo; if(S.q){ inp.value=S.q; S.q=''; setTimeout(()=>run(),0); }
  inp.oninput=()=>{ clearTimeout(tmo); tmo=setTimeout(run,200); };
  function run(){ const w=inp.value.trim().toLowerCase().replace(/ё/g,'е'); if(w.length<3){ $('#res').innerHTML=''; $('#cnt').textContent=''; return; }
    const words=w.split(/\s+/); const r=Q.filter(q=>{ const t=(q.q+' '+q.o.join(' ')).toLowerCase().replace(/ё/g,'е'); return words.every(x=>t.includes(x)); });
    $('#cnt').textContent=`Найдено: ${r.length}${r.length>30?', показаны первые 30':''}`;
    $('#res').innerHTML=r.slice(0,30).map(q=>`<div>${qHTML(q,{chosen:q.a,reveal:true,noVerdict:true})}</div>`).join(''); }
  inp.focus();
}

let tcat = null;
function tasks(){
  const list = G.filter(g=>!tcat||g.cat===tcat);
  app.innerHTML = `${back()}<h1>Задачи</h1>
  <div class="chips" style="margin-top:22px"><button class="chip ${!tcat?'on':''}" data-c="">Все</button>${CATS.map(c=>`<button class="chip ${tcat===c?'on':''}" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>
  <div class="row" style="margin:16px 0 8px"><button class="btn" id="rand">Случайная задача</button></div>
  <div class="rows" style="margin-top:20px">${list.map(g=>`<button data-g="${g.id}"><div><b style="${taskLocked(g)?'color:var(--mut)':''}">${taskLocked(g)?lockIco:''}${esc(g.name)}</b></div><span class="ar">${taskLocked(g)?'по ключу':'→'}</span></button>`).join('')}</div>`;
  app.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{ tcat=b.dataset.c||null; tasks(); });
  app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{ const g=G.find(g=>g.id===b.dataset.g); if(taskLocked(g)){ S.lockMsg='Этот тип задач доступен по ключу доступа.'; go('key'); } else taskOne(g); });
  $('#rand').onclick=()=>{ const l=list.filter(g=>!taskLocked(g)); taskOne(pick(l.length?l:G.filter(g=>!taskLocked(g)))); };
}
function tstat(id, ok){ st.tstat=st.tstat||{}; const x=st.tstat[id]||[0,0]; if(ok) x[0]++; x[1]++; st.tstat[id]=x; }
function taskOne(g){
  const t = g.f();
  const view = (checked, v) => {
    const ok = checked && okNum(v,t);
    app.innerHTML = `<div class="bar"><span>${esc(g.name)}</span><span class="r"><button class="btn o" id="bk">Все задачи</button></span></div>
    <div class="task">${t.text}</div>
    <div class="row" style="margin-top:20px"><input class="ans" id="a" inputmode="decimal" placeholder="Ответ${t.unit?', '+t.unit:''}" value="${checked&&v!=null?esc(String(v).replace('.',',')):''}" ${checked?'disabled':''}>${checked?'':'<button class="btn" id="ck">Проверить</button><button class="btn o" id="sh">Решение</button>'}</div>
    ${checked?`<div class="sol"><div class="verdict ${v==null?'':ok?'ok':'no'}">${v==null?'':ok?'Верно. ':'Неверно. '}Ответ: ${nf(t.ans,t.d)}${t.unit?' '+t.unit:''}</div>${t.sol}</div>
    <div class="row" style="margin-top:20px"><button class="btn" id="nw">Ещё такая задача</button><button class="btn o" id="rn">Случайная</button></div>`:''}`;
    $('#bk').onclick=()=>tasks();
    if(!checked){ const a=$('#a'); a.focus(); const ck=()=>{ const val=parseNum(a.value); if(val===null){ a.style.borderColor='var(--bad)'; return; } st.tdone=(st.tdone||0)+1; if(okNum(val,t)) st.tok=(st.tok||0)+1; tstat(g.id, okNum(val,t)); save(); view(true,val); };
      $('#ck').onclick=ck; a.onkeydown=e=>{ if(e.key==='Enter') ck(); }; $('#sh').onclick=()=>view(true,null); }
    else { $('#nw').onclick=()=>taskOne(g); $('#rn').onclick=()=>{ const l=G.filter(x=>(!tcat||x.cat===tcat)&&!taskLocked(x)); taskOne(pick(l.length?l:G.filter(x=>!taskLocked(x)))); }; }
  };
  view(false); toTop();
}
function taskExamStart(){
  app.innerHTML = `${back('tasks')}<h1>Пробная практика</h1><p class="mut">16 задач · 90 минут · сдача от 12 верных</p><div class="row" style="margin-top:24px"><button class="btn" id="go">Начать</button></div>`;
  $('#go').onclick=()=>{ const gs=shuffle(G).slice(0,16); S={ts:gs.map(g=>({g,t:g.f()})), v:Array(16).fill(''), i:0, end:Date.now()+90*60e3}; taskExamView(); timerId=setInterval(()=>{ const left=(S.end-Date.now())/1000, el=$('#timer'); if(el){el.textContent=mmss(left); el.classList.toggle('low',left<600);} if(left<=0){clearInterval(timerId); taskExamFinish();} },1000); };
}
function taskExamView(){
  const it = S.ts[S.i];
  app.innerHTML = `<div class="bar"><span class="timer" id="timer">${mmss((S.end-Date.now())/1000)}</span><span class="mut small">${S.i+1} / 16</span><span class="r"><button class="btn" id="fin">Завершить</button></span></div>
  <div class="task">${it.t.text}</div>
  <div class="row" style="margin-top:20px"><input class="ans" id="a" inputmode="decimal" placeholder="Ответ${it.t.unit?', '+it.t.unit:''}" value="${esc(S.v[S.i])}"></div>
  <div class="row" style="margin-top:24px"><button class="btn o" id="pr" ${S.i?'':'disabled'}>Назад</button><button class="btn" id="nx" ${S.i<15?'':'disabled'}>Далее</button></div>
  <div class="navg">${S.ts.map((_,i)=>`<button data-j="${i}" class="${S.v[i]!==''?'ans':''} ${i===S.i?'cur':''}">${i+1}</button>`).join('')}</div>`;
  const a=$('#a'); a.oninput=()=>{ S.v[S.i]=a.value; }; a.onkeydown=e=>{ if(e.key==='Enter'&&S.i<15){ S.i++; taskExamView(); } };
  app.querySelectorAll('.navg button').forEach(b=>b.onclick=()=>{ S.i=+b.dataset.j; taskExamView(); });
  $('#pr').onclick=()=>{ S.i--; taskExamView(); }; $('#nx').onclick=()=>{ S.i++; taskExamView(); };
  $('#fin').onclick=()=>{ const left=S.v.filter(x=>x==='').length; if(left&&!S.confirm){ S.confirm=1; $('#fin').textContent=`Без ответа: ${left}. Завершить?`; return; } taskExamFinish(); };
  a.focus();
}
function taskExamFinish(){
  clearInterval(timerId);
  const res = S.ts.map((x,i)=>{ const v=parseNum(S.v[i]); return {x, v, ok:okNum(v,x.t)}; }), sc = res.filter(r=>r.ok).length;
  res.forEach(r=>tstat(r.x.g.id,r.ok)); st.hist.push({k:'p',s:sc,n:16,d:Date.now()}); st.hist=st.hist.slice(-30); st.tdone=(st.tdone||0)+16; st.tok=(st.tok||0)+sc; save();
  app.innerHTML = `<h1>Результат практики</h1><div class="res"><div><div class="big ${sc>=12?'pass':'fail'}">${sc} / 16</div><p>${sc>=12?'Практика сдана':'Нужно минимум 12'}</p></div><div><div class="big">${mmss(90*60-Math.max(0,(S.end-Date.now())/1000))}</div><p>затрачено времени</p></div></div>
  <div class="row"><button class="btn" id="again">Новая попытка</button><a class="btn o" href="#tasks" style="text-decoration:none">Задачи по типам</a></div>
  <h2>Разбор</h2><div class="list">${res.map((r,i)=>`<div><div class="meta">${i+1}. ${esc(r.x.g.name)}</div><div class="task">${r.x.t.text}</div><div class="sol"><div class="verdict ${r.ok?'ok':'no'}">${r.ok?'Верно':'Неверно'} · ваш ответ: ${r.v==null?'нет':esc(String(r.v).replace('.',','))} · правильный: ${nf(r.x.t.ans,r.x.t.d)}${r.x.t.unit?' '+r.x.t.unit:''}</div>${r.x.t.sol}</div></div>`).join('')}</div>`;
  $('#again').onclick=()=>taskExamStart();
}

(async () => {
  try { M = (await (await fetch(DBASE + 'nok-topics.json')).json()).modules; calcW(); }
  catch (e) { app.innerHTML = '<div class="loader">Не удалось загрузить тренажёр. Обновите страницу.</div>'; return; }
  if (acc.key) {
    app.innerHTML = '<div class="loader">Загружаем вопросы…</div>';
    try { await authorize(acc.key); await loadFull(); }
    catch (e) { accErr = ERR[e.code] || ERR.net; if (e.code && e.code !== 'net') { acc.key = ''; saveAcc(); } }
  }
  if (!FULL) { try { await loadDemo(); } catch (e) { setQ([]); } }
  route();
})();
}
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
