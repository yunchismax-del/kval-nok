/* Тренажёр экзаменов на статус квалинвестора («Квалифин», Мосбиржа) · Kval Exams.
   Вставка: <div id="kval-nok" data-product="kval"></div> (или data-product="moex") и этот скрипт.
   Необязательно: data-buy="ссылка на курс", data-register="ссылка на запись на экзамен".
   Файлы kval-topics.json, kval-demo.json, moex-topics.json, moex-demo.json лежат рядом со скриптом. */
(function(){
var BASE = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '');
function start(){
if (!document.getElementById('kval-nok')) return;
if (!document.getElementById('kval-nok-font')) { var l = document.createElement('link'); l.id = 'kval-nok-font'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap'; document.head.appendChild(l); }
var st = document.createElement('style'); st.textContent = "#kval-nok{color-scheme:light;--bg:#f5f5f7;--ink:#1d1d1f;--ink2:#3a3a3c;--mut:#8e8e93;--line:#e8e8ed;--soft:#f2f5f9;--navy:#19486e;--btn:#19486e;--gold:#d8b43f;--ok:#1d7a4c;--okbg:#eef7f1;--bad:#b3261e;--badbg:#fdf3f2}\n#kval-nok *{box-sizing:border-box;min-width:0}\n#kval-nok{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Montserrat,\"Segoe UI\",Arial,sans-serif;overflow-x:clip}\n#kval-nok button,#kval-nok input{font:inherit;color:inherit}\n#kval-nok button{cursor:pointer}\n#kval-nok :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n#kval-nok svg.i{width:20px;height:20px;flex:none}\n#kval-nok .sh{display:grid;grid-template-columns:264px minmax(0,1fr);min-height:100vh}\n#kval-nok .sd{position:sticky;top:0;height:100vh;align-self:start;background:#fff;border-right:1px solid var(--line);padding:32px 16px 20px;display:flex;flex-direction:column;gap:2px;overflow-y:auto}\n#kval-nok .sd .brand{display:flex;flex-direction:column;gap:4px;padding:0 12px 28px;text-decoration:none}\n#kval-nok .sd .brand b{font-size:16px;font-weight:700;color:var(--navy)}\n#kval-nok .sd .brand span{font-size:13px;line-height:1.4;color:var(--mut)}\n#kval-nok .sd a.it{display:flex;align-items:center;gap:12px;padding:11px 12px;border-radius:12px;font-size:15px;font-weight:500;color:var(--ink2);text-decoration:none;white-space:nowrap}\n#kval-nok .sd a.it:hover{background:var(--bg)}\n#kval-nok .sd a.it.on{background:#eef3f8;color:var(--navy);font-weight:600}\n#kval-nok .sd a.it .n{margin-left:auto;font-size:13px;font-weight:500;color:var(--mut)}\n#kval-nok .sd .sp{flex:1;min-height:24px}\n#kval-nok .sd a.acc{display:flex;gap:12px;align-items:center;padding:12px;border-radius:12px;color:var(--mut);text-decoration:none;font-size:13px;line-height:1.4}\n#kval-nok .sd a.acc:hover{background:var(--bg)}\n#kval-nok .sd a.acc b{display:block;font-weight:500;color:var(--ink2)}\n#kval-nok .ct{width:100%;max-width:944px;margin:0 auto;padding:56px 72px 72px}\n#kval-nok .tb{display:none}\n#kval-nok .sh.focus{grid-template-columns:minmax(0,1fr)}\n#kval-nok .sh.focus .sd{display:none}\n#kval-nok .sh.focus .ct{max-width:820px;padding-top:24px}\n#kval-nok h1{font-size:32px;line-height:1.2;font-weight:600;margin:0 0 12px;color:var(--ink);text-wrap:balance}\n#kval-nok h2{font-size:16px;font-weight:600;color:var(--ink);margin:32px 0 12px}\n#kval-nok p{margin:0 0 12px}\n#kval-nok .mut{color:var(--mut)}\n#kval-nok .small{font-size:14px}\n#kval-nok .mt{display:none}\n#kval-nok .back{display:inline-block;color:var(--mut);text-decoration:none;font-size:14px;padding:6px 0;margin-bottom:16px}\n#kval-nok .back:hover{color:var(--navy)}\n#kval-nok .btn{display:inline-block;border:1px solid var(--btn);background:var(--btn);color:#fff;border-radius:15px;padding:11px 22px;min-height:44px;font-weight:600;font-size:15px;text-decoration:none;text-align:center}\n#kval-nok .btn:hover{background:#123a5a}\n#kval-nok .btn.o{background:#fff;color:var(--navy);border-color:var(--line)}\n#kval-nok .btn.o:hover{border-color:var(--navy)}\n#kval-nok .btn.lg{padding:14px 32px;font-size:16px}\n#kval-nok .btn.sm{padding:8px 16px;min-height:38px;font-size:14px}\n#kval-nok .btn:disabled{opacity:.4;cursor:default}\n#kval-nok .row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}\n#kval-nok .card{background:#fff;border-radius:20px;padding:24px 26px}\n#kval-nok .card h3{font-size:16px;font-weight:600;margin:0 0 8px}\n#kval-nok .fc{background:#fff;border-radius:24px;padding:36px 44px;display:flex;flex-direction:column;gap:24px}\n#kval-nok .fc .hd b{display:block;font-size:16px;font-weight:600}\n#kval-nok .fc .hd span{font-size:13px;color:var(--mut)}\n#kval-nok .fc .num{display:flex;align-items:baseline;gap:12px;margin-top:-6px}\n#kval-nok .fc .num b{font-size:56px;line-height:1;font-weight:600;color:var(--navy);letter-spacing:-1px}\n#kval-nok .fc .num span{color:var(--mut)}\n#kval-nok .gb{position:relative;height:8px;border-radius:4px;background:var(--line)}\n#kval-nok .gb i{display:block;height:100%;border-radius:4px;background:var(--gold);transition:width .4s}\n#kval-nok .gb u{position:absolute;left:80%;top:-4px;width:2px;height:16px;border-radius:1px;background:var(--ink)}\n#kval-nok .gl{position:relative;height:18px;margin-top:10px;font-size:13px;color:var(--mut)}\n#kval-nok .gl span{position:absolute;left:80%;transform:translateX(-50%);white-space:nowrap}\n#kval-nok .fc .ft{display:flex;align-items:center;justify-content:space-between;gap:16px 24px;flex-wrap:wrap}\n#kval-nok .fc .ft p{margin:0;color:var(--ink2)}\n#kval-nok .fc .ft .bs{display:flex;gap:10px;flex-wrap:wrap}\n#kval-nok .fc .fp{margin:0;color:var(--ink2)}\n#kval-nok .tls{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:24px}\n#kval-nok .tl1{background:#fff;border-radius:20px;padding:24px 26px;display:flex;flex-direction:column;gap:10px;text-decoration:none;color:var(--ink)}\n#kval-nok a.tl1:hover{box-shadow:inset 0 0 0 1px var(--line)}\n#kval-nok .tl1 small{font-size:13px;color:var(--mut)}\n#kval-nok .tl1 b{font-size:32px;line-height:1;font-weight:600}\n#kval-nok .tl1 b.l{font-size:20px;line-height:32px;color:var(--navy)}\n#kval-nok .rc{background:#fff;border-radius:20px;padding:24px 26px 6px;margin-top:24px}\n#kval-nok .rc h2{margin:0 0 4px}\n#kval-nok .rc .r{display:flex;align-items:center;gap:16px;width:100%;padding:18px 0;border:0;border-top:1px solid #f0f0f3;background:none;text-align:left;color:var(--ink);text-decoration:none}\n#kval-nok .rc h2+.r{border-top:0}\n#kval-nok .rc .r .ic{width:36px;height:36px;border-radius:10px;background:var(--soft);color:var(--navy);display:flex;align-items:center;justify-content:center;flex:none}\n#kval-nok .rc .r .ic svg{width:18px;height:18px}\n#kval-nok .rc .r .tx{flex:1;display:flex;flex-direction:column;gap:3px}\n#kval-nok .rc .r .tx b{font-weight:600}\n#kval-nok .rc .r .tx small{font-size:13px;color:var(--mut)}\n#kval-nok .rc .r .ch{color:#aeaeb2;flex:none}\n#kval-nok .rc .r:hover .tx b{color:var(--navy)}\n#kval-nok .fn{max-width:640px;margin:32px 4px 0;font-size:13px;line-height:1.6;color:var(--mut)}\n#kval-nok .fh{display:flex;align-items:center;gap:20px;margin-bottom:48px}\n#kval-nok .fh .x{width:40px;height:40px;border-radius:20px;border:0;background:none;color:var(--mut);display:flex;align-items:center;justify-content:center;flex:none}\n#kval-nok .fh .x:hover{background:#fff;color:var(--ink)}\n#kval-nok .fh .pg{flex:1;display:flex;flex-direction:column;gap:10px}\n#kval-nok .fh .pg .t{display:flex;justify-content:space-between;gap:16px;font-size:13px;color:var(--mut)}\n#kval-nok .fh .pg .t span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n#kval-nok .fh .pg .t span:last-child{white-space:nowrap;flex:none}\n#kval-nok .ln{height:3px;border-radius:2px;background:var(--line)}\n#kval-nok .ln i{display:block;height:100%;border-radius:2px;background:var(--navy);transition:width .3s}\n#kval-nok .timer{font-weight:600;font-variant-numeric:tabular-nums;color:var(--ink)}\n#kval-nok .timer.low{color:var(--bad)}\n#kval-nok .meta{font-size:13px;color:var(--mut);margin-bottom:8px}\n#kval-nok .qt{font-size:20px;line-height:1.5;font-weight:500;margin:0 0 28px;white-space:pre-line;text-wrap:pretty}\n#kval-nok .qimg{display:block;max-width:100%;border-radius:12px;background:#fff;padding:8px;margin:0 0 24px}\n#kval-nok .opts{display:grid;gap:10px}\n#kval-nok .opt{display:flex;gap:16px;align-items:center;width:100%;text-align:left;border:1px solid var(--line);background:#fff;border-radius:16px;padding:16px 20px;min-height:56px;color:var(--ink)}\n#kval-nok .opt>i{width:24px;height:24px;flex:none;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:13px;color:#aeaeb2;border-radius:12px}\n#kval-nok .opt:hover:not([disabled]){border-color:var(--navy)}\n#kval-nok .opt.sel{border-color:var(--navy);box-shadow:inset 0 0 0 .5px var(--navy)}\n#kval-nok .opt.sel>i{color:var(--navy);font-weight:600}\n#kval-nok .opt.right{border-color:var(--navy);box-shadow:inset 0 0 0 .5px var(--navy)}\n#kval-nok .opt.right>i{background:var(--navy);color:#fff}\n#kval-nok .opt.wrong{border-color:var(--bad);box-shadow:inset 0 0 0 .5px var(--bad)}\n#kval-nok .opt.wrong>i{background:var(--bad);color:#fff}\n#kval-nok .opt.dim{color:#aeaeb2}\n#kval-nok .opt[disabled]{cursor:default}\n#kval-nok .ex{margin-top:28px;font-size:16px;line-height:1.6;color:var(--ink2)}\n#kval-nok .ex .tab{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px;white-space:pre;overflow-x:auto;display:block}\n#kval-nok .ex .v{font-weight:600}\n#kval-nok .ex .v.ok{color:var(--navy)}\n#kval-nok .ex .v.no{color:var(--bad)}\n#kval-nok .note{margin-top:14px;padding-left:14px;border-left:2px solid var(--line);font-size:14px;color:var(--mut)}\n#kval-nok .nxr{display:flex;justify-content:flex-end;gap:10px;margin-top:32px;flex-wrap:wrap}\n#kval-nok .keys{font-size:13px;color:var(--mut);margin-top:20px}\n#kval-nok .verdict{font-weight:600;margin-bottom:6px}\n#kval-nok .ok{color:var(--ok)}\n#kval-nok .no{color:var(--bad)}\n#kval-nok .navg{display:grid;grid-template-columns:repeat(auto-fill,minmax(36px,1fr));gap:4px;margin-top:40px}\n#kval-nok .navg button{border:1px solid var(--line);background:#fff;border-radius:8px;height:36px;font-size:12px;color:var(--mut);font-variant-numeric:tabular-nums}\n#kval-nok .navg button.ans{color:var(--navy);border-color:var(--navy)}\n#kval-nok .navg button.cur{background:var(--navy);color:#fff;border-color:var(--navy)}\n#kval-nok .navg button.flag{box-shadow:inset 0 -3px 0 var(--gold)}\n#kval-nok .mh{font-size:16px;font-weight:600;margin:32px 0 12px}\n#kval-nok .mods{background:#fff;border-radius:20px;padding:4px 24px}\n#kval-nok .chap{border-top:1px solid #f0f0f3;padding:16px 0}\n#kval-nok .mods>.chap:first-child{border-top:0}\n#kval-nok .chap .top{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 16px;align-items:center}\n#kval-nok .chap .nm{font-weight:600}\n#kval-nok .chap .info{font-size:13px;color:var(--mut);display:flex;gap:12px;flex-wrap:wrap;margin-top:6px;align-items:center}\n#kval-nok .chap .info .pb{width:90px;height:5px;border-radius:3px;background:var(--line);overflow:hidden;display:inline-block}\n#kval-nok .chap .info .pb i{display:block;height:100%;background:var(--gold)}\n#kval-nok .ex-w{background:var(--soft);color:var(--navy);border-radius:6px;padding:1px 8px;font-weight:500}\n#kval-nok .tog{background:none;border:0;color:var(--mut);font-size:13px;padding:6px 0;margin-top:6px}\n#kval-nok .tog:hover{color:var(--navy)}\n#kval-nok .tl{display:none;margin-top:6px}\n#kval-nok .chap.open .tl{display:block}\n#kval-nok .tl button{display:flex;width:100%;gap:12px;align-items:center;text-align:left;background:none;border:0;border-top:1px solid #f0f0f3;padding:10px 0 10px 16px;font-size:15px}\n#kval-nok .tl button:hover span:first-child{color:var(--navy)}\n#kval-nok .tl .c{margin-left:auto;font-size:13px;color:var(--mut);white-space:nowrap}\n#kval-nok .sbox{display:flex;gap:8px;margin:16px 0 8px}\n#kval-nok .sbox input{flex:1}\n#kval-nok input.ans,#kval-nok input.search{border:1px solid var(--line);border-radius:12px;padding:11px 14px;font-size:17px;background:#fff;min-height:46px}\n#kval-nok input.ans{width:220px}\n#kval-nok input.search{width:100%}\n#kval-nok input.ans:focus,#kval-nok input.search:focus{border-color:var(--navy);outline:none}\n#kval-nok .chips{display:flex;gap:6px;flex-wrap:wrap;margin:20px 0 16px}\n#kval-nok .chip{border:1px solid var(--line);background:#fff;border-radius:999px;padding:7px 14px;font-size:14px;min-height:38px;color:var(--ink2)}\n#kval-nok .chip.on{border-color:var(--navy);color:var(--navy);font-weight:600}\n#kval-nok .rows{background:#fff;border-radius:20px;padding:4px 24px;margin-top:20px}\n#kval-nok .rows>*{display:flex;align-items:center;gap:16px;width:100%;text-align:left;border:0;border-top:1px solid #f0f0f3;background:none;padding:16px 0;text-decoration:none;color:inherit}\n#kval-nok .rows>*:first-child{border-top:0}\n#kval-nok .rows b{font-weight:500}\n#kval-nok .rows .ar{margin-left:auto;color:var(--mut);flex:none;font-size:14px;white-space:nowrap}\n#kval-nok .rows>*:hover b{color:var(--navy)}\n#kval-nok .task{font-size:18px;line-height:1.55}\n#kval-nok .task table{border-collapse:collapse;margin:12px 0;font-size:15px;background:#fff;border-radius:12px}\n#kval-nok .task td,#kval-nok .task th{border-bottom:1px solid var(--line);padding:6px 12px;text-align:right;font-weight:400}\n#kval-nok .task th{color:var(--mut)}\n#kval-nok .sol{margin-top:24px;font-size:15px;color:var(--ink2)}\n#kval-nok .sol p{margin:0 0 8px}\n#kval-nok .sol code{font-family:inherit;white-space:nowrap}\n#kval-nok .list>div{border-top:1px solid var(--line);padding:28px 0}\n#kval-nok .big{font-size:clamp(40px,8vw,56px);font-weight:600;line-height:1;color:var(--navy)}\n#kval-nok .big.pass{color:var(--ok)}\n#kval-nok .big.fail{color:var(--bad)}\n#kval-nok .res{display:flex;gap:40px;flex-wrap:wrap;margin:24px 0 28px}\n#kval-nok .res p{margin:6px 0 0;font-size:14px;color:var(--mut)}\n#kval-nok .br{display:grid;grid-template-columns:minmax(0,1fr) 90px;gap:4px 16px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line);font-size:15px}\n#kval-nok .br small{text-align:right;color:var(--mut)}\n#kval-nok .line{height:3px;background:var(--line);border-radius:2px;overflow:hidden}\n#kval-nok .line i{display:block;height:100%;background:var(--gold)}\n#kval-nok .sumrow{display:flex;gap:10px;flex-wrap:wrap;margin-top:8px}\n#kval-nok .info h3{font-size:16px;font-weight:600;margin:32px 0 12px}\n#kval-nok .fmt{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n#kval-nok .fmt>div{background:#fff;border-radius:20px;padding:20px 24px}\n#kval-nok .fmt b{display:block;font-size:16px;margin-bottom:8px}\n#kval-nok .fmt ul,#kval-nok .info ul{margin:0;padding-left:18px}\n#kval-nok .fmt li,#kval-nok .info li{margin:4px 0}\n#kval-nok .chks{background:#fff;border-radius:20px;padding:4px 24px}\n#kval-nok .chk{display:flex;gap:12px;align-items:flex-start;padding:14px 0;border-top:1px solid #f0f0f3;cursor:pointer}\n#kval-nok .chk:first-child{border-top:0}\n#kval-nok .chk span b{display:block;font-weight:600}\n#kval-nok .chk span small{color:var(--mut);font-size:14px}\n#kval-nok .chk input:checked+span b{text-decoration:line-through;color:var(--mut)}\n#kval-nok input[type=checkbox]{width:20px;height:20px;margin:2px 0 0;flex:none;accent-color:#19486e}\n#kval-nok .pl{background:#fff;border-radius:20px;padding:24px 26px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:16px;align-items:center}\n#kval-nok .pl label{font-size:13px;color:var(--mut)}\n#kval-nok .pl input{display:block;margin-top:6px;border:1px solid var(--line);border-radius:12px;padding:10px 12px;font-size:16px;min-height:44px}\n#kval-nok .pl .k{text-align:right}\n#kval-nok .pl .k b{font-size:32px;line-height:1;display:block}\n#kval-nok .pl .k small{color:var(--mut);font-size:13px}\n#kval-nok .pl p{grid-column:1/-1;margin:0;font-size:15px;color:var(--ink2)}\n#kval-nok .loader{padding:60px 0;color:var(--mut)}\n@media(hover:none){#kval-nok .keys{display:none}}\n@media(max-width:860px){#kval-nok .sh{grid-template-columns:minmax(0,1fr)}\n#kval-nok .sd{display:none}\n#kval-nok .ct{padding:32px 20px 112px}\n#kval-nok .sh.focus .ct{padding:16px 20px 48px}\n#kval-nok .tb{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));position:fixed;left:0;right:0;bottom:0;z-index:50;background:rgba(255,255,255,.97);border-top:1px solid var(--line);padding:6px 4px calc(8px + env(safe-area-inset-bottom))}\n#kval-nok .tb a{display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 0;font-size:10px;font-weight:500;color:var(--mut);text-decoration:none}\n#kval-nok .tb a.on{color:var(--navy);font-weight:600}\n#kval-nok .tb svg.i{width:24px;height:24px}\n#kval-nok .tb.off,#kval-nok .tb.hid{display:none}\n#kval-nok .mt{display:flex;flex-direction:column;gap:4px;padding:0 4px 18px}\n#kval-nok .mt b{font-size:24px;font-weight:700;color:var(--navy)}\n#kval-nok .mt span{font-size:13px;color:var(--mut)}\n#kval-nok h1{font-size:26px}\n#kval-nok .fc{padding:26px 24px;gap:20px}\n#kval-nok .fc .num b{font-size:48px}\n#kval-nok .fc .ft{flex-direction:column;align-items:stretch}\n#kval-nok .fc .ft .bs{flex-direction:column}\n#kval-nok .fc .ft .btn{width:100%}\n#kval-nok .tls{gap:10px;margin-top:14px}\n#kval-nok .tl1{padding:14px;border-radius:16px;gap:6px}\n#kval-nok .tl1 small{font-size:12px}\n#kval-nok .tl1 b{font-size:20px}\n#kval-nok .tl1 b.l{font-size:15px;line-height:20px}\n#kval-nok .tl1 small.s{display:none}\n#kval-nok .rc{padding:20px 20px 4px;margin-top:14px}\n#kval-nok .rc .r{padding:16px 0}\n#kval-nok .rc .r.x3{display:none}\n#kval-nok .dk{display:none}\n#kval-nok .fn{margin-top:20px}\n#kval-nok .fh{margin-bottom:28px;gap:12px}\n#kval-nok .qt{font-size:17px}\n#kval-nok .opt{padding:14px 16px;gap:12px}\n#kval-nok .nxr .btn{flex:1}\n#kval-nok .fmt,#kval-nok .pl{grid-template-columns:minmax(0,1fr)}\n#kval-nok .pl .k{text-align:left}\n#kval-nok .mods,#kval-nok .rows,#kval-nok .chks{padding:4px 18px}\n#kval-nok input.ans{width:100%}}\n@media(max-width:400px){#kval-nok .tls{grid-template-columns:repeat(3,minmax(0,1fr))}\n#kval-nok .tl1{padding:12px 10px}\n#kval-nok .tl1 b{font-size:18px}}\n@media(prefers-reduced-motion:reduce){#kval-nok .gb i,#kval-nok .ln i{transition:none}}\n#kval-nok{background:#f5f5f7;padding:0;text-align:left;font-family:Montserrat,\"Segoe UI\",Arial,sans-serif}\n#kval-nok h1,#kval-nok h2,#kval-nok p{letter-spacing:normal}"; document.head.appendChild(st);
document.getElementById('kval-nok').innerHTML = '<div class="loader">Загружаем тренажёр…</div>';
{
const ROOT = document.getElementById('kval-nok');
const P = ROOT.dataset.product === 'moex' ? 'moex' : 'kval';
const CFG = {
  kval: { brand: 'Тренажёр «Квалифин»', sub: 'Экзамен НФА на статус квалифицированного инвестора', courseOf: 'курсом подготовки к «Квалифин»', courseBtn: 'Курс подготовки к «Квалифин»',
    N: 50, min: 90, need: 35, buy: 'https://fsfrexams.ru/', register: '', srch: 'Например: структурная облигация' },
  moex: { brand: 'Тренажёр экзамена Мосбиржи', sub: 'Инвестиционный экзамен Московской биржи', courseOf: 'курсом подготовки к экзамену Мосбиржи', courseBtn: 'Курс подготовки к экзамену Мосбиржи',
    N: 50, min: 60, need: 35, buy: 'https://fsfrexams.ru/', register: 'https://finuslugi.ru/qualinvest', srch: 'Например: маржинальная торговля' }
}[P];
CFG.buy = ROOT.dataset.buy || CFG.buy; CFG.register = ROOT.dataset.register || CFG.register;
const MOD = ci => 'модуль ' + String(ci + 1).padStart(2, '0');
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

const KEY = 'kval-' + P + '-v1';
let st = { done: {}, wrong: {}, hist: [], tdone: 0, tok: 0 };
try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s) st = Object.assign(st, s); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} schedulePush(); };

/* ---------- доступ по ключу и синхронизация прогресса (Yandex Cloud Function + YDB) ---------- */
const API = 'https://functions.yandexcloud.net/d4eapijusd13pd1u7fov';
const BUY = CFG.buy;
const DBASE = typeof BASE === 'undefined' ? '' : BASE;
const AKEY = 'kval-nok-access', DKEY = 'kval-nok-dev';
const PRODUCT = P; /* код тренажёра: один ключ может открывать несколько тренажёров */
let acc = { key: '', exp: 0, dev: 0, max: 0, at: 0 }, FULL = false, accErr = '';
try { acc = Object.assign(acc, JSON.parse(localStorage.getItem(AKEY) || '{}')); } catch (e) {}
let DEV = ''; try { DEV = localStorage.getItem(DKEY) || ''; } catch (e) {}
if (!DEV) { DEV = Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, '0')).join(''); try { localStorage.setItem(DKEY, DEV); } catch (e) {} }
const saveAcc = () => { try { localStorage.setItem(AKEY, JSON.stringify(acc)); } catch (e) {} };
const ERR = { bad_key: 'Ключ не найден. Проверьте, что он введён без ошибок.', disabled: 'Ключ отключён. Напишите нам: fsfr-exams@yandex.ru.',
  expired: 'Срок действия ключа закончился. Напишите нам, чтобы продлить доступ: fsfr-exams@yandex.ru.',
  device_limit: 'Ключ уже активирован на максимальном числе устройств. Напишите нам, и мы сбросим список устройств: fsfr-exams@yandex.ru.',
  no_product: 'Этот ключ не открывает этот тренажёр. Если вы купили ' + CFG.courseBtn.toLowerCase() + ', напишите нам: fsfr-exams@yandex.ru.',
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
  try { await api({ action: 'put', key: acc.key, dev: DEV, p: PRODUCT, data: payload() }, keepalive); acc.at = Date.now(); saveAcc(); } catch (e) {}
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && pushT) push(true); });
async function authorize(key){
  const j = await api({ action: 'auth', key, dev: DEV, p: PRODUCT });
  acc = { key, exp: j.expires, dev: j.devices, max: j.max_dev, at: Date.now() }; saveAcc();
  Object.assign(st, merge(st, j.data)); try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
}
async function loadFull(){
  const j = await api({ action: 'content', key: acc.key, dev: DEV, p: PRODUCT });
  const bin = Uint8Array.from(atob(j.z), c => c.charCodeAt(0));
  const txt = await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  setQ(JSON.parse(txt)); FULL = true;
}
async function loadDemo(){ const r = await fetch(DBASE + P + '-demo.json'); setQ(await r.json()); FULL = false; }
const lockIco = '<svg width="14" height="14" viewBox="0 0 24 24" style="vertical-align:-2px;margin-right:6px" fill="currentColor"><path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2zm-7-2a2 2 0 0 1 4 0v2h-4z"/></svg>';
const locked = (mi, ci) => !FULL && !(mi === 0 && ci === 0);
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
    <div class="card" style="margin-top:20px"><h3>Введите ключ доступа</h3><p class="small mut">Ключ выдаётся вместе с ${CFG.courseOf}. Он открывает все ${M[0].chapters.length} модулей, пробный экзамен и прогноз результата, а прогресс сохраняется на сервере и доступен на любом устройстве.</p>
    <div class="row"><input class="ans" id="kk" placeholder="KVAL-XXXX-XXXX-XXXX" autocomplete="off" style="text-transform:uppercase;width:300px"><button class="btn" id="go">Активировать</button></div>
    <p class="small ${accErr ? 'no' : 'mut'}" id="st" style="margin:12px 0 0">${esc(accErr)}</p></div>
    <div class="card" style="margin-top:12px"><h3>Ещё нет ключа?</h3><p class="small mut">Сейчас открыта демо-версия: модуль 01 «${esc(M[0].chapters[0].t)}».</p><a class="btn o" href="${BUY}" style="text-decoration:none;display:inline-block">${CFG.courseBtn}</a></div>`}`;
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
const chLabel = (mi, ci) => `Модуль ${String(ci+1).padStart(2,'0')}`;
const modTitle = q => chLabel(q.m[0], q.m[1]) + '. ' + chOf(q).t;
/* Доли модулей в билете из 50 вопросов — по структуре экзамена: блок 1 — не меньше 40%, блоки 2–3 — не меньше 15%, блоки 4–6 — не меньше 10% */
const inCh = (q, mi, ci) => q.m[0]===mi && q.m[1]===ci;
const EXAM = [[20,q=>inCh(q,0,0)],[7.5,q=>inCh(q,0,1)],[7.5,q=>inCh(q,0,2)],[5,q=>inCh(q,0,3)],[5,q=>inCh(q,0,4)],[5,q=>inCh(q,0,5)]];
/* Целое число вопросов по каждому модулю: дробные доли (7,5) случайно округляются вверх или вниз, в сумме — CFG.N */
function examCounts(){ const k = EXAM.map(([w])=>Math.floor(w)); let left = CFG.N - k.reduce((s,x)=>s+x,0);
  shuffle(EXAM.map((e,i)=>i).filter(i=>EXAM[i][0]%1)).forEach(i=>{ if(left>0){ k[i]++; left--; } }); return k; }
