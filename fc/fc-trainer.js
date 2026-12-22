/* Тренажёр НОК «Финансовый консультант» (6 и 7 уровень) · Kval Exams.
   Вставка: <div id="kval-nok" data-product="fc"></div> — одна страница, уровень переключается в меню (ссылка ?level=7 сразу открывает 7 уровень); data-product="fc6" или "fc7" — уровень зафиксирован. Файл fc-demo.json лежит рядом со скриптом. */
(function(){
var BASE = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '');
function start(){
if (!document.getElementById('kval-nok')) return;
if (!document.getElementById('kval-nok-font')) { var l = document.createElement('link'); l.id = 'kval-nok-font'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap'; document.head.appendChild(l); }
var st = document.createElement('style'); st.textContent = "#kval-nok{color-scheme:light;--bg:#f5f5f7;--ink:#1d1d1f;--ink2:#3a3a3c;--mut:#8e8e93;--line:#e8e8ed;--soft:#f2f5f9;--navy:#19486e;--btn:#19486e;--gold:#d8b43f;--ok:#1d7a4c;--okbg:#eef7f1;--bad:#b3261e;--badbg:#fdf3f2}\n#kval-nok *{box-sizing:border-box;min-width:0}\n#kval-nok{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Montserrat,\"Segoe UI\",Arial,sans-serif;overflow-x:clip}\n#kval-nok button,#kval-nok input{font:inherit;color:inherit}\n#kval-nok button{cursor:pointer}\n#kval-nok :focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n#kval-nok svg.i{width:20px;height:20px;flex:none}\n#kval-nok .sh{display:grid;grid-template-columns:264px minmax(0,1fr);min-height:100vh}\n#kval-nok .sd{position:sticky;top:0;height:100vh;align-self:start;background:#fff;border-right:1px solid var(--line);padding:32px 16px 20px;display:flex;flex-direction:column;gap:2px;overflow-y:auto}\n#kval-nok .sd .brand{display:flex;flex-direction:column;gap:4px;padding:0 12px 28px;text-decoration:none}\n#kval-nok .sd .brand b{font-size:16px;font-weight:700;color:var(--navy)}\n#kval-nok .sd .brand span{font-size:13px;line-height:1.4;color:var(--mut)}\n#kval-nok .sd a.it{display:flex;align-items:center;gap:12px;padding:11px 12px;border-radius:12px;font-size:15px;font-weight:500;color:var(--ink2);text-decoration:none;white-space:nowrap}\n#kval-nok .sd a.it:hover{background:var(--bg)}\n#kval-nok .sd a.it.on{background:#eef3f8;color:var(--navy);font-weight:600}\n#kval-nok .sd a.it .n{margin-left:auto;font-size:13px;font-weight:500;color:var(--mut)}\n#kval-nok .sd .sp{flex:1;min-height:24px}\n#kval-nok .sd a.hub{display:block;padding:8px 12px;font-size:13px;color:var(--mut);text-decoration:none}\n#kval-nok .sd a.hub:hover{color:var(--navy)}\n#kval-nok .sd a.acc{display:flex;gap:12px;align-items:center;padding:12px;border-radius:12px;color:var(--mut);text-decoration:none;font-size:13px;line-height:1.4}\n#kval-nok .sd a.acc:hover{background:var(--bg)}\n#kval-nok .sd a.acc b{display:block;font-weight:500;color:var(--ink2)}\n#kval-nok .ct{width:100%;max-width:944px;margin:0 auto;padding:56px 72px 72px}\n#kval-nok .tb{display:none}\n#kval-nok .sh.focus{grid-template-columns:minmax(0,1fr)}\n#kval-nok .sh.focus .sd{display:none}\n#kval-nok .sh.focus .ct{max-width:820px;padding-top:24px}\n#kval-nok h1{font-size:32px;line-height:1.2;font-weight:600;margin:0 0 12px;color:var(--ink);text-wrap:balance}\n#kval-nok h2{font-size:16px;font-weight:600;color:var(--ink);margin:32px 0 12px}\n#kval-nok p{margin:0 0 12px}\n#kval-nok .mut{color:var(--mut)}\n#kval-nok .small{font-size:14px}\n#kval-nok .mt{display:none}\n#kval-nok .back{display:inline-block;color:var(--mut);text-decoration:none;font-size:14px;padding:6px 0;margin-bottom:16px}\n#kval-nok .back:hover{color:var(--navy)}\n#kval-nok .btn{display:inline-block;border:1px solid var(--btn);background:var(--btn);color:#fff;border-radius:15px;padding:11px 22px;min-height:44px;font-weight:600;font-size:15px;text-decoration:none;text-align:center}\n#kval-nok .btn:hover{background:#123a5a}\n#kval-nok .btn.o{background:#fff;color:var(--navy);border-color:var(--line)}\n#kval-nok .btn.o:hover{border-color:var(--navy)}\n#kval-nok .btn.lg{padding:14px 32px;font-size:16px}\n#kval-nok .btn.sm{padding:8px 16px;min-height:38px;font-size:14px}\n#kval-nok .btn:disabled{opacity:.4;cursor:default}\n#kval-nok .row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}\n#kval-nok .card{background:#fff;border-radius:20px;padding:24px 26px}\n#kval-nok .card h3{font-size:16px;font-weight:600;margin:0 0 8px}\n#kval-nok .fc{background:#fff;border-radius:24px;padding:36px 44px;display:flex;flex-direction:column;gap:24px}\n#kval-nok .fc .hd b{display:block;font-size:16px;font-weight:600}\n#kval-nok .fc .hd span{font-size:13px;color:var(--mut)}\n#kval-nok .fc .num{display:flex;align-items:baseline;gap:12px;margin-top:-6px}\n#kval-nok .fc .num b{font-size:56px;line-height:1;font-weight:600;color:var(--navy);letter-spacing:-1px}\n#kval-nok .fc .num span{color:var(--mut)}\n#kval-nok .gb{position:relative;height:8px;border-radius:4px;background:var(--line)}\n#kval-nok .gb i{display:block;height:100%;border-radius:4px;background:var(--gold);transition:width .4s}\n#kval-nok .gb u{position:absolute;left:80%;top:-4px;width:2px;height:16px;border-radius:1px;background:var(--ink)}\n#kval-nok .gl{position:relative;height:18px;margin-top:10px;font-size:13px;color:var(--mut)}\n#kval-nok .gl span{position:absolute;left:80%;transform:translateX(-50%);white-space:nowrap}\n#kval-nok .fc .ft{display:flex;align-items:center;justify-content:space-between;gap:16px 24px;flex-wrap:wrap}\n#kval-nok .fc .ft p{margin:0;color:var(--ink2)}\n#kval-nok .fc .ft .bs{display:flex;gap:10px;flex-wrap:wrap}\n#kval-nok .fc .fp{margin:0;color:var(--ink2)}\n#kval-nok .tls{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:24px}\n#kval-nok .tl1{background:#fff;border-radius:20px;padding:24px 26px;display:flex;flex-direction:column;gap:10px;text-decoration:none;color:var(--ink)}\n#kval-nok a.tl1:hover{box-shadow:inset 0 0 0 1px var(--line)}\n#kval-nok .tl1 small{font-size:13px;color:var(--mut)}\n#kval-nok .tl1 b{font-size:32px;line-height:1;font-weight:600}\n#kval-nok .tl1 b.l{font-size:20px;line-height:32px;color:var(--navy)}\n#kval-nok .rc{background:#fff;border-radius:20px;padding:24px 26px 6px;margin-top:24px}\n#kval-nok .rc h2{margin:0 0 4px}\n#kval-nok .rc .r{display:flex;align-items:center;gap:16px;width:100%;padding:18px 0;border:0;border-top:1px solid #f0f0f3;background:none;text-align:left;color:var(--ink);text-decoration:none}\n#kval-nok .rc h2+.r{border-top:0}\n#kval-nok .rc .r .ic{width:36px;height:36px;border-radius:10px;background:var(--soft);color:var(--navy);display:flex;align-items:center;justify-content:center;flex:none}\n#kval-nok .rc .r .ic svg{width:18px;height:18px}\n#kval-nok .rc .r .tx{flex:1;display:flex;flex-direction:column;gap:3px}\n#kval-nok .rc .r .tx b{font-weight:600}\n#kval-nok .rc .r .tx small{font-size:13px;color:var(--mut)}\n#kval-nok .rc .r .ch{color:#aeaeb2;flex:none}\n#kval-nok .rc .r:hover .tx b{color:var(--navy)}\n#kval-nok .fn{max-width:640px;margin:32px 4px 0;font-size:13px;line-height:1.6;color:var(--mut)}\n#kval-nok .fh{display:flex;align-items:center;gap:20px;margin-bottom:48px}\n#kval-nok .fh .x{width:40px;height:40px;border-radius:20px;border:0;background:none;color:var(--mut);display:flex;align-items:center;justify-content:center;flex:none}\n#kval-nok .fh .x:hover{background:#fff;color:var(--ink)}\n#kval-nok .fh .pg{flex:1;display:flex;flex-direction:column;gap:10px}\n#kval-nok .fh .pg .t{display:flex;justify-content:space-between;gap:16px;font-size:13px;color:var(--mut)}\n#kval-nok .fh .pg .t span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n#kval-nok .fh .pg .t span:last-child{white-space:nowrap;flex:none}\n#kval-nok .ln{height:3px;border-radius:2px;background:var(--line)}\n#kval-nok .ln i{display:block;height:100%;border-radius:2px;background:var(--navy);transition:width .3s}\n#kval-nok .timer{font-weight:600;font-variant-numeric:tabular-nums;color:var(--ink)}\n#kval-nok .timer.low{color:var(--bad)}\n#kval-nok .meta{font-size:13px;color:var(--mut);margin-bottom:8px}\n#kval-nok .qt{font-size:20px;line-height:1.5;font-weight:500;margin:0 0 28px;white-space:pre-line;text-wrap:pretty}\n#kval-nok .qimg{display:block;max-width:100%;border-radius:12px;background:#fff;padding:8px;margin:0 0 24px}\n#kval-nok .opts{display:grid;gap:10px}\n#kval-nok .opt{display:flex;gap:16px;align-items:center;width:100%;text-align:left;border:1px solid var(--line);background:#fff;border-radius:16px;padding:16px 20px;min-height:56px;color:var(--ink)}\n#kval-nok .opt>i{width:24px;height:24px;flex:none;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:13px;color:#aeaeb2;border-radius:12px}\n#kval-nok .opt:hover:not([disabled]){border-color:var(--navy)}\n#kval-nok .opt.sel{border-color:var(--navy);box-shadow:inset 0 0 0 .5px var(--navy)}\n#kval-nok .opt.sel>i{color:var(--navy);font-weight:600}\n#kval-nok .opt.right{border-color:var(--navy);box-shadow:inset 0 0 0 .5px var(--navy)}\n#kval-nok .opt.right>i{background:var(--navy);color:#fff}\n#kval-nok .opt.wrong{border-color:var(--bad);box-shadow:inset 0 0 0 .5px var(--bad)}\n#kval-nok .opt.wrong>i{background:var(--bad);color:#fff}\n#kval-nok .opt.dim{color:#aeaeb2}\n#kval-nok .opt[disabled]{cursor:default}\n#kval-nok .ex{margin-top:28px;font-size:16px;line-height:1.6;color:var(--ink2)}\n#kval-nok .ex .tab{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px;white-space:pre;overflow-x:auto;display:block}\n#kval-nok .ex .v{font-weight:600}\n#kval-nok .ex .v.ok{color:var(--navy)}\n#kval-nok .ex .v.no{color:var(--bad)}\n#kval-nok .note{margin-top:14px;padding-left:14px;border-left:2px solid var(--line);font-size:14px;color:var(--mut)}\n#kval-nok .nxr{display:flex;justify-content:flex-end;gap:10px;margin-top:32px;flex-wrap:wrap}\n#kval-nok .keys{font-size:13px;color:var(--mut);margin-top:20px}\n#kval-nok .verdict{font-weight:600;margin-bottom:6px}\n#kval-nok .ok{color:var(--ok)}\n#kval-nok .no{color:var(--bad)}\n#kval-nok .navg{display:grid;grid-template-columns:repeat(auto-fill,minmax(36px,1fr));gap:4px;margin-top:40px}\n#kval-nok .navg button{border:1px solid var(--line);background:#fff;border-radius:8px;height:36px;font-size:12px;color:var(--mut);font-variant-numeric:tabular-nums}\n#kval-nok .navg button.ans{color:var(--navy);border-color:var(--navy)}\n#kval-nok .navg button.cur{background:var(--navy);color:#fff;border-color:var(--navy)}\n#kval-nok .navg button.flag{box-shadow:inset 0 -3px 0 var(--gold)}\n#kval-nok .mh{font-size:16px;font-weight:600;margin:32px 0 12px}\n#kval-nok .mods{background:#fff;border-radius:20px;padding:4px 24px}\n#kval-nok .chap{border-top:1px solid #f0f0f3;padding:16px 0}\n#kval-nok .mods>.chap:first-child{border-top:0}\n#kval-nok .chap .top{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 16px;align-items:center}\n#kval-nok .chap .nm{font-weight:600}\n#kval-nok .chap .info{font-size:13px;color:var(--mut);display:flex;gap:12px;flex-wrap:wrap;margin-top:6px;align-items:center}\n#kval-nok .chap .info .pb{width:90px;height:5px;border-radius:3px;background:var(--line);overflow:hidden;display:inline-block}\n#kval-nok .chap .info .pb i{display:block;height:100%;background:var(--gold)}\n#kval-nok .ex-w{background:var(--soft);color:var(--navy);border-radius:6px;padding:1px 8px;font-weight:500}\n#kval-nok .tog{background:none;border:0;color:var(--mut);font-size:13px;padding:6px 0;margin-top:6px}\n#kval-nok .tog:hover{color:var(--navy)}\n#kval-nok .tl{display:none;margin-top:6px}\n#kval-nok .chap.open .tl{display:block}\n#kval-nok .tl button{display:flex;width:100%;gap:12px;align-items:center;text-align:left;background:none;border:0;border-top:1px solid #f0f0f3;padding:10px 0 10px 16px;font-size:15px}\n#kval-nok .tl button:hover span:first-child{color:var(--navy)}\n#kval-nok .tl .c{margin-left:auto;font-size:13px;color:var(--mut);white-space:nowrap}\n#kval-nok .sbox{display:flex;gap:8px;margin:16px 0 8px}\n#kval-nok .sbox input{flex:1}\n#kval-nok input.ans,#kval-nok input.search{border:1px solid var(--line);border-radius:12px;padding:11px 14px;font-size:17px;background:#fff;min-height:46px}\n#kval-nok input.ans{width:220px}\n#kval-nok input.search{width:100%}\n#kval-nok input.ans:focus,#kval-nok input.search:focus{border-color:var(--navy);outline:none}\n#kval-nok .chips{display:flex;gap:6px;flex-wrap:wrap;margin:20px 0 16px}\n#kval-nok .chip{border:1px solid var(--line);background:#fff;border-radius:999px;padding:7px 14px;font-size:14px;min-height:38px;color:var(--ink2)}\n#kval-nok .chip.on{border-color:var(--navy);color:var(--navy);font-weight:600}\n#kval-nok .rows{background:#fff;border-radius:20px;padding:4px 24px;margin-top:20px}\n#kval-nok .rows>*{display:flex;align-items:center;gap:16px;width:100%;text-align:left;border:0;border-top:1px solid #f0f0f3;background:none;padding:16px 0;text-decoration:none;color:inherit}\n#kval-nok .rows>*:first-child{border-top:0}\n#kval-nok .rows b{font-weight:500}\n#kval-nok .rows .ar{margin-left:auto;color:var(--mut);flex:none;font-size:14px;white-space:nowrap}\n#kval-nok .rows>*:hover b{color:var(--navy)}\n#kval-nok .task{font-size:18px;line-height:1.55}\n#kval-nok .task table{border-collapse:collapse;margin:12px 0;font-size:15px;background:#fff;border-radius:12px}\n#kval-nok .task td,#kval-nok .task th{border-bottom:1px solid var(--line);padding:6px 12px;text-align:right;font-weight:400}\n#kval-nok .task th{color:var(--mut)}\n#kval-nok .sol{margin-top:24px;font-size:15px;color:var(--ink2)}\n#kval-nok .sol p{margin:0 0 8px}\n#kval-nok .sol code{font-family:inherit;white-space:nowrap}\n#kval-nok .list>div{border-top:1px solid var(--line);padding:28px 0}\n#kval-nok .big{font-size:clamp(40px,8vw,56px);font-weight:600;line-height:1;color:var(--navy)}\n#kval-nok .big.pass{color:var(--ok)}\n#kval-nok .big.fail{color:var(--bad)}\n#kval-nok .res{display:flex;gap:40px;flex-wrap:wrap;margin:24px 0 28px}\n#kval-nok .res p{margin:6px 0 0;font-size:14px;color:var(--mut)}\n#kval-nok .br{display:grid;grid-template-columns:minmax(0,1fr) 90px;gap:4px 16px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line);font-size:15px}\n#kval-nok .br small{text-align:right;color:var(--mut)}\n#kval-nok .line{height:3px;background:var(--line);border-radius:2px;overflow:hidden}\n#kval-nok .line i{display:block;height:100%;background:var(--gold)}\n#kval-nok .sumrow{display:flex;gap:10px;flex-wrap:wrap;margin-top:8px}\n#kval-nok .info h3{font-size:16px;font-weight:600;margin:32px 0 12px}\n#kval-nok .fmt{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n#kval-nok .fmt>div{background:#fff;border-radius:20px;padding:20px 24px}\n#kval-nok .fmt b{display:block;font-size:16px;margin-bottom:8px}\n#kval-nok .fmt ul,#kval-nok .info ul{margin:0;padding-left:18px}\n#kval-nok .fmt li,#kval-nok .info li{margin:4px 0}\n#kval-nok .chks{background:#fff;border-radius:20px;padding:4px 24px}\n#kval-nok .chk{display:flex;gap:12px;align-items:flex-start;padding:14px 0;border-top:1px solid #f0f0f3;cursor:pointer}\n#kval-nok .chk:first-child{border-top:0}\n#kval-nok .chk span b{display:block;font-weight:600}\n#kval-nok .chk span small{color:var(--mut);font-size:14px}\n#kval-nok .chk input:checked+span b{text-decoration:line-through;color:var(--mut)}\n#kval-nok input[type=checkbox]{width:20px;height:20px;margin:2px 0 0;flex:none;accent-color:#19486e}\n#kval-nok .pl{background:#fff;border-radius:20px;padding:24px 26px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:16px;align-items:center}\n#kval-nok .pl label{font-size:13px;color:var(--mut)}\n#kval-nok .pl input{display:block;margin-top:6px;border:1px solid var(--line);border-radius:12px;padding:10px 12px;font-size:16px;min-height:44px}\n#kval-nok .pl .k{text-align:right}\n#kval-nok .pl .k b{font-size:32px;line-height:1;display:block}\n#kval-nok .pl .k small{color:var(--mut);font-size:13px}\n#kval-nok .pl p{grid-column:1/-1;margin:0;font-size:15px;color:var(--ink2)}\n#kval-nok .loader{padding:60px 0;color:var(--mut)}\n#kval-nok .hint{font-size:13px;color:var(--mut);margin:-12px 0 14px}\n#kval-nok .meta .of{color:var(--navy);font-weight:600}\n#kval-nok .opt.ck.sel>i{background:var(--navy);color:#fff}\n#kval-nok .opt.miss{border-style:dashed;border-color:var(--navy)}\n#kval-nok .opt.miss>i{color:var(--navy);border:1.5px solid var(--navy)}\n#kval-nok .opt.sq>i{border:1.5px solid #d1d1d6;color:var(--navy);font-weight:600;font-size:13px}\n#kval-nok .opt.sq.sel>i{background:var(--navy);border-color:var(--navy);color:#fff}\n#kval-nok .opt.sq.right>i{background:var(--navy);border-color:var(--navy);color:#fff}\n#kval-nok .opt.sq.wrong>i{background:var(--bad);border-color:var(--bad);color:#fff}\n#kval-nok .opt.sq.wrong{color:var(--ink)}\n#kval-nok .oa{display:flex;gap:10px;align-items:center}\n#kval-nok .oa span{color:var(--mut)}\n#kval-nok input.ans.okb{border-color:var(--navy);box-shadow:inset 0 0 0 .5px var(--navy)}\n#kval-nok input.ans.nob{border-color:var(--bad);box-shadow:inset 0 0 0 .5px var(--bad)}\n#kval-nok .mrr{background:#fff;border-radius:16px;padding:10px 20px;margin-bottom:12px}\n#kval-nok .mrr>div{display:flex;gap:12px;padding:6px 0;border-top:1px solid #f0f0f3}\n#kval-nok .mrr>div:first-child{border-top:0}\n#kval-nok .mrr b{color:var(--navy);width:20px;flex:none}\n#kval-nok .mrs{display:grid;gap:8px}\n#kval-nok .mr{display:flex;gap:12px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:14px;padding:10px 14px;flex-wrap:wrap}\n#kval-nok .mr .mn{width:22px;height:22px;border-radius:11px;background:var(--soft);color:var(--navy);font-size:12px;font-weight:600;display:flex;align-items:center;justify-content:center;flex:none}\n#kval-nok .mr .mx{flex:1;min-width:140px}\n#kval-nok .mr select{font:inherit;font-size:16px;border:1px solid var(--line);border-radius:10px;padding:8px 10px;background:#fff;min-width:70px;color:var(--ink)}\n#kval-nok .lv{display:flex;gap:2px;background:var(--bg);border-radius:10px;padding:3px;margin:-14px 12px 22px}\n#kval-nok .mt .lv{margin:12px 0 0;background:#e9e9ee}\n#kval-nok .lv button{flex:1;border:0;background:none;border-radius:8px;padding:7px 8px;font-size:13px;font-weight:500;color:var(--ink2)}\n#kval-nok .lv button.on{background:#fff;color:var(--navy);font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.08)}\n#kval-nok .mr.r-ok{border-color:var(--navy)}\n#kval-nok .mr.r-no{border-color:var(--bad)}\n#kval-nok .mr .cr{font-size:13px;color:var(--bad);font-weight:600}\n@media(hover:none){#kval-nok .keys{display:none}}\n@media(max-width:860px){#kval-nok .sh{grid-template-columns:minmax(0,1fr)}\n#kval-nok .sd{display:none}\n#kval-nok .ct{padding:32px 20px 112px}\n#kval-nok .sh.focus .ct{padding:16px 20px 48px}\n#kval-nok .tb{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));position:fixed;left:0;right:0;bottom:0;z-index:50;background:rgba(255,255,255,.97);border-top:1px solid var(--line);padding:6px 4px calc(8px + env(safe-area-inset-bottom))}\n#kval-nok .tb a{display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 0;font-size:10px;font-weight:500;color:var(--mut);text-decoration:none}\n#kval-nok .tb a.on{color:var(--navy);font-weight:600}\n#kval-nok .tb svg.i{width:24px;height:24px}\n#kval-nok .tb.off,#kval-nok .tb.hid{display:none}\n#kval-nok .mt{display:flex;flex-direction:column;gap:4px;padding:0 4px 18px}\n#kval-nok .mt b{font-size:24px;font-weight:700;color:var(--navy)}\n#kval-nok .mt span{font-size:13px;color:var(--mut)}\n#kval-nok h1{font-size:26px}\n#kval-nok .fc{padding:26px 24px;gap:20px}\n#kval-nok .fc .num b{font-size:48px}\n#kval-nok .fc .ft{flex-direction:column;align-items:stretch}\n#kval-nok .fc .ft .bs{flex-direction:column}\n#kval-nok .fc .ft .btn{width:100%}\n#kval-nok .tls{gap:10px;margin-top:14px}\n#kval-nok .tl1{padding:14px;border-radius:16px;gap:6px}\n#kval-nok .tl1 small{font-size:12px}\n#kval-nok .tl1 b{font-size:20px}\n#kval-nok .tl1 b.l{font-size:15px;line-height:20px}\n#kval-nok .tl1 small.s{display:none}\n#kval-nok .rc{padding:20px 20px 4px;margin-top:14px}\n#kval-nok .rc .r{padding:16px 0}\n#kval-nok .rc .r.x3{display:none}\n#kval-nok .dk{display:none}\n#kval-nok .fn{margin-top:20px}\n#kval-nok .fh{margin-bottom:28px;gap:12px}\n#kval-nok .qt{font-size:17px}\n#kval-nok .opt{padding:14px 16px;gap:12px}\n#kval-nok .nxr .btn{flex:1}\n#kval-nok .fmt,#kval-nok .pl{grid-template-columns:minmax(0,1fr)}\n#kval-nok .pl .k{text-align:left}\n#kval-nok .mods,#kval-nok .rows,#kval-nok .chks{padding:4px 18px}\n#kval-nok input.ans{width:100%}}\n@media(max-width:400px){#kval-nok .tls{grid-template-columns:repeat(3,minmax(0,1fr))}\n#kval-nok .tl1{padding:12px 10px}\n#kval-nok .tl1 b{font-size:18px}}\n@media(prefers-reduced-motion:reduce){#kval-nok .gb i,#kval-nok .ln i{transition:none}}\n#kval-nok{background:#f5f5f7;padding:0;text-align:left;font-family:Montserrat,\"Segoe UI\",Arial,sans-serif}\n#kval-nok h1,#kval-nok h2,#kval-nok p{letter-spacing:normal}"; document.head.appendChild(st);
document.getElementById('kval-nok').innerHTML = '<div class="loader">Загружаем тренажёр…</div>';
{
const ROOT = document.getElementById('kval-nok');
const $ = s => ROOT.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let L = 'ABCDE';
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
const CFGS = {"fc6": {"brand": "Тренажёр НОК", "letters": "АБВГДЕЖЗ", "demoFile": "fc-demo.json", "free": [[0, 0], [1, 0]], "freeTasks": ["cushion", "loan", "eff"], "exam": {"n": 40, "min": 90, "pass_": 30}, "product": "fc6", "storageKey": "kval-nok-fc6-v1", "title": "Финансовый консультант · 6 уровень", "short": "финансовому консультированию", "allText": "все 9 модулей курса, пробный экзамен и все практические задачи", "demoText": "входной тест, модуль 1 «Финансовый рынок и мониторинг конъюнктуры» и три типа практических задач", "demoHome": "Прогноз считается по всем 9 модулям и открывается по ключу доступа. Сейчас работает демо-версия: входной тест, модуль 1 и 3 типа практических задач.", "prac": {"n": 8, "min": 120, "title": "Пробная практика", "pass_": 8}, "info": {"qual": "Младший финансовый консультант", "code": "08.00800.01", "lvl": 6, "adm": "Высшее образование — бакалавриат и опыт работы в области финансового консультирования не менее 1 года (точные требования — в реестре квалификаций и у ЦОК).", "prac": "2 кейса, 120 минут; засчитывается только полностью верное решение"}, "modules": [{"t": "Входной тест", "chapters": [{"t": "Входной тест", "no": null, "exam": false, "topics": [{"t": "Все вопросы", "n": 20}]}]}, {"t": "Модули курса", "chapters": [{"t": "Финансовый рынок и мониторинг конъюнктуры", "no": 1, "topics": [{"t": "Официальные образцы", "n": 7}, {"t": "Расчётные задания", "n": 16}, {"t": "Тестовые задания", "n": 76}]}, {"t": "Финансовые продукты и услуги", "no": 2, "topics": [{"t": "Официальные образцы", "n": 3}, {"t": "Расчётные задания", "n": 8}, {"t": "Тестовые задания", "n": 94}]}, {"t": "Оформление сделок и сопровождение клиента", "no": 3, "topics": [{"t": "Официальные образцы", "n": 0}, {"t": "Расчётные задания", "n": 10}, {"t": "Тестовые задания", "n": 89}]}, {"t": "Регулирование и защита клиента", "no": 4, "topics": [{"t": "Официальные образцы", "n": 4}, {"t": "Расчётные задания", "n": 8}, {"t": "Тестовые задания", "n": 102}]}, {"t": "Налоги физических лиц", "no": 5, "topics": [{"t": "Официальные образцы", "n": 0}, {"t": "Расчётные задания", "n": 29}, {"t": "Тестовые задания", "n": 77}]}, {"t": "Финансовая математика и портфель", "no": 6, "topics": [{"t": "Официальные образцы", "n": 5}, {"t": "Расчётные задания", "n": 52}, {"t": "Тестовые задания", "n": 39}]}, {"t": "Работа с клиентом и финансовый план", "no": 7, "topics": [{"t": "Официальные образцы", "n": 1}, {"t": "Расчётные задания", "n": 20}, {"t": "Тестовые задания", "n": 78}]}, {"t": "Коммуникации и продажи", "no": 8, "topics": [{"t": "Официальные образцы", "n": 0}, {"t": "Расчётные задания", "n": 4}, {"t": "Тестовые задания", "n": 86}]}, {"t": "Практикум", "no": 9, "topics": [{"t": "Официальные образцы", "n": 0}, {"t": "Расчётные задания", "n": 53}, {"t": "Тестовые задания", "n": 34}]}]}], "total": 915}, "fc7": {"brand": "Тренажёр НОК", "letters": "АБВГДЕЖЗ", "demoFile": "fc-demo.json", "free": [[0, 0], [1, 0]], "freeTasks": ["cushion", "loan", "eff"], "exam": {"n": 40, "min": 90, "pass_": 30}, "product": "fc7", "storageKey": "kval-nok-fc7-v1", "title": "Финансовый консультант · 7 уровень", "short": "финансовому консультированию", "allText": "все 8 модулей курса, пробный экзамен и все практические задачи", "demoText": "входной тест, модуль 1 «Финансовый рынок и мониторинг конъюнктуры» и три типа практических задач", "demoHome": "Прогноз считается по всем 8 модулям и открывается по ключу доступа. Сейчас работает демо-версия: входной тест, модуль 1 и 3 типа практических задач.", "prac": {"n": 5, "min": 60, "title": "Пробная практика", "pass_": 5}, "info": {"qual": "Финансовый консультант", "code": "08.00800.02", "lvl": 7, "adm": "Высшее образование — специалитет или магистратура и опыт работы в области финансового консультирования не менее 2 лет (точные требования — в реестре квалификаций и у ЦОК).", "prac": "1 кейс, 60 минут; засчитывается только полностью верное решение"}, "modules": [{"t": "Входной тест", "chapters": [{"t": "Входной тест", "no": null, "exam": false, "topics": [{"t": "Все вопросы", "n": 20}]}]}, {"t": "Модули курса", "chapters": [{"t": "Финансовый рынок и мониторинг конъюнктуры", "no": 1, "topics": [{"t": "Официальные образцы", "n": 7}, {"t": "Расчётные задания", "n": 16}, {"t": "Тестовые задания", "n": 76}]}, {"t": "Финансовые продукты и услуги", "no": 2, "topics": [{"t": "Официальные образцы", "n": 3}, {"t": "Расчётные задания", "n": 8}, {"t": "Тестовые задания", "n": 94}]}, {"t": "Регулирование и защита клиента", "no": 4, "topics": [{"t": "Официальные образцы", "n": 4}, {"t": "Расчётные задания", "n": 8}, {"t": "Тестовые задания", "n": 102}]}, {"t": "Налоги физических лиц", "no": 5, "topics": [{"t": "Официальные образцы", "n": 0}, {"t": "Расчётные задания", "n": 29}, {"t": "Тестовые задания", "n": 77}]}, {"t": "Финансовая математика и портфель", "no": 6, "topics": [{"t": "Официальные образцы", "n": 5}, {"t": "Расчётные задания", "n": 52}, {"t": "Тестовые задания", "n": 39}]}, {"t": "Работа с клиентом и финансовый план", "no": 7, "topics": [{"t": "Официальные образцы", "n": 1}, {"t": "Расчётные задания", "n": 20}, {"t": "Тестовые задания", "n": 78}]}, {"t": "Коммуникации и продажи", "no": 8, "topics": [{"t": "Официальные образцы", "n": 0}, {"t": "Расчётные задания", "n": 4}, {"t": "Тестовые задания", "n": 86}]}, {"t": "Практикум", "no": 9, "topics": [{"t": "Официальные образцы", "n": 0}, {"t": "Расчётные задания", "n": 53}, {"t": "Тестовые задания", "n": 34}]}]}], "total": 816}};

const PSRC = ROOT.dataset.product || 'fc';
/* data-product="fc" — одна страница на оба уровня с переключателем; fc6 / fc7 — уровень зафиксирован */
const LVSW = PSRC === 'fc';
const PSEL = (() => { if (!LVSW) return PSRC; const u = new URLSearchParams(location.search).get('level'); let s = u === '7' ? 'fc7' : u === '6' ? 'fc6' : null; try { if (s) localStorage.setItem('kval-nok-fc-level', s); else s = localStorage.getItem('kval-nok-fc-level'); } catch (e) {} return s === 'fc7' ? 'fc7' : 'fc6'; })();
const CFG = CFGS[PSEL] || CFGS.fc6;
const mmss = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };

L = CFG.letters;
const KEY = CFG.storageKey;
let st = { done: {}, wrong: {}, hist: [], tdone: 0, tok: 0 };
try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s) st = Object.assign(st, s); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} schedulePush(); };