/* Ответы: q.a — номер верного варианта или массив номеров, если верных несколько */
const isM = q => Array.isArray(q.a);
const isA = (q, i) => isM(q) ? q.a.includes(i) : q.a === i;
const has = (ch, i) => Array.isArray(ch) ? ch.includes(i) : ch === i;
const isOk = (q, ch) => ch == null ? false : isM(q) ? Array.isArray(ch) && ch.length === q.a.length && q.a.every(x => ch.includes(x)) : ch === q.a;
const aL = q => (isM(q) ? q.a : [q.a]).map(i => L[i]).join(', ');
const tog = (ch, i) => { const a = Array.isArray(ch) ? ch.slice() : []; const p = a.indexOf(i); if (p >= 0) a.splice(p, 1); else a.push(i); a.sort(); return a.length ? a : null; };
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


let S = {}, timerId = null;
const IC = {
  home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  book:'<path d="M4 19V6a2 2 0 0 1 2-2h13v14H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h13"/>',
  clock:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>',
  calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
  redo:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  more:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
  key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  chev:'<path d="M9 6l6 6-6 6"/>',
  ok:'<path d="M5 12l5 5 9-10"/>'
};
const ic = (k, cls='i') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
const NAV = [['home','Обзор','home','Обзор'],['topics','Модули курса','book','Модули'],['exam','Пробный экзамен','clock','Экзамен'],['errors','Мои ошибки','redo','Ошибки'],['info','Запись на экзамен','cal']];
ROOT.innerHTML = '<div class="nk-app"></div>'; const wrap = ROOT.firstChild;
wrap.innerHTML = '<div class="sh"><aside class="sd"></aside><div class="ct"><div class="loader">Загружаем тренажёр…</div></div></div><nav class="tb" aria-label="Разделы тренажёра"></nav>';
const shell = wrap.querySelector('.sh'), side = wrap.querySelector('.sd'), tabs = wrap.querySelector('.tb'), app = wrap.querySelector('.ct');
if ('IntersectionObserver' in window) new IntersectionObserver(es => tabs.classList.toggle('hid', !es[0].isIntersecting)).observe(shell);
const fdate = s => new Date(s * 1000).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
function setNav(v){
  const sv = {search:'topics'}[v] || v, tv = {errors:'more',info:'more',key:'more',search:'topics'}[v] || sv;
  const wrong = Object.keys(st.wrong).filter(k => byId[k]).length;
  side.innerHTML = `<a class="brand" href="#home"><b>${CFG.brand}</b><span>${CFG.sub}</span></a>
  ${NAV.map(([id,t,i]) => `<a class="it ${sv===id?'on':''}" href="#${id}">${ic(i)}${t}${id==='errors'&&wrong?`<span class="n">${wrong}</span>`:''}</a>`).join('')}
  <div class="sp"></div>
  <a class="acc" href="#key">${ic('key')}<span>${FULL?`<b>Доступ открыт</b>${acc.exp?'до '+esc(fdate(acc.exp)):''}`:'<b>Демо-версия</b>Ввести ключ доступа'}</span></a>`;
  tabs.innerHTML = [...NAV.slice(0,4), ['more','','more','Ещё']].map(([id,,i,s]) => `<a class="${tv===id?'on':''}" href="#${id}">${ic(i)}${s}</a>`).join('');
}
function focus(on){ shell.classList.toggle('focus', on); tabs.classList.toggle('off', on); }
const back = (to='home', t='← Назад') => `<a class="back" href="#${to}">${t}</a>`;
const curView = () => VIEW;
const toTop = () => { const r = ROOT.getBoundingClientRect(); if (r.top < 0) window.scrollBy(0, r.top); };
let VIEW = 'home';
function go(v){ VIEW = v; route(); }
ROOT.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && ROOT.contains(a)) { e.preventDefault(); go(a.getAttribute('href').slice(1)); } });
document.addEventListener('keydown', e => { if (S.key) S.key(e); });
function route(){
  clearInterval(timerId); S.key = null; focus(false);
  let v = curView();
  if (!FULL && v==='exam') { S.lockMsg = 'Пробный экзамен доступен по ключу доступа.'; v = 'key'; }
  const views = {home, info, key: keyView, exam:examStart, topics, errors, search, more};
  if (!views[v]) v = 'home';
  setNav(v); views[v](); toTop();
}