/* ---------- доступ по ключу и синхронизация прогресса (Yandex Cloud Function + YDB) ---------- */
const API = 'https://functions.yandexcloud.net/d4eapijusd13pd1u7fov';
const BUY = 'https://fsfrexams.ru/#rec488790972';
const DBASE = typeof BASE === 'undefined' ? '' : BASE;
const AKEY = 'kval-nok-access', DKEY = 'kval-nok-dev';
const PRODUCT = CFG.product;
const HUB = 'https://fsfrexams.ru/trenazhery-nok'; /* страница со всеми тренажёрами */ /* код тренажёра: один ключ может открывать несколько тренажёров */
let acc = { key: '', exp: 0, dev: 0, max: 0, at: 0 }, FULL = false, accErr = '';
try { acc = Object.assign(acc, JSON.parse(localStorage.getItem(AKEY) || '{}')); } catch (e) {}
let DEV = ''; try { DEV = localStorage.getItem(DKEY) || ''; } catch (e) {}
if (!DEV) { DEV = Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, '0')).join(''); try { localStorage.setItem(DKEY, DEV); } catch (e) {} }
const saveAcc = () => { try { localStorage.setItem(AKEY, JSON.stringify(acc)); } catch (e) {} };
const ERR = { bad_key: 'Ключ не найден. Проверьте, что он введён без ошибок.', disabled: 'Ключ отключён. Напишите нам: fsfr-exams@yandex.ru.',
  expired: 'Срок действия ключа закончился. Напишите нам, чтобы продлить доступ: fsfr-exams@yandex.ru.',
  device_limit: 'Ключ уже активирован на максимальном числе устройств. Напишите нам, и мы сбросим список устройств: fsfr-exams@yandex.ru.',
  no_product: 'Этот ключ не открывает тренажёр «' + CFG.title + '».' + (LVSW ? ' Если вы покупали курс для другого уровня, переключите уровень в меню тренажёра.' : '') + ' Если вы купили этот курс, напишите нам: fsfr-exams@yandex.ru.',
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
async function loadDemo(){ const r = await fetch(DBASE + CFG.demoFile); setQ(await r.json()); FULL = false; }
const lockIco = '<svg width="14" height="14" viewBox="0 0 24 24" style="vertical-align:-2px;margin-right:6px" fill="currentColor"><path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2zm-7-2a2 2 0 0 1 4 0v2h-4z"/></svg>';
const FREE_TASKS = CFG.freeTasks;
const locked = (mi, ci) => !FULL && !CFG.free.some(([a, b]) => a === mi && b === ci);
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
    <div class="card" style="margin-top:20px"><h3>Введите ключ доступа</h3><p class="small mut">Ключ выдаётся вместе с курсом подготовки к НОК. Он открывает ${CFG.allText}, а прогресс сохраняется на сервере и доступен на любом устройстве.</p>
    <div class="row"><input class="ans" id="kk" placeholder="KVAL-XXXX-XXXX-XXXX" autocomplete="off" style="text-transform:uppercase;width:300px"><button class="btn" id="go">Активировать</button></div>
    <p class="small ${accErr ? 'no' : 'mut'}" id="st" style="margin:12px 0 0">${esc(accErr)}</p></div>
    <div class="card" style="margin-top:12px"><h3>Ещё нет ключа?</h3><p class="small mut">Сейчас открыта демо-версия: ${CFG.demoText}.</p><a class="btn o" href="${BUY}" style="text-decoration:none;display:inline-block">Курс подготовки к НОК</a></div>`}`;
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
const chLabel = (mi, ci) => { const c = M[mi].chapters[ci]; return c.no != null ? `Модуль ${c.no}` : c.t; };
const chName = (mi, ci) => { const c = M[mi].chapters[ci]; return c.no != null ? `Модуль ${c.no}. ${c.t}` : c.t; };
const modTitle = q => chLabel(q.m[0], q.m[1]) + '. ' + chOf(q).t;
/* Распределение 80 вопросов экзамена по разделам — по спецификации оценочного средства квалификации */
const inCh = (q, mi, ci) => q.m[0]===mi && q.m[1]===ci;
let EXAM = [];
let EXW = {};
/* Распределение заданий пробного экзамена: по модулям пропорционально числу вопросов (метод наибольших остатков) */
function calcW(){ EXW = {}; EXAM = []; const X = CFG.exam;
  const ch = M.flatMap((m,mi)=>m.chapters.map((c,ci)=>({mi,ci,ex:c.exam!==false,n:c.topics.reduce((s,t)=>s+(t.n||0),0)})));
  TOTAL = ch.reduce((s,c)=>s+c.n,0);
  const ex = ch.filter(c=>c.ex), sum = ex.reduce((s,c)=>s+c.n,0);
  ex.forEach(c=>{ c.raw = X.n*c.n/sum; c.k = Math.floor(c.raw); });
  let rest = X.n - ex.reduce((s,c)=>s+c.k,0); ex.slice().sort((a,b)=>(b.raw-b.k)-(a.raw-a.k)).forEach(c=>{ if(rest>0){ c.k++; rest--; } });
  ex.forEach(c=>{ EXW[c.mi+'.'+c.ci] = c.k; EXAM.push([c.k, q=>inCh(q,c.mi,c.ci)]); }); }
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
 {id:'cushion', cat:'Личные финансы', name:'Финансовая подушка безопасности', f(){
   const h = step(15000,60000,1000), fd = step(15000,45000,1000), tr = step(3000,12000,500), cr = pick([0,0,8000,12000,15000,20000]), ot = step(5000,25000,1000), mo = pick([3,4,6]);
   const ex = h+fd+tr+cr+ot, inc = ex+step(15000,90000,5000), a = ex*mo, parts = [h,fd,tr,cr,ot].filter(Boolean);
   return {text:`Ежемесячный доход семьи после уплаты налогов — ${nf0(inc)} ₽. Обязательные ежемесячные расходы: жильё и коммунальные платежи — ${nf0(h)} ₽, питание — ${nf0(fd)} ₽, транспорт — ${nf0(tr)} ₽${cr?`, платёж по кредиту — ${nf0(cr)} ₽`:''}, прочие обязательные расходы — ${nf0(ot)} ₽. Консультант рекомендует резерв на ${mo} ${plural(mo,'месяц','месяца','месяцев')} обязательных расходов. Рассчитайте размер финансовой подушки безопасности.`, ans:a, unit:'₽', d:0, tol:1,
   sol:`<p>Подушка считается от обязательных расходов, а не от дохода. Расходы в месяц: <code>${parts.map(nf0).join(' + ')} = ${nf0(ex)} ₽</code>.</p><p><code>${nf0(ex)} × ${mo}</code> = <b>${nf0(a)} ₽</b></p>`};}},
 {id:'loan', cat:'Личные финансы', name:'Аннуитетный платёж по кредиту', f(){
   const S = step(300000,5000000,50000), r = step(10,30,.5)/100, yrs = pick([1,2,3,5,7,10]), N = yrs*12, i = r/12, a = S*i/(1-(1+i)**-N);
   return {text:`Клиент берёт кредит ${nf0(S)} ₽ на ${yrs} ${plural(yrs,'год','года','лет')} под ${n(r*100)}% годовых с ежемесячными аннуитетными платежами. Рассчитайте ежемесячный платёж. Ответ в рублях с точностью до копеек.`, ans:a, unit:'₽', d:2, tol:1,
   sol:`<p>Месячная ставка <code>i = ${n(r*100)}% / 12 = ${n(i,6)}</code>, число платежей <code>n = ${N}</code>.</p><p><code>A = S × i / (1 − (1 + i)<sup>−n</sup>) = ${nf0(S)} × ${n(i,6)} / (1 − ${n(1+i,6)}<sup>−${N}</sup>)</code> = <b>${nf(a)} ₽</b></p><p>Переплата за весь срок: <code>${nf(a)} × ${N} − ${nf0(S)} = ${nf(a*N-S)} ₽</code>.</p>`};}},
 {id:'fvann', cat:'Личные финансы', name:'Накопления регулярными взносами', f(){
   const C = step(5000,50000,1000), r = step(6,16,.5)/100, yrs = ri(3,20), N = yrs*12, i = r/12, k = ((1+i)**N-1)/i, a = C*k;
   return {text:`Клиент в конце каждого месяца вносит на накопительный счёт ${nf0(C)} ₽. Доходность — ${n(r*100)}% годовых с ежемесячной капитализацией. Какая сумма накопится через ${yrs} ${plural(yrs,'год','года','лет')}? Налоги не учитывайте, ответ в целых рублях.`, ans:a, unit:'₽', d:0, tol:1,
   sol:`<p>Будущая стоимость ренты: <code>FV = C × ((1 + i)<sup>n</sup> − 1) / i</code>, где <code>i = ${n(r*100)}% / 12 = ${n(i,6)}</code>, <code>n = ${N}</code>.</p><p><code>${nf0(C)} × (${n(1+i,6)}<sup>${N}</sup> − 1) / ${n(i,6)} = ${nf0(C)} × ${n(k,4)}</code> = <b>${nf0(a)} ₽</b></p><p>Из них взносы — ${nf0(C*N)} ₽, доход — ${nf0(a-C*N)} ₽.</p>`};}},
 {id:'goal', cat:'Личные финансы', name:'Срок достижения цели', f(){
   for (;;) {
     const FV = step(1000000,6000000,100000), S0 = step(0,FV*.4,50000), C = step(20000,120000,5000), r = step(6,16,.5)/100, i = r/12;
     const x = (FV*i+C)/(S0*i+C), N = Math.log(x)/Math.log(1+i), a = N/12;
     if (a < .7 || a > 12) continue;
     return {text:`Клиенту нужно накопить ${nf0(FV)} ₽ на первоначальный взнос по ипотеке. Сейчас у него ${S0?nf0(S0)+' ₽':'нет накоплений'}, и он готов в конце каждого месяца откладывать ${nf0(C)} ₽. Доходность накоплений — ${n(r*100)}% годовых с ежемесячной капитализацией. Через сколько лет клиент достигнет цели? Налоги не учитывайте, ответ с точностью до десятых.`, ans:a, unit:'лет', d:1, tol:.051,
     sol:`<p>Условие: <code>S<sub>0</sub>(1 + i)<sup>n</sup> + C × ((1 + i)<sup>n</sup> − 1) / i = FV</code>, где <code>i = ${n(r*100)}% / 12 = ${n(i,6)}</code>.</p><p>Отсюда <code>(1 + i)<sup>n</sup> = (FV × i + C) / (S<sub>0</sub> × i + C) = ${n(x,6)}</code> и <code>n = ln ${n(x,6)} / ln ${n(1+i,6)} = ${nf(N)}</code> мес.</p><p><code>${nf(N)} / 12</code> ≈ <b>${nf(a,1)} года</b></p>`};
   }}},
 {id:'passive', cat:'Личные финансы', name:'Капитал для пассивного дохода', f(){
   const I = step(50000,300000,5000), s = step(3,8,.5)/100, K = I*12/s, a = K/1e6;
   return {text:`Клиент хочет получать пассивный доход ${nf0(I)} ₽ в месяц, не уменьшая капитал. Реальная (сверх инфляции) доходность консервативного портфеля — ${n(s*100)}% годовых. Какой капитал для этого нужен? Налоги не учитывайте, ответ в млн ₽ с точностью до сотых.`, ans:a, unit:'млн ₽', d:2, tol:.006,
   sol:`<p>Годовой доход должен покрываться доходностью капитала: <code>K = I × 12 / r</code>.</p><p><code>${nf0(I)} × 12 / ${n(s)} = ${nf0(K)} ₽</code> ≈ <b>${nf(a)} млн ₽</b></p>`};}},
 {id:'rent', cat:'Личные финансы', name:'Доходность сдачи квартиры в аренду', f(){
   const P = step(5,25,.5), R = step(25,120,1)*1000, E = step(30,150,5)*1000, tax = pick([0,4,6,13]), g = R*12, tv = g*tax/100, net = g-E-tv, a = net/(P*1e6)*100;
   return {text:`Квартира куплена за ${n(P)} млн ₽ и сдаётся за ${nf0(R)} ₽ в месяц. Годовые расходы собственника (налог на имущество, ремонт, страховка) — ${nf0(E)} ₽.${tax?` С арендной платы уплачивается налог по ставке ${tax}%.`:' Налог с арендной платы не учитывайте.'} Рассчитайте годовую чистую доходность вложений в квартиру. Ответ в процентах с точностью до сотых.`, ans:a, unit:'%', d:2, tol:.011,
   sol:`<p>Арендная плата за год: <code>${nf0(R)} × 12 = ${nf0(g)} ₽</code>.${tax?` Налог: <code>${nf0(g)} × ${tax}% = ${nf0(tv)} ₽</code>.`:''}</p><p>Чистый доход: <code>${nf0(g)} − ${nf0(E)}${tax?` − ${nf0(tv)}`:''} = ${nf0(net)} ₽</code>.</p><p><code>${nf0(net)} / ${nf0(P*1e6)}</code> = <b>${nf(a)}%</b></p>`};}},
 {id:'real', cat:'Личные финансы', name:'Реальная доходность', f(){
   const r = step(8,22,.5), pi = step(4,12,.5), a = ((1+r/100)/(1+pi/100)-1)*100;
   return {text:`Номинальная доходность вклада — ${n(r)}% годовых, инфляция за год — ${n(pi)}%. Рассчитайте реальную доходность по точной формуле Фишера. Налоги не учитывайте.`, ans:a, unit:'%', d:2, tol:.011,
   sol:`<p><code>r<sub>реал</sub> = (1 + r) / (1 + π) − 1 = ${n(1+r/100)} / ${n(1+pi/100)} − 1</code> = <b>${nf(a)}%</b></p><p>Приближённая формула даёт ${n(r)} − ${n(pi)} = ${n(r-pi)}% — на экзамене смотрите, какой способ требуется в задании.</p>`};}},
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
 {id:'npv', cat:'Инвестиционные решения', name:'Чистая приведённая стоимость (NPV)', f(){
   const cf = flows(), r = step(8,20,1)/100, a = cf.reduce((s,c,t)=>s+c/(1+r)**t,0);
   return {text:`Денежные потоки проекта по годам (млн ₽):${cfTable(cf)}Ставка дисконтирования — ${n(r*100)}% годовых. Рассчитайте NPV проекта (млн ₽).`, ans:a, unit:'млн ₽', d:2, tol:.05,
   sol:`<p><code>NPV = Σ CF<sub>t</sub> / (1 + r)<sup>t</sup></code></p><p><code>${cf.map((c,t)=>t?`${n(c)}/${n(1+r)}<sup>${t}</sup>`:n(c)).join(' + ').replace(/\+ -/g,'− ')}</code></p><p><code>= ${cf.map((c,t)=>nf(c/(1+r)**t)).join(' + ').replace(/\+ -/g,'− ')}</code> = <b>${nf(a)} млн ₽</b></p>`};}},
 {id:'irr', cat:'Инвестиционные решения', name:'Внутренняя норма доходности (IRR)', f(){
   const cf = flows(), a = irr(cf)*100;
   return {text:`Денежные потоки проекта по годам (млн ₽):${cfTable(cf)}Рассчитайте внутреннюю норму доходности (IRR) проекта.`, ans:a, unit:'%', d:2, tol:.05,
   sol:`<p>IRR — ставка, при которой NPV = 0: <code>Σ CF<sub>t</sub> / (1 + IRR)<sup>t</sup> = 0</code>. На экзамене её находят подбором или функцией ВСД (IRR) в Excel.</p><p>Проверка: при ставке ${nf(a)}% NPV = ${nf(cf.reduce((s,c,t)=>s+c/(1+a/100)**t,0),4)}. Ответ: <b>${nf(a)}%</b></p>`};}},
 {id:'pb', cat:'Инвестиционные решения', name:'Срок окупаемости', f(){
   const cf = flows(); let cum = cf[0], k = 0; while (cum + cf[k+1] < 0) { k++; cum += cf[k]; } const a = k + (-cum)/cf[k+1];
   let acc = cf[0]; const rows = cf.slice(1).map((c,i)=>{acc+=c;return `год ${i+1}: ${nf(acc)}`;}).join('; ');
   return {text:`Денежные потоки проекта по годам (млн ₽):${cfTable(cf)}Определите простой (недисконтированный) срок окупаемости проекта в годах.`, ans:a, unit:'лет', d:2, tol:.011,
   sol:`<p>Накопленный поток: ${rows}.</p><p>Окупаемость наступает в году ${k+1}: <code>${k} + ${nf(-cum)} / ${n(cf[k+1])}</code> = <b>${nf(a)} года</b></p>`};}},
 {id:'annE', cat:'Риск и портфель', name:'Годовая доходность (эффективный процент)', f(){
   const PV = step(10,50,1), FV = Math.round(PV*rnd(1.02,1.2)*10)/10, dd = step(60,300,10), a = ((FV/PV)**(365/dd)-1)*100;
   return {text:`Менеджер управлял портфелем ${dd} дней. В начале периода в портфель инвестировали ${n(PV)} млн ₽, в конце его стоимость составила ${n(FV)} млн ₽. Определите доходность управления в расчёте на год на основе эффективного (сложного) процента (год — 365 дней).`, ans:a, unit:'%', d:2, tol:.02,
   sol:`<p>Доходность за период: <code>${n(FV)} / ${n(PV)} − 1 = ${n(FV/PV-1,6)}</code>. Период повторяется за год 365/${dd} = ${n(365/dd,4)} раза.</p><p><code>r<sub>эф</sub> = (FV/PV)<sup>365/t</sup> − 1 = ${n(FV/PV,6)}<sup>${n(365/dd,4)}</sup> − 1</code> → <b>${nf(a)}%</b></p>`};}},
 {id:'twr', cat:'Риск и портфель', name:'Доходность с вводом и выводом средств', f(){
   const V0 = step(10,30,1), g = () => rnd(-.05,.25), r1 = x => Math.round(x*10)/10;
   const E1 = r1(V0*(1+g())), c1 = pick([-3,-2,-1,1,2,3]), E2 = r1((E1+c1)*(1+g())), c2 = pick([-3,-2,-1,1,2,3]), E3 = r1((E2+c2)*(1+g()));
   const p = E1/V0*E2/(E1+c1)*E3/(E2+c2), a = (p**(1/3)-1)*100, s = x => x>0?`внесли ${n(x)} млн ₽`:`изъяли ${n(-x)} млн ₽`;
   return {text:`Менеджер управлял портфелем три года. В начале первого года в портфель инвестировали ${n(V0)} млн ₽, в конце года его стоимость составила ${n(E1)} млн ₽. В начале второго года ${s(c1)}; в конце года стоимость составила ${n(E2)} млн ₽. В начале третьего года ${s(c2)}; в конце года стоимость составила ${n(E3)} млн ₽. Определите среднегодовую доходность управления на основе сложного процента.`, ans:a, unit:'%', d:2, tol:.02,
   sol:`<p>Доходность считается по каждому году отдельно, чтобы ввод и вывод средств не искажали результат:</p><p><code>${n(E1)}/${n(V0)} × ${n(E2)}/(${n(E1)} ${c1>0?'+':'−'} ${Math.abs(c1)}) × ${n(E3)}/(${n(E2)} ${c2>0?'+':'−'} ${Math.abs(c2)}) = ${n(p,6)}</code></p><p>Среднегодовая: <code>${n(p,6)}<sup>1/3</sup> − 1</code> → <b>${nf(a)}%</b></p>`};}},
 {id:'sharpe', cat:'Риск и портфель', name:'Коэффициент Шарпа', f(){
   const R = step(8,30,.5), rf = step(4,16,.5), sg = step(4,25,.5), a = (R-rf)/sg;
   return {text:`Среднегодовая доходность портфеля — ${n(R)}%, стандартное отклонение доходности — ${n(sg)}%, безрисковая ставка — ${n(rf)}% годовых. Рассчитайте коэффициент Шарпа.`, ans:a, unit:'', d:2, tol:.011,
   sol:`<p><code>Sharpe = (R<sub>p</sub> − r<sub>f</sub>) / σ<sub>p</sub> = (${n(R)} − ${n(rf)}) / ${n(sg)}</code> = <b>${nf(a)}</b></p>`};}},
 {id:'er', cat:'Риск и портфель', name:'Ожидаемая доходность по сценариям', f(){
   const P = pick([[.2,.5,.3],[.3,.4,.3],[.25,.5,.25],[.1,.6,.3],[.2,.3,.5]]), A = [0,0,0].map(()=>step(-10,40,5)), B = [0,0,0].map(()=>step(-10,40,5)), w = step(.2,.8,.1);
   const EA = P.reduce((s,p,i)=>s+p*A[i],0), EB = P.reduce((s,p,i)=>s+p*B[i],0), a = w*EA+(1-w)*EB;
   return {text:`Прогноз доходности акций A и B по сценариям:<table><tr><th>Сценарий</th><th>Вероятность</th><th>A</th><th>B</th></tr>${P.map((p,i)=>`<tr><td>${i+1}</td><td>${n(p)}</td><td>${A[i]}%</td><td>${B[i]}%</td></tr>`).join('')}</table>Доли акций в портфеле: A — ${n(w*100)}%, B — ${n((1-w)*100)}%. Определите ожидаемую доходность портфеля.`, ans:a, unit:'%', d:2, tol:.011,
   sol:`<p><code>E(A) = ${P.map((p,i)=>`${n(p)}×${A[i]}`).join(' + ')} = ${n(EA)}%</code></p><p><code>E(B) = ${P.map((p,i)=>`${n(p)}×${B[i]}`).join(' + ')} = ${n(EB)}%</code></p><p><code>E(P) = ${n(w)}×${n(EA)} + ${n(1-w)}×${n(EB)}</code> = <b>${nf(a)}%</b></p>`};}},
 {id:'sigma', cat:'Риск и портфель', name:'Риск портфеля из двух активов', f(){
   const w = step(.2,.8,.1), sa = step(10,35,1), sb = step(5,30,1), rho = step(-.5,.9,.1), v = w*w*sa*sa+(1-w)*(1-w)*sb*sb+2*w*(1-w)*rho*sa*sb, a = Math.sqrt(v);
   return {text:`Портфель состоит из двух активов: доля актива A — ${n(w*100)}%, актива B — ${n((1-w)*100)}%. Стандартное отклонение доходности A — ${sa}%, B — ${sb}%, коэффициент корреляции доходностей — ${n(rho)}. Найдите стандартное отклонение доходности портфеля.`, ans:a, unit:'%', d:2, tol:.011,
   sol:`<p><code>σ<sub>p</sub> = √(w<sub>A</sub>²σ<sub>A</sub>² + w<sub>B</sub>²σ<sub>B</sub>² + 2w<sub>A</sub>w<sub>B</sub>ρσ<sub>A</sub>σ<sub>B</sub>)</code></p><p><code>√(${n(w)}²×${sa}² + ${n(1-w)}²×${sb}² + 2×${n(w)}×${n(1-w)}×${n(rho)}×${sa}×${sb}) = √${n(v)}</code> = <b>${nf(a)}%</b></p>`};}},
 {id:'corr', cat:'Риск и портфель', name:'Коэффициент корреляции доходностей', f(){
   for (;;) {
     const A = [0,0,0,0,0].map(()=>step(-8,24,1)), b = rnd(-1,1.6), B = A.map(x=>Math.round(x*b+rnd(-7,7)));
     const ma = A.reduce((s,x)=>s+x,0)/5, mb = B.reduce((s,x)=>s+x,0)/5, da = A.map(x=>x-ma), db = B.map(x=>x-mb);
     const sab = da.reduce((s,x,i)=>s+x*db[i],0), saa = da.reduce((s,x)=>s+x*x,0), sbb = db.reduce((s,x)=>s+x*x,0);
     if (!saa || !sbb) continue; const a = sab/Math.sqrt(saa*sbb); if (Math.abs(a) > .985) continue;
     return {text:`Доходность двух активов по годам, %:<table><tr><th>Год</th>${A.map((_,i)=>`<th>${i+1}</th>`).join('')}</tr><tr><th>A</th>${A.map(x=>`<td>${x}</td>`).join('')}</tr><tr><th>B</th>${B.map(x=>`<td>${x}</td>`).join('')}</tr></table>Рассчитайте коэффициент корреляции доходностей активов A и B. Ответ с точностью до сотых.`, ans:a, unit:'', d:2, tol:.006,
     sol:`<p>Средние: <code>Ā = ${n(ma)}</code>, <code>B̄ = ${n(mb)}</code>.</p><p><code>Σ(A − Ā)(B − B̄) = ${n(sab)}</code>, <code>Σ(A − Ā)² = ${n(saa)}</code>, <code>Σ(B − B̄)² = ${n(sbb)}</code>.</p><p><code>ρ = ${n(sab)} / √(${n(saa)} × ${n(sbb)})</code> = <b>${nf(a)}</b>. В Excel — функция КОРРЕЛ.</p>`};
   }}},
 {id:'ret2', cat:'Риск и портфель', name:'Доходность актива по доходности портфеля', f(){
   const w = step(.2,.8,.1), RA = step(-5,25,.5), RB0 = step(-5,25,.5), Rp = Math.round((w*RA+(1-w)*RB0)*100)/100, a = (Rp-w*RA)/(1-w);
   return {text:`Портфель состоит из двух активов: доля актива A — ${n(w*100)}%, актива B — ${n((1-w)*100)}%. За год доходность портфеля составила ${n(Rp)}%, доходность актива A — ${n(RA)}%. Определите доходность актива B.`, ans:a, unit:'%', d:2, tol:.011,
   sol:`<p>Доходность портфеля — средневзвешенная: <code>R<sub>p</sub> = w<sub>A</sub>R<sub>A</sub> + w<sub>B</sub>R<sub>B</sub></code>, отсюда <code>R<sub>B</sub> = (R<sub>p</sub> − w<sub>A</sub>R<sub>A</sub>) / w<sub>B</sub></code>.</p><p><code>(${n(Rp)} − ${n(w)} × ${n(RA)}) / ${n(1-w)}</code> = <b>${nf(a)}%</b></p>`};}},
 {id:'var', cat:'Риск и портфель', name:'Value at Risk', f(){
   const V = step(10,50,5), s = step(2,8,1), t = pick([1,3,6,12]), c = pick([90,95,97.5,99]), z = Z[c], a = V*s/100*Math.sqrt(t)*z;
   return {text:`Портфель из одного актива стоит ${V} млн ₽. Стандартное отклонение доходности актива за месяц — ${s}%. Определите ${t===1?'одно':t===3?'трёх':t===6?'шести':'двенадцати'}месячный VaR с доверительной вероятностью ${n(c)}% (млн ₽).`, ans:a, unit:'млн ₽', d:2, tol:.011,
   sol:`<p><code>VaR = V × σ × √T × z</code>. Квантиль нормального распределения для ${n(c)}% — ${n(z)} (как в экзаменационной базе).</p><p><code>${V} × ${n(s/100)} × √${t} × ${n(z)}</code> = <b>${nf(a)} млн ₽</b></p>`};}},
 {id:'capm', cat:'Риск и портфель', name:'Модель CAPM', f(){
   const rf = step(4,15,.5), b = step(.4,1.8,.1), rm = rf+step(3,12,.5), a = rf+b*(rm-rf);
   return {text:`Безрисковая ставка — ${n(rf)}%, ожидаемая доходность рыночного портфеля — ${n(rm)}%, бета акции — ${n(b)}. Определите требуемую доходность акции по модели CAPM.`, ans:a, unit:'%', d:2, tol:.011,
   sol:`<p><code>E(R) = r<sub>f</sub> + β × (R<sub>m</sub> − r<sub>f</sub>) = ${n(rf)} + ${n(b)} × (${n(rm)} − ${n(rf)})</code> = <b>${nf(a)}%</b></p>`};}},
 {id:'price', cat:'Облигации, фонды, акции', name:'Цена облигации по доходности', f(){
   const c = step(5,15,.5)/100, y = step(6,18,.5)/100, N = ri(2,5), C = 1000*c; let pv = 0; for (let t=1;t<=N;t++) pv += C/(1+y)**t; pv += 1000/(1+y)**N;
   return {text:`Облигация номиналом 1 000 ₽ погашается через ${N} ${plural(N,'год','года','лет')}, купон ${n(c*100)}% выплачивается раз в год. Доходность к погашению — ${n(y*100)}% годовых. Определите справедливую цену облигации (₽).`, ans:pv, unit:'₽', d:2, tol:.06,
   sol:`<p>Цена — сумма дисконтированных купонов и номинала: <code>P = Σ C/(1+y)<sup>t</sup> + N/(1+y)<sup>n</sup></code>, купон C = ${nf(C)} ₽.</p><p><code>${Array.from({length:N},(_,i)=>`${n(C)}/${n(1+y)}<sup>${i+1}</sup>`).join(' + ')} + 1000/${n(1+y)}<sup>${N}</sup></code> = <b>${nf(pv)} ₽</b></p>`};}},
 {id:'cy', cat:'Облигации, фонды, акции', name:'Текущая доходность', f(){
   const c = step(5,16,.5), p = step(85,110,.5), a = c/p*100;
   return {text:`Облигация с купоном ${n(c)}% годовых от номинала торгуется по цене ${n(p)}% от номинала. Определите текущую доходность облигации.`, ans:a, unit:'%', d:2, tol:.011,
   sol:`<p><code>Текущая доходность = годовой купон / цена = ${n(c)} / ${n(p)}</code> = <b>${nf(a)}%</b></p>`};}},
 {id:'pif', cat:'Облигации, фонды, акции', name:'Цена погашения пая', f(){
   const A = step(20,200,5), Lb = step(1,A/5,.5), U = step(10000,200000,5000), sk = pick([0,1,1.5,2,3]), v = (A-Lb)*1e6/U, a = v*(1-sk/100);
   return {text:`Стоимость активов открытого ПИФа — ${A} млн ₽, обязательства — ${n(Lb)} млн ₽, в обращении ${nf0(U)} паёв. Скидка при погашении — ${n(sk)}% расчётной стоимости пая. Рассчитайте цену погашения пая.`, ans:a, unit:'₽', d:2, tol:.011,
   sol:`<p>Расчётная стоимость пая: <code>(${A} − ${n(Lb)}) млн / ${nf0(U)} = ${nf(v)} ₽</code>.</p><p>Цена погашения: <code>${nf(v)} × (1 − ${n(sk/100)})</code> = <b>${nf(a)} ₽</b></p>`};}},
 {id:'pe', cat:'Облигации, фонды, акции', name:'Прибыль на акцию и P/E', f(){
   const NP = step(50,900,10), PD = step(0,NP/4,5), S = step(1,20,1), P = step(20,400,1), eps = (NP-PD)/S, a = P/eps;
   return {text:`Чистая прибыль компании — ${NP} млн ₽, из неё на дивиденды по привилегированным акциям направлено ${PD} млн ₽. В обращении ${S} млн обыкновенных акций, рыночная цена обыкновенной акции — ${P} ₽. Рассчитайте коэффициент P/E.`, ans:a, unit:'', d:2, tol:.011,
   sol:`<p>EPS: <code>(${NP} − ${PD}) / ${S} = ${nf(eps,4)} ₽</code> на акцию.</p><p><code>P/E = ${P} / ${nf(eps,4)}</code> = <b>${nf(a)}</b></p>`};}},
 {id:'ndfl', cat:'Налоги', name:'НДФЛ по сделкам с акциями', f(){
   const q = step(100,3000,100), p1 = step(50,500,1), p2 = Math.round(p1*rnd(1.05,1.6)), c = pick([.03,.05,.1]), b = q*p1, s = q*p2, cb = Math.round(b*c)/100, cs = Math.round(s*c)/100, fr = s-b-cb-cs, a = Math.round(fr*.13);
   return {text:`Клиент — налоговый резидент РФ — купил на бирже ${nf0(q)} акций по ${p1} ₽ и в том же году продал их по ${p2} ₽. Комиссия брокера — ${n(c)}% от суммы каждой сделки. Других операций и доходов от ценных бумаг в году не было. Какую сумму НДФЛ удержит брокер? Ответ в целых рублях.`, ans:a, unit:'₽', d:0, tol:1,
   sol:`<p>Доход: <code>${nf0(q)} × ${p2} = ${nf0(s)} ₽</code>. Расходы: покупка <code>${nf0(b)} ₽</code> и комиссии <code>${nf(cb)} + ${nf(cs)} ₽</code>.</p><p>Финансовый результат: <code>${nf0(s)} − ${nf0(b)} − ${nf(cb)} − ${nf(cs)} = ${nf(fr)} ₽</code> — меньше 2,4 млн ₽, ставка 13%.</p><p><code>${nf(fr)} × 13%</code> = <b>${nf0(a)} ₽</b> (НДФЛ округляется до полных рублей)</p>`};}}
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
const NAV = [['home','Обзор','home','Обзор'],['topics','Темы курса','book','Темы'],['exam','Пробный экзамен','clock','Экзамен'],['tasks','Практические задачи','calc','Практика'],['errors','Мои ошибки','redo'],['info','Запись на экзамен','cal']];
ROOT.innerHTML = '<div class="nk-app"></div>'; const wrap = ROOT.firstChild;
wrap.innerHTML = '<div class="sh"><aside class="sd"></aside><div class="ct"><div class="loader">Загружаем тренажёр…</div></div></div><nav class="tb" aria-label="Разделы тренажёра"></nav>';
const shell = wrap.querySelector('.sh'), side = wrap.querySelector('.sd'), tabs = wrap.querySelector('.tb'), app = wrap.querySelector('.ct');
if ('IntersectionObserver' in window) new IntersectionObserver(es => tabs.classList.toggle('hid', !es[0].isIntersecting)).observe(shell);
const fdate = s => new Date(s * 1000).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
function setNav(v){
  const sv = {search:'topics','tasks-exam':'tasks'}[v] || v, tv = {errors:'more',info:'more',key:'more',search:'topics'}[v] || sv;
  const wrong = Object.keys(st.wrong).filter(k => byId[k]).length;
  side.innerHTML = `<a class="brand" href="#home"><b>${esc(CFG.brand)}</b><span>${esc(CFG.title)}</span></a>${LVSW?`<div class="lv" role="group" aria-label="Уровень квалификации">${['fc6','fc7'].map(p=>`<button data-lv="${p}" class="${p===PSEL?'on':''}" aria-pressed="${p===PSEL}">${p==='fc6'?'6 уровень':'7 уровень'}</button>`).join('')}</div>`:''}
  ${NAV.map(([id,t,i]) => `<a class="it ${sv===id?'on':''}" href="#${id}">${ic(i)}${t}${id==='errors'&&wrong?`<span class="n">${wrong}</span>`:''}</a>`).join('')}
  <div class="sp"></div>
  ${HUB?`<a class="hub" href="${HUB}">← Все тренажёры НОК</a>`:''}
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
wrap.addEventListener('click', e => { const b = e.target.closest('[data-lv]'); if (!b || b.dataset.lv === PSEL) return; try { localStorage.setItem('kval-nok-fc-level', b.dataset.lv); } catch (x) {} push(true); const u = new URL(location.href); u.searchParams.delete('level'); location.href = u.toString(); });
function route(){
  clearInterval(timerId); S.key = null; focus(false);
  let v = curView();
  if (!FULL && (v==='exam'||v==='tasks-exam')) { S.lockMsg = v==='exam' ? 'Пробный экзамен доступен по ключу доступа.' : 'Пробная практика доступна по ключу доступа.'; v = 'key'; }
  const views = {home, info, key: keyView, exam:examStart, topics, errors, search, tasks, 'tasks-exam':taskExamStart, more};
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
  const out = [], ans = Q.filter(q=>qid(q) in st.done), wrong = Object.keys(st.wrong).filter(k=>byId[k]).length, ts = st.tstat || {}, X = CFG.exam;
  let chItem = null;
  const entry = Q.filter(q=>q.m[0]===0), entryDone = entry.filter(q=>qid(q) in st.done).length;
  if (!ans.length) chItem = entry.length ? { ic:'book', t:'Пройти входной тест', s:`${entry.length} ${plural(entry.length,'вопрос','вопроса','вопросов')} по всем темам — покажет, с чего начать`, c:'0.0' } : null;
  else {
    const loss = chapters().filter(c=>c.qs.length && !locked(c.mi,c.ci) && M[c.mi].chapters[c.ci].exam!==false).map(c=>{ const a=c.qs.filter(q=>qid(q) in st.done), r=a.filter(q=>st.done[qid(q)]===1).length, ac=a.length?r/a.length:0;
      return { c, n:a.length, ac, l:(EXW[c.mi+'.'+c.ci]||1)*(1-ac) }; }).filter(x=>x.ac<1 || x.n<x.c.qs.length).sort((a,b)=>b.l-a.l);
    const x = loss[0];
    if (x) { const k = Math.max(1,Math.round(EXW[x.c.mi+'.'+x.c.ci]||0));
      chItem = x.n ? { ic:'book', t:`Подтянуть: ${esc(chLabel(x.c.mi,x.c.ci).toLowerCase())}`, s:`${esc(x.c.t)} · ${Math.round(x.ac*100)}% верных<span class="dk"> — здесь теряется больше всего баллов</span>`, c:x.c.mi+'.'+x.c.ci }
      : { ic:'book', t:`Начать: ${esc(chLabel(x.c.mi,x.c.ci).toLowerCase())}`, s:`${esc(x.c.t)}<span class="dk"> · на экзамене ≈ ${k} ${plural(k,'вопрос','вопроса','вопросов')}</span>`, c:x.c.mi+'.'+x.c.ci }; }
  }
  const errItem = wrong ? { ic:'redo', t:'Повторить ошибки', s:`${wrong} ${plural(wrong,'вопрос','вопроса','вопросов')}`, h:'errors' } : null;
  const sc = fc && fc.score;
  const exItem = FULL && sc != null && sc >= X.pass_ - Math.round(X.n*.1) ? { ic:'clock', t:'Пройти пробный экзамен', s:`${X.n} вопросов · ${X.min} минут — проверьте себя в условиях экзамена`, h:'exam' } : null;
  if (exItem && sc >= X.pass_) out.push(exItem);
  if (wrong >= 30) out.push(errItem, chItem); else out.push(chItem, errItem);
  const free = G.filter(g=>!taskLocked(g)), un = free.filter(g=>!ts[g.id]);
  const g = un.length ? un[0] : free.filter(g=>ts[g.id][0] < ts[g.id][1]).sort((a,b)=>ts[a.id][0]/ts[a.id][1]-ts[b.id][0]/ts[b.id][1])[0];
  if (g) out.push({ ic:'calc', t:`Практическая задача: ${esc(g.name)}`, s: ts[g.id] ? `верно ${ts[g.id][0]} из ${ts[g.id][1]}` : 'Ещё не решали', g:g.id });
  if (exItem && sc < X.pass_) out.push(exItem);
  if (!FULL) out.splice(2, 0, { ic:'key', t:'Открыть все модули', s:'Ввести ключ доступа', h:'key' });
  return out.filter(Boolean).slice(0,3);
}
function home(){
  const ans = Q.filter(q=>qid(q) in st.done), okN = ans.filter(q=>st.done[qid(q)]===1).length, fc = forecast(), pl = planInfo(), sc = fc ? fc.score : null, X = CFG.exam, P = X.pass_/X.n*100;
  const cont = `<button class="btn lg" id="cont">${st.last?'Продолжить':'Начать'}</button>`;
  const body = !FULL ? `<p class="fp">${esc(CFG.demoHome)}</p>
      <div class="ft"><span></span><div class="bs"><a class="btn o lg" href="#key">Ввести ключ</a>${cont}</div></div>`
    : `<div class="num"><b>${sc==null?'—':sc}</b><span>верных из ${X.n}</span></div>
      <div><div class="gb"><i style="width:${sc==null?0:Math.min(sc,X.n)/X.n*100}%"></i><u style="left:${P}%"></u></div><div class="gl"><span style="left:${P}%">нужно ${X.pass_}</span></div></div>
      <div class="ft"><p>${sc==null?'Прогноз появится после 10 решённых вопросов.':sc>=X.pass_?'Прогноз выше проходного балла — проверьте себя на пробном экзамене.':`Не хватает ${X.pass_-sc} ${plural(X.pass_-sc,'верного ответа','верных ответов','верных ответов')}.`}</p>${cont}</div>`;
  const rs = recs(fc);
  app.innerHTML = `<div class="mt"><b>${esc(CFG.brand)}</b><span>${esc(CFG.title)}</span>${LVSW?`<div class="lv" role="group" aria-label="Уровень квалификации">${['fc6','fc7'].map(p=>`<button data-lv="${p}" class="${p===PSEL?'on':''}" aria-pressed="${p===PSEL}">${p==='fc6'?'6 уровень':'7 уровень'}</button>`).join('')}</div>`:''}</div>
  <section class="fc"><div class="hd"><b>Прогноз на экзамене</b><span>если сдавать сегодня</span></div>${body}</section>
  <section class="tls">
    <div class="tl1"><small>Решено</small><b>${nf0(ans.length)}</b><small class="s">вопросов из ${nf0(TOTAL||Q.length)}</small></div>
    <div class="tl1"><small>Точность</small><b>${ans.length?Math.round(okN/ans.length*100)+'%':'—'}</b><small class="s">верных ответов</small></div>
    <a class="tl1" href="#info"><small>До экзамена</small>${pl?`<b>${pl.days} ${plural(pl.days,'день','дня','дней')}</b><small class="s">${esc(new Date(st.examDate+'T00:00:00').toLocaleDateString('ru-RU',{day:'numeric',month:'long'}))}</small>`:'<b class="l">Указать<span class="dk"> дату</span></b><small class="s">рассчитаем дневную норму</small>'}</a>
  </section>
  ${rs.length?`<section class="rc"><h2>Рекомендации</h2>${rs.map((r,i)=>{ const inner=`<span class="ic">${ic(r.ic)}</span><span class="tx"><b>${r.t}</b><small>${r.s}</small></span>${ic('chev','i ch')}`, cl=`r${i===2?' x3':''}`;
    return r.h ? `<a class="${cl}" href="#${r.h}">${inner}</a>` : `<button class="${cl}" ${r.c?`data-c="${r.c}"`:`data-g="${r.g}"`}>${inner}</button>`; }).join('')}</section>`:''}
  ${FULL?`<p class="fn">Прогноз считается по вашим ответам: процент верных в каждом модуле умножается на число вопросов по нему на экзамене. Модули, которые вы ещё не решали, пока дают 0 — прогноз растёт по мере занятий.</p>`:''}`;
  $('#cont').onclick = () => { const x = nextChapter(); if (x) session(x[0], x[1]); };
  app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{ const [mi,ci]=b.dataset.c.split('.').map(Number); session(mi,ci); });
  app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>taskOne(G.find(g=>g.id===b.dataset.g)));
}
function more(){
  const wrong = Object.keys(st.wrong).filter(k=>byId[k]).length;
  const it = (h,i,t,s) => `<a class="r" href="${/^http/.test(h)?h:'#'+h}"><span class="ic">${ic(i)}</span><span class="tx"><b>${t}</b><small>${s}</small></span>${ic('chev','i ch')}</a>`;
  app.innerHTML = `<h1>Ещё</h1><section class="rc" style="padding-top:6px">
    ${it('errors','redo','Мои ошибки',wrong?`${wrong} ${plural(wrong,'вопрос','вопроса','вопросов')} для повторения`:'ошибок пока нет')}
    ${it('info','cal','Запись на экзамен','шаги, документы, план подготовки')}
    ${it('search','search','Поиск вопроса','по словам из вопроса и ответов')}
    ${it(HUB,'home','Все тренажёры НОК','другие квалификации')}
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
  const pr = q => st.wrong[qid(q)]?0:!(qid(q) in st.done)?(q.f?1:2):3;
  const qs = (mi===0 ? pool.slice() : shuffle(pool)).sort((a,b)=>pr(a)-pr(b)).slice(0,20);
  st.last=[mi,ci]; save();
  const c = M[mi].chapters[ci];
  train(qs, ti==null||c.topics.length<2 ? chName(mi,ci) : `${chLabel(mi,ci)} · ${c.topics[ti].t}`, 'topics');
}
const okI = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';
const noI = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const sqI = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';
const QT = q => q.t || 'one';
const openTol = q => { const d = (String(q.as||'').split(',')[1]||'').length; let t = .5*10**-d + 1e-9; if (q.u==='руб.') t = Math.max(t,1); if (q.u==='%') t = Math.max(t,.01); return t; };
function ansOk(q, v){
  const t = QT(q); if (v == null) return false;
  if (t==='one') return v===q.a;
  if (t==='many') return Array.isArray(v) && v.length===q.a.length && v.slice().sort((a,b)=>a-b).every((x,i)=>x===q.a[i]);
  if (t==='open') { const x = parseNum(v); return x!==null && Math.abs(x-q.a) <= openTol(q); }
  if (t==='match') return Array.isArray(v) && q.a.every((x,i)=>v[i]===x);
  if (t==='seq') return Array.isArray(v) && v.length===q.a.length && q.a.every((x,i)=>v[i]===x);
  return false;
}
function ansGiven(q, v){
  const t = QT(q); if (v == null) return false;
  if (t==='one') return true;
  if (t==='open') return parseNum(v)!==null;
  if (t==='match') return Array.isArray(v) && v.length===q.L.length && v.every(x=>x!=null);
  if (t==='seq') return Array.isArray(v) && v.length===q.o.length;
  return Array.isArray(v) && v.length>0;
}
function fmtAns(q){
  const t = QT(q);
  if (t==='one') return L[q.a];
  if (t==='many') return q.a.map(i=>L[i]).join(', ');
  if (t==='open') return esc(q.as) + (q.u ? ' ' + esc(q.u) : '');
  if (t==='match') return q.a.map((r,i)=>`${i+1} — ${L[r]}`).join(', ');
  return q.a.map(i=>i+1).join(' → ');
}
const HINT = { many:'Выберите все верные варианты', match:'Сопоставьте каждый пункт слева с вариантом справа', seq:'Нажимайте на варианты в правильном порядке', open:'Введите число' };
function qBody(q, v, rv){
  const t = QT(q);
  if (t==='one') return `<div class="opts">${q.o.map((x,i)=>{ let c='', m=L[i]; if(rv){ if(i===q.a){c='right';m=okI;} else if(i===v){c='wrong';m=noI;} else c='dim'; } else if(i===v)c='sel';
    return `<button class="opt ${c}" data-i="${i}" ${rv?'disabled':''}><i>${m}</i><span>${fmtText(x)}</span></button>`; }).join('')}</div>`;
  if (t==='many') { const sel = new Set(v||[]); return `<div class="opts">${q.o.map((x,i)=>{ let c='', m=L[i]; if(rv){ const ok=q.a.includes(i); if(ok&&sel.has(i)){c='right';m=okI;} else if(ok){c='miss';m=okI;} else if(sel.has(i)){c='wrong';m=noI;} else c='dim'; } else if(sel.has(i)){c='sel';m=sqI;}
    return `<button class="opt ck ${c}" data-i="${i}" ${rv?'disabled':''} aria-pressed="${sel.has(i)}"><i>${m}</i><span>${fmtText(x)}</span></button>`; }).join('')}</div>`; }
  if (t==='open') return `<div class="oa"><input class="ans ${rv?(ansOk(q,v)?'okb':'nob'):''}" id="oa" inputmode="decimal" autocomplete="off" placeholder="Ответ" value="${esc(v==null?'':String(v))}" ${rv?'disabled':''}>${q.u?`<span>${esc(q.u)}</span>`:''}</div>`;
  if (t==='match') return `<div class="mrr">${q.R.map((x,j)=>`<div><b>${L[j]}</b><span>${fmtText(x)}</span></div>`).join('')}</div>
    <div class="mrs">${q.L.map((x,i)=>{ const u = v ? v[i] : null, ok = rv && u===q.a[i]; return `<label class="mr ${rv?(ok?'r-ok':'r-no'):''}"><span class="mn">${i+1}</span><span class="mx">${fmtText(x)}</span><select data-i="${i}" ${rv?'disabled':''} aria-label="Вариант для пункта ${i+1}"><option value="">—</option>${q.R.map((_,j)=>`<option value="${j}" ${u===j?'selected':''}>${L[j]}</option>`).join('')}</select>${rv&&!ok?`<span class="cr">верно: ${L[q.a[i]]}</span>`:''}</label>`; }).join('')}</div>`;
  const ord = v || [];
  return `<div class="opts">${q.o.map((x,i)=>{ const p = ord.indexOf(i); let c='', m = p>=0 ? String(p+1) : ''; if (rv) { c = p>=0 && q.a[p]===i ? 'right' : 'wrong'; if (p<0) m='—'; } else if (p>=0) c='sel';
    return `<button class="opt sq ${c}" data-i="${i}" ${rv?'disabled':''}><i>${m}</i><span>${fmtText(x)}</span></button>`; }).join('')}</div>${!rv&&ord.length?'<button class="tog" data-reset>Сбросить порядок</button>':''}`;
}
function qHTML(q, o){
  const v = o.chosen, rv = o.reveal, t = QT(q);
  const ok = rv && ansOk(q, v);
  const verdict = o.noVerdict ? `<span class="v ok">Правильный ответ — ${fmtAns(q)}.</span> ` : `<span class="v ${ok?'ok':'no'}">${ok?'Верно.':!ansGiven(q,v)?'Нет ответа. Правильный ответ — '+fmtAns(q)+'.':'Неверно. Правильный ответ — '+fmtAns(q)+'.'}</span> `;
  const of = q.f && !o.exam;
  return `${o.meta||of?`<div class="meta">${o.meta?esc(chName(q.m[0],q.m[1])):''}${o.meta&&of?' · ':''}${of?'<span class="of">официальный образец</span>':''}</div>`:''}<div class="qt">${fmtText(q.q)}</div>${q.i?`<img class="qimg" src="${q.i}" alt="Иллюстрация к вопросу">`:''}
  ${!rv&&HINT[t]?`<div class="hint">${HINT[t]}</div>`:''}${qBody(q, o.noVerdict && t!=='open' ? q.a : v, rv)}
  ${rv?`<div class="ex">${verdict}${q.e?fmtEx(q.e):''}</div>${q.n?`<div class="note">${esc(q.n)}</div>`:''}`:''}`;
}
/* Ответы на задания с выбором нескольких вариантов, соответствием, последовательностью и вводом числа */
function bindQ(q, getV, setV, redraw, soft){
  const t = QT(q);
  if (t==='many') app.querySelectorAll('.opt.ck:not([disabled])').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i, s=new Set(getV()||[]); s.has(i)?s.delete(i):s.add(i); setV([...s].sort((a,b)=>a-b)); redraw(); });
  if (t==='seq') { app.querySelectorAll('.opt.sq:not([disabled])').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i, o=(getV()||[]).slice(), p=o.indexOf(i); if(p>=0) o.splice(p,1); else o.push(i); setV(o); redraw(); }); const r=app.querySelector('[data-reset]'); if(r) r.onclick=()=>{ setV([]); redraw(); }; }
  if (t==='match') app.querySelectorAll('.mr select:not([disabled])').forEach(s=>s.onchange=()=>{ const o=(getV()||q.L.map(()=>null)).slice(); o[+s.dataset.i] = s.value==='' ? null : +s.value; setV(o); soft(); });
  if (t==='open') { const inp = $('#oa'); if (inp && !inp.disabled) inp.oninput = () => { setV(inp.value); soft(); }; }
}
const today = () => { const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
function mark(q, ok){ st.days=st.days||{}; st.days[today()]=(st.days[today()]||0)+1; const id=qid(q); st.done[id]=ok?1:0; if(ok) delete st.wrong[id]; else st.wrong[id]=1; }
const fhead = (title, right, pct, left) => `<div class="fh">${left||`<button class="x" id="xx" aria-label="Завершить">${ic('x')}</button>`}<div class="pg"><div class="t"><span>${title}</span><span>${right}</span></div>${pct==null?'':`<div class="ln"><i style="width:${pct}%"></i></div>`}</div></div>`;

/* Запись на экзамен: шаги, документы, план подготовки */

function planInfo(){
  if (!st.examDate) return null;
  const days = Math.ceil((new Date(st.examDate + 'T00:00:00') - new Date(new Date().toDateString())) / 864e5);
  if (days < 1) return null;
  const left = Q.filter(q => !(qid(q) in st.done) || st.wrong[qid(q)]).length;
  return { days, left, perDay: Math.max(1, Math.ceil(left / Math.max(1, days - 2))) };
}
const CHK = [
  ['Проверить допуск', 'Требования к образованию и опыту — в реестре квалификаций на сайте nok-nark.ru. Подготовьте документы, которые их подтверждают.'],
  ['Выбрать центр оценки квалификаций (ЦОК)', 'В реестре на сайте nok-nark.ru найдите ЦОК, который проводит экзамен по вашей квалификации. Сравните цены, даты и формат: очно или онлайн.'],
  ['Подать заявление и документы', 'Заявление о проведении профессионального экзамена, копия паспорта, документы об образовании и о стаже. Обычно подаётся через сайт или личный кабинет ЦОК.'],
  ['Заключить договор и оплатить', 'Экзамен проводится по договору с ЦОК. Оплатить может сам соискатель или работодатель.'],
  ['Выбрать дату и проверить технику', 'Для онлайн-экзамена нужен компьютер с камерой и микрофоном: оператор подключается к экрану и следит за прохождением.'],
  ['Пройти пробный экзамен в тренажёре', `Добейтесь стабильного результата от ${CFG.exam.pass_} из ${CFG.exam.n} по теории и решайте практические задачи без ошибок, прежде чем идти на экзамен.`]
];
function info(){
  const pl = planInfo(), c = st.chk || {}, I = CFG.info, X = CFG.exam;
  app.innerHTML = `<h1>Запись на экзамен</h1><p class="mut">${esc(I.qual)} · квалификация ${esc(I.code)}, ${I.lvl} уровень</p>
  <div class="info">
  <h3>План подготовки</h3>
  <div class="pl"><div><label>Дата экзамена<input type="date" id="ed" value="${esc(st.examDate||'')}"></label></div>
    <div class="k">${pl?`<b>${pl.days}</b><small>${plural(pl.days,'день','дня','дней')} до экзамена</small>`:`<small>Укажите дату, и тренажёр рассчитает дневную норму</small>`}</div>
    ${pl?`<p>Осталось ${nf0(pl.left)} ${plural(pl.left,'вопрос','вопроса','вопросов')} (нерешённые и ошибки). Решайте по ${pl.perDay} в день — тогда за 2 дня до экзамена останется время на пробные экзамены.</p>`:''}</div>
  <h3>Как проходит экзамен</h3>
  <div class="fmt">
    <div><b>Теория</b><ul><li>${X.n} заданий, ${X.min} минут</li><li>Нужно ${X.pass_} верных ответов (${Math.round(X.pass_/X.n*100)}%)</li><li>Форматы: выбор одного или нескольких ответов, ввод числа, соответствие, последовательность</li></ul></div>
    <div><b>Практика</b><ul><li>${esc(I.prac)}</li><li>Кейсы — расчёты и рекомендации клиенту: бюджет, цели, портфель, риск-профиль</li><li>Начинается после теоретической части</li></ul></div>
  </div>
  <p class="small mut" style="margin-top:12px">Формат приведён по открытым данным центров оценки квалификаций. У вашего ЦОК детали могут отличаться — уточните их при записи.</p>
  <h3>Кого допускают</h3><p>${esc(I.adm)}</p>
  <h3>Как записаться</h3>
  <div class="chks">${CHK.map(([t,d],i)=>`<label class="chk"><input type="checkbox" data-k="${i}" ${c[i]?'checked':''}><span><b>${i+1}. ${t}</b><small>${d}</small></span></label>`).join('')}</div>
  <h3>После экзамена</h3>
  <ul><li>При успешной сдаче ЦОК выдаёт свидетельство о квалификации</li><li>Срок действия свидетельства — 3 года</li><li>Если экзамен не сдан, выдаётся заключение о прохождении экзамена с рекомендациями</li></ul>
  </div>`;
  $('#ed').onchange = e => { st.examDate = e.target.value; save(); info(); };
  app.querySelectorAll('.chk input').forEach(x => x.onchange = () => { st.chk = st.chk || {}; st.chk[x.dataset.k] = x.checked; save(); });
}
function examStart(){
  const h = st.hist.filter(x=>x.k==='t'), last = h[h.length-1], X = CFG.exam;
  app.innerHTML = `<h1>Пробный экзамен</h1><p class="mut">${X.n} заданий · ${X.min} минут · сдача от ${X.pass_} верных. Задания распределены по модулям пропорционально объёму тем, в каждый вариант попадают официальные образцы.</p>
  ${last?`<p class="small mut">Последний результат: ${last.s} из ${last.n}${h.length>1?` · лучший: ${Math.max(...h.map(x=>x.s))}`:''}</p>`:''}<div class="row" style="margin-top:24px"><button class="btn lg" id="go">Начать</button></div>`;
  $('#go').onclick=()=>{
    const qs = shuffle(EXAM.flatMap(([k,f])=>{ const g = shuffle(Q.filter(f)), of = g.filter(q=>q.f), first = of.length ? [of[0]] : []; return first.concat(g.filter(q=>q!==first[0])).slice(0,k); }));
    S = {qs, ans:Array(qs.length).fill(null), flag:Array(qs.length).fill(false), i:0, end:Date.now()+X.min*60e3};
    focus(true); examView(); timerId=setInterval(tick,1000);
  };
}
function tick(){ const left=(S.end-Date.now())/1000, t=$('#timer'); if(t){t.textContent=mmss(left); t.classList.toggle('low',left<600);} if(left<=0){clearInterval(timerId); examFinish();} }
function examView(){
  const q = S.qs[S.i], done = S.ans.filter((a,i)=>ansGiven(S.qs[i],a)).length;
  app.innerHTML = `${fhead(`Задание ${S.i+1} из ${S.qs.length}`, `отвечено ${done}`, done/S.qs.length*100, `<span class="timer" id="timer">${mmss((S.end-Date.now())/1000)}</span>`)}
  ${qHTML(q,{chosen:S.ans[S.i],exam:true})}
  <div class="nxr" style="justify-content:space-between"><div class="row"><button class="btn o" id="pr" ${S.i?'':'disabled'}>Назад</button><button class="btn o" id="fl">${S.flag[S.i]?'Снять отметку':'Отметить'}</button></div><div class="row"><button class="btn o" id="fin">Завершить</button><button class="btn" id="nx">${S.i<S.qs.length-1?'Далее':'К заданиям без ответа'}</button></div></div>
  <div class="navg">${S.qs.map((x,i)=>`<button data-j="${i}" class="${ansGiven(x,S.ans[i])?'ans':''} ${i===S.i?'cur':''} ${S.flag[i]?'flag':''}">${i+1}</button>`).join('')}</div>`;
  if (QT(q)==='one') app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{ S.ans[S.i]=+b.dataset.i; examView(); });
  else bindQ(q, ()=>S.ans[S.i], v=>{ S.ans[S.i]=v; }, examView, ()=>{ const b=app.querySelector(`.navg button[data-j="${S.i}"]`); if(b) b.classList.toggle('ans', ansGiven(q,S.ans[S.i])); });
  app.querySelectorAll('.navg button').forEach(b=>b.onclick=()=>{ S.i=+b.dataset.j; examView(); });
  $('#pr').onclick=()=>{ S.i--; examView(); };
  $('#nx').onclick=()=>{ if(S.i<S.qs.length-1) S.i++; else { const j=S.ans.findIndex((a,i)=>!ansGiven(S.qs[i],a)); if(j>=0) S.i=j; } examView(); };
  $('#fl').onclick=()=>{ S.flag[S.i]=!S.flag[S.i]; examView(); };
  S.key = e => { if (e.target.tagName==='INPUT' || e.target.tagName==='SELECT') return; const k=e.key; if(QT(q)==='one'&&/^[1-8]$/.test(k)&&+k<=q.o.length){ S.ans[S.i]=+k-1; examView(); } else if(k==='ArrowRight'&&S.i<S.qs.length-1){ S.i++; examView(); } else if(k==='ArrowLeft'&&S.i){ S.i--; examView(); } };
  $('#fin').onclick=()=>{ const left=S.ans.filter((a,i)=>!ansGiven(S.qs[i],a)).length; if(left && !S.confirm){ S.confirm=1; $('#fin').textContent=`Без ответа: ${left}. Завершить?`; return; } examFinish(); };
}
function examFinish(){
  clearInterval(timerId); focus(false); S.key=null;
  const X = CFG.exam, okA = S.qs.map((q,i)=>ansOk(q,S.ans[i])), sc = okA.filter(Boolean).length, N = S.qs.length, need = Math.ceil(N*X.pass_/X.n);
  S.qs.forEach((q,i)=>mark(q,okA[i]));
  st.hist.push({k:'t',s:sc,n:N,d:Date.now()}); st.hist=st.hist.slice(-30); save(); setNav('exam');
  const by = {}; S.qs.forEach((q,i)=>{ const k=q.m[0]+'.'+q.m[1]; by[k]=by[k]||[0,0]; by[k][1]++; if(okA[i]) by[k][0]++; });
  const wr = S.qs.map((q,i)=>i).filter(i=>!okA[i]);
  app.innerHTML = `<h1>Результат</h1>
  <div class="res"><div><div class="big ${sc>=need?'pass':'fail'}">${sc} / ${N}</div><p>${sc>=need?'Экзамен сдан':'До проходного балла не хватает '+(need-sc)}</p></div><div><div class="big">${mmss(X.min*60-Math.max(0,(S.end-Date.now())/1000))}</div><p>затрачено времени</p></div></div>
  <div class="row"><button class="btn" id="again">Новый экзамен</button><a class="btn o" href="#errors">Работа над ошибками</a></div>
  <h2>По модулям — слабые сверху</h2>${Object.entries(by).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).map(([k,[r,t]])=>{ const [mi,ci]=k.split('.').map(Number); return `<div class="br"><div>${esc(chName(mi,ci))}<div class="line" style="margin-top:6px"><i style="width:${r/t*100}%"></i></div></div><small>${r} из ${t}${r<t?`<br><button class="tog" data-c="${k}">тренировать</button>`:''}</small></div>`; }).join('')}
  <h2>Ошибки · ${wr.length}</h2><div class="list">${wr.map(i=>`<div>${qHTML(S.qs[i],{chosen:S.ans[i],reveal:true,meta:true})}</div>`).join('')||'<p>Ошибок нет.</p>'}</div>`;
  $('#again').onclick=()=>examStart();
  app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{ const [mi,ci]=b.dataset.c.split('.').map(Number); session(mi,ci); });
  toTop();
}
let openC = new Set();
function topics(){
  const byT = k => QK[k] || [];
  const ew = (mi,ci) => M[mi].chapters[ci].exam===false ? '' : `<span class="ex-w">на экзамене ≈ ${Math.max(1,Math.round(EXW[mi+'.'+ci]||0))}</span>`;
  app.innerHTML = `<h1>Темы курса</h1>
  <form class="sbox" id="sf"><input class="search" id="sq" placeholder="Найти вопрос по словам" autocomplete="off"></form><p class="small mut">Сессия — до 20 заданий: сначала ошибки, затем нерешённые официальные образцы и остальные нерешённые. «На экзамене» — сколько заданий модуля в среднем попадается в варианте из ${CFG.exam.n}.</p>
  ${M.map((m,mi)=>`<div class="mh">${esc(m.t)}</div><div class="mods">${m.chapters.map((c,ci)=>{ if (locked(mi,ci)) return `<div class="chap"><div class="top"><div><div class="nm" style="color:var(--mut)">${lockIco}${esc(chName(mi,ci))}</div><div class="info"><span>${chTotal(mi,ci)} заданий</span>${ew(mi,ci)}</div></div><a class="btn sm o" href="#key">Открыть</a></div></div>`; const qs=Q.filter(q=>inCh(q,mi,ci)), d=qs.filter(q=>qid(q) in st.done).length, w=qs.filter(q=>st.wrong[qid(q)]).length, id=mi+'.'+ci, tl=c.topics.filter((_,ti)=>byT(mi+'.'+ci+'.'+ti).length);
    return `<div class="chap ${openC.has(id)?'open':''}" data-c="${id}"><div class="top"><div><div class="nm">${esc(chName(mi,ci))}</div>
      <div class="info"><span class="pb"><i style="width:${qs.length?d/qs.length*100:0}%"></i></span><span>${d} из ${qs.length}</span>${w?`<span>ошибок ${w}</span>`:''}${ew(mi,ci)}</div></div>
      <button class="btn sm ${d?'':'o'}" data-s="${id}">${d?'Продолжить':'Начать'}</button></div>
      ${tl.length>1?`<button class="tog" data-t="${id}">${openC.has(id)?'Скрыть разделы':'Разделы · '+tl.length}</button>
      <div class="tl">${c.topics.map((t,ti)=>{ const tq=byT(mi+'.'+ci+'.'+ti); if(!tq.length) return ''; const d2=tq.filter(q=>qid(q) in st.done).length; return `<button data-p="${id}.${ti}"><span>${esc(t.t)}</span><span class="c">${d2} / ${tq.length} →</span></button>`; }).join('')}</div>`:''}</div>`; }).join('')}</div>`).join('')}`;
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
  S = {qs, i:0, ch:null, dr:null, ok:0, ans:0, miss:[]}; focus(true);
  const submit = v => { const q=S.qs[S.i]; if(S.ch!=null||!ansGiven(q,v)) return; const ok=ansOk(q,v); S.ch=v; S.ans++; if(ok) S.ok++; else S.miss.push(q); mark(q,ok); save(); if(!KH){ KH=true; try{ localStorage.setItem('kval-nok-kh','1'); }catch(e){} } view(); const e=$('.ex'); if(e&&e.getBoundingClientRect().bottom>innerHeight) e.scrollIntoView({behavior:'smooth',block:'nearest'}); };
  const nx = () => { if(S.i<S.qs.length-1){ S.i++; S.ch=null; S.dr=null; view(); toTop(); } else done(); };
  const done = () => { S.key=null; focus(false); setNav(back); const again=S.miss.slice();
    app.innerHTML=`<h1>Сессия завершена</h1><div class="res"><div><div class="big ${S.ok===S.ans?'pass':''}">${S.ok} / ${S.ans}</div><p>верных ответов</p></div></div>
    <div class="sumrow">${again.length?`<button class="btn" id="ag">Повторить ошибки · ${again.length}</button>`:''}${st.last&&back==='topics'?`<button class="btn ${again.length?'o':''}" id="nxs">Следующие 20 заданий</button>`:''}<a class="btn o" href="#home">На главную</a></div>`;
    if($('#ag')) $('#ag').onclick=()=>train(shuffle(again),'Повтор ошибок',back);
    if($('#nxs')) $('#nxs').onclick=()=>session(st.last[0],st.last[1]); toTop(); };
  const soft = () => { const b=$('#sb'); if(b) b.disabled=!ansGiven(S.qs[S.i],S.dr); };
  const view = () => {
    const q = S.qs[S.i], rv = S.ch!=null, one = QT(q)==='one';
    app.innerHTML = `${fhead(esc(title), `${S.i+1} из ${S.qs.length}`, (S.i+(rv?1:0))/S.qs.length*100)}
    ${qHTML(q,{chosen:rv?S.ch:(one?null:S.dr),reveal:rv})}<div class="nxr">${rv?`<button class="btn lg" id="nx">${S.i<S.qs.length-1?'Дальше':'Итоги'}</button>`:`<button class="btn o" id="sk">Пропустить</button>${one?'':`<button class="btn" id="sb" ${ansGiven(q,S.dr)?'':'disabled'}>Ответить</button>`}`}</div>
    ${KH||!one?'':`<div class="keys">Можно отвечать с клавиатуры: 1–${q.o.length} — ответ, Enter — дальше</div>`}`;
    if (!rv) { if (one) app.querySelectorAll('.opt:not([disabled])').forEach(b=>b.onclick=()=>submit(+b.dataset.i)); else bindQ(q, ()=>S.dr, v=>{ S.dr=v; }, view, soft); }
    $('#xx').onclick=()=>S.ans?done():go(back);
    if($('#nx')) $('#nx').onclick=nx; if($('#sk')) $('#sk').onclick=nx; if($('#sb')) $('#sb').onclick=()=>submit(S.dr);
    const oa=$('#oa'); if(oa&&!rv){ oa.focus(); oa.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); submit(S.dr); } }; }
  };
  S.key = e => { if(e.target.tagName==='INPUT'||e.target.tagName==='SELECT') return; const q=S.qs[S.i], k=e.key, t=QT(q);
    if(/^[1-8]$/.test(k) && S.ch==null){ const i=+k-1; if(t==='one') submit(i); else if(t==='many'&&i<q.o.length){ const s=new Set(S.dr||[]); s.has(i)?s.delete(i):s.add(i); S.dr=[...s].sort((a,b)=>a-b); view(); } }
    else if(k==='Enter'){ e.preventDefault(); if(S.ch!=null) nx(); else submit(S.dr); } };
  view(); toTop();
}
function search(){
  app.innerHTML = `${back('topics','← Темы курса')}<h1>Поиск вопроса</h1><input class="search" id="s" placeholder="Например: подушка безопасности" autocomplete="off" style="margin-top:12px"><p class="small mut" id="cnt" style="margin-top:8px"></p><div class="list" id="res"></div>`;
  const inp=$('#s'); let tmo; if(S.q){ inp.value=S.q; S.q=''; setTimeout(()=>run(),0); }
  inp.oninput=()=>{ clearTimeout(tmo); tmo=setTimeout(run,200); };
  function run(){ const w=inp.value.trim().toLowerCase().replace(/ё/g,'е'); if(w.length<3){ $('#res').innerHTML=''; $('#cnt').textContent=''; return; }
    const words=w.split(/\s+/); const r=Q.filter(q=>{ const t=[q.q,...(q.o||[]),...(q.L||[]),...(q.R||[])].join(' ').toLowerCase().replace(/ё/g,'е'); return words.every(x=>t.includes(x)); });
    $('#cnt').textContent=`Найдено: ${r.length}${r.length>30?', показаны первые 30':''}`;
    $('#res').innerHTML=r.slice(0,30).map(q=>`<div>${qHTML(q,{chosen:q.t==='open'?q.as:q.a,reveal:true,noVerdict:true,meta:true})}</div>`).join(''); }
  inp.focus();
}
let tcat = null;
function tasks(){
  const list = G.filter(g=>!tcat||g.cat===tcat), ts = st.tstat || {}, h = st.hist.filter(x=>x.k==='p'), last = h[h.length-1];
  app.innerHTML = `<h1>Практические задачи</h1><p class="mut">${G.length} типов расчётов с пошаговым решением. Числа в каждой задаче новые.</p>
  <div class="row" style="margin-top:20px"><button class="btn" id="rand">Случайная задача</button><a class="btn o" href="#tasks-exam">${FULL?'':lockIco}${esc(CFG.prac.title)} · ${CFG.prac.n} ${plural(CFG.prac.n,'задача','задачи','задач')}</a></div>
  ${last?`<p class="small mut" style="margin-top:10px">Последняя пробная практика: ${last.s} из ${last.n}</p>`:''}
  <div class="chips"><button class="chip ${!tcat?'on':''}" data-c="">Все</button>${CATS.map(c=>`<button class="chip ${tcat===c?'on':''}" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>
  <div class="rows">${list.map(g=>{ const x=ts[g.id]; return `<button data-g="${g.id}"><b style="${taskLocked(g)?'color:var(--mut)':''}">${taskLocked(g)?lockIco:''}${esc(g.name)}</b><span class="ar">${taskLocked(g)?'по ключу':x?`верно ${x[0]} из ${x[1]}`:'→'}</span></button>`; }).join('')}</div>`;
  app.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{ tcat=b.dataset.c||null; tasks(); });
  app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{ const g=G.find(g=>g.id===b.dataset.g); if(taskLocked(g)){ S.lockMsg='Этот тип задач доступен по ключу доступа.'; go('key'); } else taskOne(g); });
  $('#rand').onclick=()=>{ const l=list.filter(g=>!taskLocked(g)); taskOne(pick(l.length?l:G.filter(g=>!taskLocked(g)))); };
}
function tstat(id, ok){ st.tstat=st.tstat||{}; const x=st.tstat[id]||[0,0]; if(ok) x[0]++; x[1]++; st.tstat[id]=x; }
function taskOne(g){
  const t = g.f(); focus(true);
  const view = (checked, v) => {
    const ok = checked && okNum(v,t);
    app.innerHTML = `${fhead(esc(g.name), esc(g.cat||''), null)}
    <div class="task">${t.text}</div>
    <div class="row" style="margin-top:24px"><input class="ans" id="a" inputmode="decimal" placeholder="Ответ${t.unit?', '+t.unit:''}" value="${checked&&v!=null?esc(String(v).replace('.',',')):''}" ${checked?'disabled':''}>${checked?'':'<button class="btn" id="ck">Проверить</button><button class="btn o" id="sh">Показать решение</button>'}</div>
    ${checked?`<div class="sol"><div class="verdict ${v==null?'':ok?'ok':'no'}">${v==null?'':ok?'Верно. ':'Неверно. '}Ответ: ${nf(t.ans,t.d)}${t.unit?' '+t.unit:''}</div>${t.sol}</div>
    <div class="nxr"><button class="btn o" id="rn">Случайная задача</button><button class="btn" id="nw">Ещё такая задача</button></div>`:''}`;
    $('#xx').onclick=()=>{ focus(false); tasks(); setNav('tasks'); toTop(); };
    if(!checked){ const a=$('#a'); a.focus(); const ck=()=>{ const val=parseNum(a.value); if(val===null){ a.style.borderColor='var(--bad)'; return; } st.tdone=(st.tdone||0)+1; if(okNum(val,t)) st.tok=(st.tok||0)+1; tstat(g.id, okNum(val,t)); save(); view(true,val); };
      $('#ck').onclick=ck; a.onkeydown=e=>{ if(e.key==='Enter') ck(); }; $('#sh').onclick=()=>view(true,null); }
    else { $('#nw').onclick=()=>taskOne(g); $('#rn').onclick=()=>{ const l=G.filter(x=>(!tcat||x.cat===tcat)&&!taskLocked(x)); taskOne(pick(l.length?l:G.filter(x=>!taskLocked(x)))); }; }
  };
  view(false); toTop();
}
function taskExamStart(){
  const P = CFG.prac;
  app.innerHTML = `${back('tasks','← Практические задачи')}<h1>${esc(P.title)}</h1><p class="mut">${P.n} ${plural(P.n,'задача','задачи','задач')} · ${P.min} минут · засчитывается, только если все задачи решены верно — как практическая часть экзамена.</p><p class="small mut">На экзамене практика — это кейсы: несколько связанных расчётов и выводов по одному клиенту. Здесь вы тренируете те же расчёты на случайных задачах.</p><div class="row" style="margin-top:24px"><button class="btn lg" id="go">Начать</button></div>`;
  $('#go').onclick=()=>{ const gs=shuffle(G).slice(0,P.n); S={ts:gs.map(g=>({g,t:g.f()})), v:Array(P.n).fill(''), i:0, end:Date.now()+P.min*60e3}; focus(true); taskExamView(); timerId=setInterval(()=>{ const left=(S.end-Date.now())/1000, el=$('#timer'); if(el){el.textContent=mmss(left); el.classList.toggle('low',left<600);} if(left<=0){clearInterval(timerId); taskExamFinish();} },1000); };
}
function taskExamView(){
  const it = S.ts[S.i], N = S.ts.length, done = S.v.filter(x=>x!=='').length;
  app.innerHTML = `${fhead(`Задача ${S.i+1} из ${N}`, `отвечено ${done}`, done/N*100, `<span class="timer" id="timer">${mmss((S.end-Date.now())/1000)}</span>`)}
  <div class="task">${it.t.text}</div>
  <div class="row" style="margin-top:24px"><input class="ans" id="a" inputmode="decimal" placeholder="Ответ${it.t.unit?', '+it.t.unit:''}" value="${esc(S.v[S.i])}"></div>
  <div class="nxr" style="justify-content:space-between"><button class="btn o" id="pr" ${S.i?'':'disabled'}>Назад</button><div class="row"><button class="btn o" id="fin">Завершить</button><button class="btn" id="nx" ${S.i<N-1?'':'disabled'}>Далее</button></div></div>
  <div class="navg">${S.ts.map((_,i)=>`<button data-j="${i}" class="${S.v[i]!==''?'ans':''} ${i===S.i?'cur':''}">${i+1}</button>`).join('')}</div>`;
  const a=$('#a'); a.oninput=()=>{ S.v[S.i]=a.value; }; a.onkeydown=e=>{ if(e.key==='Enter'&&S.i<N-1){ S.i++; taskExamView(); } };
  app.querySelectorAll('.navg button').forEach(b=>b.onclick=()=>{ S.i=+b.dataset.j; taskExamView(); });
  $('#pr').onclick=()=>{ S.i--; taskExamView(); }; $('#nx').onclick=()=>{ S.i++; taskExamView(); };
  $('#fin').onclick=()=>{ const left=S.v.filter(x=>x==='').length; if(left&&!S.confirm){ S.confirm=1; $('#fin').textContent=`Без ответа: ${left}. Завершить?`; return; } taskExamFinish(); };
  a.focus();
}
function taskExamFinish(){
  clearInterval(timerId); focus(false); const P = CFG.prac, N = S.ts.length;
  const res = S.ts.map((x,i)=>{ const v=parseNum(S.v[i]); return {x, v, ok:okNum(v,x.t)}; }), sc = res.filter(r=>r.ok).length;
  res.forEach(r=>tstat(r.x.g.id,r.ok)); st.hist.push({k:'p',s:sc,n:N,d:Date.now()}); st.hist=st.hist.slice(-30); st.tdone=(st.tdone||0)+N; st.tok=(st.tok||0)+sc; save(); setNav('tasks');
  app.innerHTML = `<h1>Результат практики</h1><div class="res"><div><div class="big ${sc>=P.pass_?'pass':'fail'}">${sc} / ${N}</div><p>${sc>=P.pass_?'Практика сдана':'Нужно решить все задачи верно'}</p></div><div><div class="big">${mmss(P.min*60-Math.max(0,(S.end-Date.now())/1000))}</div><p>затрачено времени</p></div></div>
  <div class="row"><button class="btn" id="again">Новая попытка</button><a class="btn o" href="#tasks">Задачи по типам</a></div>
  <h2>Разбор</h2><div class="list">${res.map((r,i)=>`<div><div class="meta">${i+1}. ${esc(r.x.g.name)}</div><div class="task">${r.x.t.text}</div><div class="sol"><div class="verdict ${r.ok?'ok':'no'}">${r.ok?'Верно':'Неверно'} · ваш ответ: ${r.v==null?'нет':esc(String(r.v).replace('.',','))} · правильный: ${nf(r.x.t.ans,r.x.t.d)}${r.x.t.unit?' '+r.x.t.unit:''}</div>${r.x.t.sol}</div></div>`).join('')}</div>`;
  $('#again').onclick=()=>taskExamStart();
  toTop();
}
(async () => {
  try { M = JSON.parse(JSON.stringify(CFG.modules)); calcW(); }
  catch (e) { app.innerHTML = '<div class="loader">Не удалось загрузить тренажёр. Обновите страницу.</div>'; return; }
  if (acc.key) {
    app.innerHTML = '<div class="loader">Загружаем вопросы…</div>';
    try { await authorize(acc.key); await loadFull(); try { sessionStorage.removeItem('kval-nok-lvtry'); } catch (x) {} }
    catch (e) { if (e.code === 'no_product' && LVSW) { let tried = true; try { tried = !!sessionStorage.getItem('kval-nok-lvtry'); if (!tried) { sessionStorage.setItem('kval-nok-lvtry', '1'); localStorage.setItem('kval-nok-fc-level', PSEL === 'fc6' ? 'fc7' : 'fc6'); } } catch (x) {} if (!tried) { location.reload(); return; } } accErr = ERR[e.code] || ERR.net; if (e.code && e.code !== 'net' && e.code !== 'no_product') { acc.key = ''; saveAcc(); } }
  }
  if (!FULL) { try { await loadDemo(); } catch (e) { setQ([]); } }
  route();
})();
}
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