/* Прогноз: доля верных по каждому разделу экзамена × число его вопросов в билете из 80.
   Раздел без ответов даёт 0; пока ответов меньше 5, доля считается от 5 — чтобы один удачный ответ не завышал прогноз. */
function forecast(){
  if (!FULL) return null; const ans = Q.filter(q=>qid(q) in st.done);
  if (ans.length < 10) return { score: null, n: ans.length };
  let sum = 0;
  EXAM.forEach(([k,f])=>{ const a = ans.filter(f); if (!a.length) return; const r = a.filter(q=>st.done[qid(q)]===1).length; sum += k * r / Math.max(a.length, 5); });
  return { score: Math.round(sum), n: ans.length };
}
/* Рекомендации: где теряется больше всего баллов прогноза, плюс ошибки, задачи и пробный экзамен */
function recs(fc){
  const out = [], ans = Q.filter(q=>qid(q) in st.done), wrong = Object.keys(st.wrong).filter(k=>byId[k]).length, ts = st.tstat || {};
  let chItem = null;
  if (!ans.length) chItem = { ic:'book', t:'Начать с модуля 01', s:esc(M[0].chapters[0].t), c:'0.0' };
  else {
    const loss = chapters().filter(c=>c.qs.length && !locked(c.mi,c.ci)).map(c=>{ const a=c.qs.filter(q=>qid(q) in st.done), r=a.filter(q=>st.done[qid(q)]===1).length, ac=a.length?r/a.length:0;
      return { c, n:a.length, ac, l:(EXW[c.mi+'.'+c.ci]||1)*(1-ac) }; }).filter(x=>x.ac<1 || x.n<x.c.qs.length).sort((a,b)=>b.l-a.l);
    const x = loss[0];
    if (x) chItem = x.n ? { ic:'book', t:`Подтянуть ${MOD(x.c.ci)}`, s:`${esc(x.c.t)} · ${Math.round(x.ac*100)}% верных<span class="dk"> — здесь теряется больше всего баллов</span>`, c:x.c.mi+'.'+x.c.ci }
      : { ic:'book', t:`Начать ${MOD(x.c.ci)}`, s:`${esc(x.c.t)}<span class="dk"> · на экзамене ≈ ${Math.max(1,Math.round(EXW[x.c.mi+'.'+x.c.ci]||0))} ${plural(Math.max(1,Math.round(EXW[x.c.mi+'.'+x.c.ci]||0)),'вопрос','вопроса','вопросов')}</span>`, c:x.c.mi+'.'+x.c.ci };
  }
  const errItem = wrong ? { ic:'redo', t:'Повторить ошибки', s:`${wrong} ${plural(wrong,'вопрос','вопроса','вопросов')}`, h:'errors' } : null;
  const sc = fc && fc.score;
  const exItem = FULL && sc != null && sc >= CFG.need - 5 ? { ic:'clock', t:'Пройти пробный экзамен', s:`${CFG.N} вопросов · ${CFG.min} минут — проверьте себя в условиях экзамена`, h:'exam' } : null;
  if (exItem && sc >= CFG.need) out.push(exItem);
  if (wrong >= 30) out.push(errItem, chItem); else out.push(chItem, errItem);
  if (exItem && sc < CFG.need) out.push(exItem);
  if (!FULL) out.splice(2, 0, { ic:'key', t:`Открыть все ${M[0].chapters.length} модулей`, s:'Ввести ключ доступа', h:'key' });
  return out.filter(Boolean).slice(0,3);
}
function home(){
  const ans = Q.filter(q=>qid(q) in st.done), okN = ans.filter(q=>st.done[qid(q)]===1).length, fc = forecast(), pl = planInfo(), sc = fc ? fc.score : null;
  const cont = `<button class="btn lg" id="cont">${st.last?'Продолжить':'Начать'}</button>`;
  const body = !FULL ? `<p class="fp">Прогноз считается по всем ${M[0].chapters.length} модулям и открывается по ключу доступа. Сейчас работает демо-версия: модуль 01.</p>
      <div class="ft"><span></span><div class="bs"><a class="btn o lg" href="#key">Ввести ключ</a>${cont}</div></div>`
    : `<div class="num"><b>${sc==null?'—':sc}</b><span>верных из ${CFG.N}</span></div>
      <div><div class="gb"><i style="width:${sc==null?0:Math.min(sc,CFG.N)/CFG.N*100}%"></i><u></u></div><div class="gl"><span>нужно ${CFG.need}</span></div></div>
      <div class="ft"><p>${sc==null?'Прогноз появится после 10 решённых вопросов.':sc>=CFG.need?'Прогноз выше проходного балла — проверьте себя на пробном экзамене.':`Не хватает ${CFG.need-sc} ${plural(CFG.need-sc,'верного ответа','верных ответов','верных ответов')}.`}</p>${cont}</div>`;
  const rs = recs(fc);
  app.innerHTML = `<div class="mt"><b>${CFG.brand}</b><span>${CFG.sub}</span></div>
  <section class="fc"><div class="hd"><b>Прогноз на экзамене</b><span>если сдавать сегодня</span></div>${body}</section>
  <section class="tls">
    <div class="tl1"><small>Решено</small><b>${nf0(ans.length)}</b><small class="s">вопросов из ${nf0(TOTAL||Q.length)}</small></div>
    <div class="tl1"><small>Точность</small><b>${ans.length?Math.round(okN/ans.length*100)+'%':'—'}</b><small class="s">верных ответов</small></div>
    <a class="tl1" href="#info"><small>До экзамена</small>${pl?`<b>${pl.days} ${plural(pl.days,'день','дня','дней')}</b><small class="s">${esc(new Date(st.examDate+'T00:00:00').toLocaleDateString('ru-RU',{day:'numeric',month:'long'}))}</small>`:'<b class="l">Указать<span class="dk"> дату</span></b><small class="s">рассчитаем дневную норму</small>'}</a>
  </section>
  ${rs.length?`<section class="rc"><h2>Рекомендации</h2>${rs.map((r,i)=>{ const inner=`<span class="ic">${ic(r.ic)}</span><span class="tx"><b>${r.t}</b><small>${r.s}</small></span>${ic('chev','i ch')}`, cl=`r${i===2?' x3':''}`;
    return r.h ? `<a class="${cl}" href="#${r.h}">${inner}</a>` : `<button class="${cl}" data-c="${r.c}">${inner}</button>`; }).join('')}</section>`:''}
  ${FULL?`<p class="fn">Прогноз считается по вашим ответам: процент верных в каждом модуле умножается на число вопросов по нему на экзамене. Модули, которые вы ещё не решали, пока дают 0 — прогноз растёт по мере занятий.</p>`:''}`;
  $('#cont').onclick = () => { const x = nextChapter(); if (x) session(x[0], x[1]); };
  app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{ const [mi,ci]=b.dataset.c.split('.').map(Number); session(mi,ci); });
}
function more(){
  const wrong = Object.keys(st.wrong).filter(k=>byId[k]).length;
  const it = (h,i,t,s) => `<a class="r" href="#${h}"><span class="ic">${ic(i)}</span><span class="tx"><b>${t}</b><small>${s}</small></span>${ic('chev','i ch')}</a>`;
  app.innerHTML = `<h1>Ещё</h1><section class="rc" style="padding-top:6px">
    ${it('errors','redo','Мои ошибки',wrong?`${wrong} ${plural(wrong,'вопрос','вопроса','вопросов')} для повторения`:'ошибок пока нет')}
    ${it('info','cal','Запись на экзамен','шаги, документы, план подготовки')}
    ${it('search','search','Поиск вопроса','по словам из вопроса и ответов')}
    ${it('key','key',FULL?'Доступ открыт':'Ввести ключ доступа',FULL&&acc.exp?'до '+esc(fdate(acc.exp)):'демо-версия')}</section>`;
  app.querySelector('.rc .r').style.borderTop = '0';
}
function nextChapter(){
  const ch = chapters().filter(c=>c.qs.length); if(!ch.length) return null;
  const left = c => c.qs.filter(q=>!(qid(q) in st.done)||st.wrong[qid(q)]).length;
  if(st.last){ const c=ch.find(c=>c.mi===st.last[0]&&c.ci===st.last[1]); if(c&&left(c)) return st.last; }
  const c = ch.find(c=>left(c)); return c?[c.mi,c.ci]:[ch[0].mi,ch[0].ci];
}
/* Сессия по главе или теме: сначала ошибки, потом нерешённые, потом остальные */
function session(mi, ci, ti){
  const pool = Q.filter(q=>inCh(q,mi,ci)&&(ti==null||q.m[2]===ti));
  if (!pool.length) { go('topics'); return; }
  const pr = q => st.wrong[qid(q)]?0:!(qid(q) in st.done)?1:2;
  const qs = shuffle(pool).sort((a,b)=>pr(a)-pr(b)).slice(0,20);
  st.last=[mi,ci]; save();
  const c = M[mi].chapters[ci];
  train(qs, `Модуль ${String(ci+1).padStart(2,'0')} · ${ti==null?c.t:c.topics[ti].t}`, 'topics');
}

const okI = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';
const noI = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
function qHTML(q, o){
  const ch = o.chosen, rv = o.reveal, ok = isOk(q, ch);
  return `${o.meta?`<div class="meta">${esc(chLabel(q.m[0],q.m[1]))} · ${esc(topicTitle(q))}</div>`:''}<div class="qt">${fmtText(q.q)}</div>${isM(q)?'<div class="meta" style="margin-top:-4px">Выберите все правильные ответы</div>':''}${q.i?`<img class="qimg" src="${q.i}" alt="График к вопросу">`:''}
  <div class="opts">${q.o.map((t,i)=>{ let c='', m=L[i]; if(rv){ if(isA(q,i)){c='right';m=okI;} else if(has(ch,i)){c='wrong';m=noI;} else c='dim'; } else if(has(ch,i))c='sel';
    return `<button class="opt ${c}" data-i="${i}" ${rv?'disabled':''}><i>${m}</i><span>${fmtText(t)}</span></button>`; }).join('')}</div>
  ${rv?`<div class="ex">${o.noVerdict?'':`<span class="v ${ok?'ok':'no'}">${ok?'Верно.':(ch==null?'Нет ответа. ':'Неверно. ')+(isM(q)?'Правильные ответы — ':'Правильный ответ — ')+aL(q)+'.'}</span> `}${q.e?fmtEx(q.e):''}</div>${q.n?`<div class="note">${esc(q.n)}</div>`:''}`:''}`;
}
const today = () => { const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
function mark(q, ok){ st.days=st.days||{}; st.days[today()]=(st.days[today()]||0)+1; const id=qid(q); st.done[id]=ok?1:0; if(ok) delete st.wrong[id]; else st.wrong[id]=1; }
const fhead = (title, right, pct, left) => `<div class="fh">${left||`<button class="x" id="xx" aria-label="Завершить">${ic('x')}</button>`}<div class="pg"><div class="t"><span>${title}</span><span>${right}</span></div>${pct==null?'':`<div class="ln"><i style="width:${pct}%"></i></div>`}</div></div>`;

/* Запись на экзамен: шаги, план подготовки */
const CHK = P === 'moex' ? [
  ['Войти на «Финуслуги» через «Госуслуги»', 'Экзамен Московской биржи проводится на платформе «Финуслуги». Для входа нужна подтверждённая учётная запись «Госуслуг».'],
  ['Оплатить экзамен и выбрать время', 'Если экзамен не сдан, следующую попытку нужно оплатить заново — подходите к записи, когда пробный экзамен стабильно выше порога.'],
  ['Подготовить компьютер', 'Экзамен сдаётся только с компьютера или ноутбука с камерой, находясь на территории России. Перед экзаменом — идентификация по паспорту.'],
  ['Пройти демонстрационный тест на «Финуслугах»', 'Он показывает формат вопросов и интерфейс экзамена.'],
  ['Пройти пробный экзамен в тренажёре', `Добейтесь стабильного результата от ${CFG.need} из ${CFG.N} за ${CFG.min} минут, прежде чем записываться.`],
  ['Подать сертификат брокеру', 'Сертификат появляется в личном кабинете в течение 7 дней. С ним подайте брокеру заявление о признании квалифицированным инвестором.']
] : [
  ['Выбрать дату на сайте экзаменационного центра', 'Экзамен «Квалифин» проводится дистанционно. Порядок записи и стоимость уточняйте на сайте экзаменационного центра.'],
  ['Подготовить компьютер', 'Экзамен проходит онлайн с прокторингом: нужны компьютер с камерой и микрофоном и стабильный интернет.'],
  ['Пройти пробный экзамен в тренажёре', `Добейтесь стабильного результата от ${CFG.need} из ${CFG.N} за ${CFG.min} минут, прежде чем записываться.`],
  ['Сдать экзамен и получить сертификат', 'Успешная сдача подтверждается сертификатом «Квалифин» Национальной финансовой ассоциации.'],
  ['Подать сертификат брокеру', 'С сертификатом подайте брокеру или управляющей компании заявление о признании квалифицированным инвестором.']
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
  app.innerHTML = `<h1>Запись на экзамен</h1><p class="mut">${CFG.sub}</p>
  <div class="info">
  <h3>План подготовки</h3>
  <div class="pl"><div><label>Дата экзамена<input type="date" id="ed" value="${esc(st.examDate||'')}"></label></div>
    <div class="k">${pl?`<b>${pl.days}</b><small>${plural(pl.days,'день','дня','дней')} до экзамена</small>`:`<small>Укажите дату, и тренажёр рассчитает дневную норму</small>`}</div>
    ${pl?`<p>Осталось ${nf0(pl.left)} ${plural(pl.left,'вопрос','вопроса','вопросов')} (нерешённые и ошибки). Решайте по ${pl.perDay} в день — тогда за 2 дня до экзамена останется время на пробные экзамены.</p>`:''}</div>
  <h3>Как проходит экзамен</h3>
  <div class="fmt"><div><b>Тест</b><ul><li>${CFG.N} вопросов, ${CFG.min} минут</li><li>Нужно ${CFG.need} верных ответов (70%)</li><li>Экзамен проходит онлайн, под наблюдением прокторинга</li></ul></div></div>
  <h3>Как записаться</h3>
  <div class="chks">${CHK.map(([t,d],i)=>`<label class="chk"><input type="checkbox" data-k="${i}" ${c[i]?'checked':''}><span><b>${i+1}. ${t}</b><small>${d}</small></span></label>`).join('')}</div>
  ${CFG.register?`<p style="margin-top:20px"><a class="btn" href="${esc(CFG.register)}" target="_blank" rel="noopener" style="text-decoration:none;display:inline-block">Записаться на экзамен</a></p>`:''}
  <p class="small mut" style="margin-top:20px">Условия экзамена могут меняться — сверяйтесь с сайтом организатора.</p>
  </div>`;
  $('#ed').onchange = e => { st.examDate = e.target.value; save(); info(); };
  app.querySelectorAll('.chk input').forEach(x => x.onchange = () => { st.chk = st.chk || {}; st.chk[x.dataset.k] = x.checked; save(); });
}
function examStart(){
  const h = st.hist.filter(x=>x.k==='t'), last = h[h.length-1];
  app.innerHTML = `<h1>Пробный экзамен</h1><p class="mut">${CFG.N} вопросов · ${CFG.min} минут · сдача от ${CFG.need} верных. Вопросы распределены по модулям так же, как на экзамене, и в каждой попытке новые.</p>
  ${last?`<p class="small mut">Последний результат: ${last.s} из ${last.n}${h.length>1?` · лучший: ${Math.max(...h.map(x=>x.s))}`:''}</p>`:''}<div class="row" style="margin-top:24px"><button class="btn lg" id="go">Начать</button></div>`;
  $('#go').onclick=()=>{
    const ks = examCounts(); const qs = shuffle(EXAM.flatMap(([,f],i)=>shuffle(Q.filter(f)).slice(0,ks[i])));
    S = {qs, ans:Array(qs.length).fill(null), flag:Array(qs.length).fill(false), i:0, end:Date.now()+CFG.min*60e3};
    focus(true); examView(); timerId=setInterval(tick,1000);
  };
}
function tick(){ const left=(S.end-Date.now())/1000, t=$('#timer'); if(t){t.textContent=mmss(left); t.classList.toggle('low',left<600);} if(left<=0){clearInterval(timerId); examFinish();} }
function examView(){
  const q = S.qs[S.i], done = S.ans.filter(a=>a!=null).length;
  app.innerHTML = `${fhead(`Вопрос ${S.i+1} из ${S.qs.length}`, `отвечено ${done}`, done/S.qs.length*100, `<span class="timer" id="timer">${mmss((S.end-Date.now())/1000)}</span>`)}
  ${qHTML(q,{chosen:S.ans[S.i]})}
  <div class="nxr" style="justify-content:space-between"><div class="row"><button class="btn o" id="pr" ${S.i?'':'disabled'}>Назад</button><button class="btn o" id="fl">${S.flag[S.i]?'Снять отметку':'Отметить'}</button></div><div class="row"><button class="btn o" id="fin">Завершить</button><button class="btn" id="nx">${S.i<S.qs.length-1?'Далее':'К вопросам без ответа'}</button></div></div>
  <div class="navg">${S.qs.map((_,i)=>`<button data-j="${i}" class="${S.ans[i]!=null?'ans':''} ${i===S.i?'cur':''} ${S.flag[i]?'flag':''}">${i+1}</button>`).join('')}</div>`;
  app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; S.ans[S.i]=isM(q)?tog(S.ans[S.i],i):i; examView(); });
  app.querySelectorAll('.navg button').forEach(b=>b.onclick=()=>{ S.i=+b.dataset.j; examView(); });
  $('#pr').onclick=()=>{ S.i--; examView(); };
  $('#nx').onclick=()=>{ if(S.i<S.qs.length-1) S.i++; else { const j=S.ans.indexOf(null); if(j>=0) S.i=j; } examView(); };
  $('#fl').onclick=()=>{ S.flag[S.i]=!S.flag[S.i]; examView(); };
  S.key = e => { const k=e.key; if(/^[1-5]$/.test(k)&&+k<=q.o.length){ S.ans[S.i]=isM(q)?tog(S.ans[S.i],+k-1):+k-1; examView(); } else if(k==='Enter'||k==='ArrowRight'){ if(S.i<S.qs.length-1){ S.i++; examView(); } } else if(k==='ArrowLeft'&&S.i){ S.i--; examView(); } };
  $('#fin').onclick=()=>{ const left=S.ans.filter(a=>a==null).length; if(left && !S.confirm){ S.confirm=1; $('#fin').textContent=`Без ответа: ${left}. Завершить?`; return; } examFinish(); };
}
function examFinish(){
  clearInterval(timerId); focus(false); S.key=null;
  const sc = S.qs.reduce((s,q,i)=>s+(isOk(q,S.ans[i])?1:0),0), N = S.qs.length, need = N===CFG.N ? CFG.need : Math.ceil(N*.7);
  S.qs.forEach((q,i)=>mark(q,isOk(q,S.ans[i])));
  st.hist.push({k:'t',s:sc,n:N,d:Date.now()}); st.hist=st.hist.slice(-30); save(); setNav('exam');
  const by = {}; S.qs.forEach((q,i)=>{ const k=q.m[0]+'.'+q.m[1]; by[k]=by[k]||[0,0]; by[k][1]++; if(isOk(q,S.ans[i])) by[k][0]++; });
  const wr = S.qs.map((q,i)=>i).filter(i=>!isOk(S.qs[i],S.ans[i]));
  app.innerHTML = `<h1>Результат</h1>
  <div class="res"><div><div class="big ${sc>=need?'pass':'fail'}">${sc} / ${N}</div><p>${sc>=need?'Экзамен сдан':'До проходного балла не хватает '+(need-sc)}</p></div><div><div class="big">${mmss(CFG.min*60-Math.max(0,(S.end-Date.now())/1000))}</div><p>затрачено времени</p></div></div>
  <div class="row"><button class="btn" id="again">Новый экзамен</button><a class="btn o" href="#errors">Работа над ошибками</a></div>
  <h2>По модулям — слабые сверху</h2>${Object.entries(by).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).map(([k,[r,t]])=>{ const [mi,ci]=k.split('.').map(Number); return `<div class="br"><div>${esc(chLabel(mi,ci)+'. '+M[mi].chapters[ci].t)}<div class="line" style="margin-top:6px"><i style="width:${r/t*100}%"></i></div></div><small>${r} из ${t}${r<t?`<br><button class="tog" data-c="${k}">тренировать</button>`:''}</small></div>`; }).join('')}
  <h2>Ошибки · ${wr.length}</h2><div class="list">${wr.map(i=>`<div>${qHTML(S.qs[i],{chosen:S.ans[i],reveal:true,meta:true})}</div>`).join('')||'<p>Ошибок нет.</p>'}</div>`;
  $('#again').onclick=()=>examStart();
  app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{ const [mi,ci]=b.dataset.c.split('.').map(Number); session(mi,ci); });
  toTop();
}

let openC = new Set();
function topics(){
  const byT = k => QK[k] || [];
  app.innerHTML = `<h1>Модули курса</h1>
  <form class="sbox" id="sf"><input class="search" id="sq" placeholder="Найти вопрос по словам" autocomplete="off"></form><p class="small mut">Сессия — до 20 вопросов: сначала ошибки, затем нерешённые. «На экзамене» — сколько вопросов модуля в среднем попадается в билете из ${CFG.N}.</p>
  ${M.map((m,mi)=>`<div class="mh">${esc(m.t)}</div><div class="mods">${m.chapters.map((c,ci)=>{ if (locked(mi,ci)) return `<div class="chap"><div class="top"><div><div class="nm" style="color:var(--mut)">${lockIco}${ci+1}. ${esc(c.t)}</div><div class="info"><span>${chTotal(mi,ci)} вопросов</span><span class="ex-w">на экзамене ≈ ${Math.max(1,Math.round(EXW[mi+'.'+ci]||0))}</span></div></div><a class="btn sm o" href="#key">Открыть</a></div></div>`; const qs=Q.filter(q=>inCh(q,mi,ci)), d=qs.filter(q=>qid(q) in st.done).length, w=qs.filter(q=>st.wrong[qid(q)]).length, id=mi+'.'+ci;
    return `<div class="chap ${openC.has(id)?'open':''}" data-c="${id}"><div class="top"><div><div class="nm">${ci+1}. ${esc(c.t)}</div>
      <div class="info"><span class="pb"><i style="width:${qs.length?d/qs.length*100:0}%"></i></span><span>${d} из ${qs.length}</span>${w?`<span>ошибок ${w}</span>`:''}<span class="ex-w">на экзамене ≈ ${Math.max(1,Math.round(EXW[id]||0))}</span></div></div>
      <button class="btn sm ${d?'':'o'}" data-s="${id}">${d?'Продолжить':'Начать'}</button></div>
      <button class="tog" data-t="${id}">${openC.has(id)?'Скрыть темы':'Темы · '+c.topics.filter((_,ti)=>byT(mi+'.'+ci+'.'+ti).length).length}</button>
      <div class="tl">${c.topics.map((t,ti)=>{ const tq=byT(mi+'.'+ci+'.'+ti); if(!tq.length) return ''; const d2=tq.filter(q=>qid(q) in st.done).length; return `<button data-p="${id}.${ti}"><span>${ci+1}.${ti+1}. ${esc(t.t)}</span><span class="c">${d2} / ${tq.length} →</span></button>`; }).join('')}</div></div>`; }).join('')}</div>`).join('')}`;
  $('#sf').onsubmit=e=>{ e.preventDefault(); S.q=$('#sq').value; go('search'); };
  app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{ const [mi,ci]=b.dataset.s.split('.').map(Number); session(mi,ci); });
  app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{ const id=b.dataset.t; openC.has(id)?openC.delete(id):openC.add(id); const y=scrollY; topics(); scrollTo(0,y); });
  app.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{ const [mi,ci,ti]=b.dataset.p.split('.').map(Number); session(mi,ci,ti); });
}
function errors(){
  const qs = shuffle(Object.keys(st.wrong).map(k=>byId[k]).filter(Boolean));
  if(!qs.length){ app.innerHTML=`<h1>Мои ошибки</h1><p class="mut">Пока ошибок нет. Неверные ответы из тренировок и пробных экзаменов будут собираться здесь.</p>`; return; }
  train(qs,'Работа над ошибками','home');
}
let KH = false; try { KH = !!localStorage.getItem('kval-nok-kh'); } catch (e) {}
function train(qs, title, back){
  S = {qs, i:0, ch:null, sel:null, ok:0, ans:0, miss:[]}; focus(true);
  const answer = ch => { const q=S.qs[S.i]; if(S.ch!=null||ch==null) return; S.ch=ch; S.ans++; const ok=isOk(q,ch); if(ok) S.ok++; else S.miss.push(q); mark(q,ok); save(); if(!KH){ KH=true; try{ localStorage.setItem('kval-nok-kh','1'); }catch(e){} } view(); const e=$('.ex'); if(e&&e.getBoundingClientRect().bottom>innerHeight) e.scrollIntoView({behavior:'smooth',block:'nearest'}); };
  const pick = i => { const q=S.qs[S.i]; if(S.ch!=null||i>=q.o.length) return; if(isM(q)){ S.sel=tog(S.sel,i); view(); } else answer(i); };
  const nx = () => { if(S.i<S.qs.length-1){ S.i++; S.ch=null; S.sel=null; view(); toTop(); } else done(); };
  const done = () => { S.key=null; focus(false); setNav(back); const again=S.miss.slice();
    app.innerHTML=`<h1>Сессия завершена</h1><div class="res"><div><div class="big ${S.ok===S.ans?'pass':''}">${S.ok} / ${S.ans}</div><p>верных ответов</p></div></div>
    <div class="sumrow">${again.length?`<button class="btn" id="ag">Повторить ошибки · ${again.length}</button>`:''}${st.last&&back==='topics'?`<button class="btn ${again.length?'o':''}" id="nxs">Следующие 20 вопросов</button>`:''}<a class="btn o" href="#home">На главную</a></div>`;
    if($('#ag')) $('#ag').onclick=()=>train(shuffle(again),'Повтор ошибок',back);
    if($('#nxs')) $('#nxs').onclick=()=>session(st.last[0],st.last[1]); toTop(); };
  const view = () => {
    const q = S.qs[S.i], rv = S.ch!=null, mq = isM(q);
    app.innerHTML = `${fhead(esc(title), `${S.i+1} из ${S.qs.length}`, (S.i+(rv?1:0))/S.qs.length*100)}
    ${qHTML(q,{chosen:rv?S.ch:S.sel,reveal:rv})}<div class="nxr">${rv?`<button class="btn lg" id="nx">${S.i<S.qs.length-1?'Дальше':'Итоги'}</button>`:`${mq?`<button class="btn" id="ck" ${S.sel?'':'disabled'}>Проверить ответ</button>`:''}<button class="btn o" id="sk">Пропустить</button>`}</div>
    ${KH?'':`<div class="keys">Можно отвечать с клавиатуры: 1–${q.o.length} — ответ, Enter — ${mq?'проверить или ':''}дальше</div>`}`;
    app.querySelectorAll('.opt:not([disabled])').forEach(b=>b.onclick=()=>pick(+b.dataset.i));
    $('#xx').onclick=()=>S.ans?done():go(back);
    if($('#nx')) $('#nx').onclick=nx; if($('#sk')) $('#sk').onclick=nx; if($('#ck')) $('#ck').onclick=()=>answer(S.sel);
  };
  S.key = e => { if(e.target.tagName==='INPUT') return; const k=e.key; if(/^[1-5]$/.test(k)) pick(+k-1); else if(k==='Enter'){ e.preventDefault(); if(S.ch!=null) nx(); else if(S.sel) answer(S.sel); } };
  view(); toTop();
}

function search(){
  app.innerHTML = `${back('topics','← Модули курса')}<h1>Поиск вопроса</h1><input class="search" id="s" placeholder="${CFG.srch}" autocomplete="off" style="margin-top:12px"><p class="small mut" id="cnt" style="margin-top:8px"></p><div class="list" id="res"></div>`;
  const inp=$('#s'); let tmo; if(S.q){ inp.value=S.q; S.q=''; setTimeout(()=>run(),0); }
  inp.oninput=()=>{ clearTimeout(tmo); tmo=setTimeout(run,200); };
  function run(){ const w=inp.value.trim().toLowerCase().replace(/ё/g,'е'); if(w.length<3){ $('#res').innerHTML=''; $('#cnt').textContent=''; return; }
    const words=w.split(/\s+/); const r=Q.filter(q=>{ const t=(q.q+' '+q.o.join(' ')).toLowerCase().replace(/ё/g,'е'); return words.every(x=>t.includes(x)); });
    $('#cnt').textContent=`Найдено: ${r.length}${r.length>30?', показаны первые 30':''}`;
    $('#res').innerHTML=r.slice(0,30).map(q=>`<div>${qHTML(q,{chosen:q.a,reveal:true,noVerdict:true,meta:true})}</div>`).join(''); }
  inp.focus();
}

let tcat = null;
(async () => {
  try { M = (await (await fetch(DBASE + P + '-topics.json')).json()).modules; calcW(); }
  catch (e) { app.innerHTML = '<div class="loader">Не удалось загрузить тренажёр. Обновите страницу.</div>'; return; }
  if (acc.key) {
    app.innerHTML = '<div class="loader">Загружаем вопросы…</div>';
    try { await authorize(acc.key); await loadFull(); }
    catch (e) { accErr = ERR[e.code] || ERR.net; if (e.code && e.code !== 'net' && e.code !== 'no_product') { acc.key = ''; saveAcc(); } }
  }
  if (!FULL) { try { await loadDemo(); } catch (e) { setQ([]); } }
  route();
})();
}
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
