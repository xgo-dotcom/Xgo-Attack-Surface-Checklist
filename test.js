const fs=require('fs');const vm=require('vm');
const html=fs.readFileSync(__dirname+'/index.html','utf8');const readme=fs.readFileSync(__dirname+'/README.md','utf8');
let pass=0,fail=0;const ok=(c,m)=>{if(c)pass++;else{fail++;console.log('FAIL',m)}};
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m+' got '+JSON.stringify(a));
// Identity, price, honesty, permission rules
["Xgo Attack Surface Checklist","v1000.0","US$19","Joel Garland","Honest limits","Ask first","moelzy merges","All Rights Reserved","localStorage","Guide","step by step","Preview before going live","Export report .txt","Export report JSON","Defensive only","Own assets only","manual entry","does <strong>not</strong> scan","No scanning","No exploits","not a penetration test","written permission","qualified professional","attack surface","hardening score","Fix Plan","quiz","password manager","MFA","router","backup","Public footprint"].forEach(p=>ok(html.includes(p)||readme.includes(p),'includes '+p));
['LICENSE','CODEOWNERS','CONTRIBUTING.md','BRANCH-PROTECTION.md','CODE_OF_CONDUCT.md','README.md','index.html','test.js','icon.webp'].forEach(f=>ok(fs.existsSync(__dirname+'/'+f),'exists '+f));
eq(fs.readdirSync(__dirname).length,9,'exactly 9 files');
ok(fs.statSync(__dirname+'/icon.webp').size>3000,'icon.webp is a real picture');
ok(fs.statSync(__dirname+'/icon.webp').size<60000,'icon.webp compressed');
// Page structure & style spec
ok(html.includes('<!DOCTYPE html>'),'doctype');ok(html.includes('lang="en-AU"'),'lang en-AU');
ok(html.includes('name="viewport"'),'viewport');ok(html.includes('class="rail"'),'left rail');
ok((html.match(/<section/g)||[]).length>=8,'at least 8 sections');
ok((html.match(/data-go=/g)||[]).length>=10,'rail + guide buttons wired');
ok(!html.includes('http://')&&!html.includes('https://'),'no external links');
ok(!/<script src=/.test(html),'no external scripts');
ok(!/<link (?![^>]*href="data:)/.test(html),'no external styles (embedded icon favicon allowed)');
ok(!/fetch\(|XMLHttpRequest|WebSocket|sendBeacon/.test(html),'no network calls in page');
ok(html.includes('localStorage'),'local storage');ok(html.includes('aria-label'),'aria labels');
ok(html.includes('aria-live'),'aria live');ok(html.includes('role="status"'),'status role');
ok(html.includes('prefers-reduced-motion'),'reduced motion');ok(html.includes('@media(max-width:520px)'),'phone width');
ok(html.includes('font-size:15.5px'),'smaller clearer font 15.5px');ok(html.includes('font-size:15px'),'phone font 15px');
ok(html.includes('line-height:1.55'),'line height 1.55');ok(html.includes('font-weight:500'),'font weight 500');
ok(html.includes('xgo-watermark'),'watermark');ok(html.includes('data:image/webp;base64,'),'embedded icon data URI');
ok((html.match(/data:image\/webp;base64,/g)||[]).length>=3,'icon embedded favicon + touch + watermark');
ok(html.includes('rel="icon"'),'favicon embedded');ok(html.includes('AI-generated illustration'),'AI-generated illustration label');
ok(html.includes('xgo-diagram'),'diagram');ok(html.includes('How it works — picture guide'),'picture guide');
['1 · List your assets','2 · Check each one','3 · Fix highest risk','4 · Review monthly','Honest caption'].forEach(p=>ok(html.includes(p),'diagram step '+p));
ok((html.match(/marker-end/g)||[]).length>=3,'diagram arrows');
// Defensive-only guardrails: no offensive tooling or instructions
ok(!/nmap|metasploit|hydra|aircrack|sqlmap|exploit-db|brute[- ]?force|crack(ing)? (a )?password|port scan/i.test(html),'no offensive tooling named as feature');
ok(!/sn1per|sniper/i.test(html),'no copied branding');
ok(html.includes('confirm('),'destructive actions use confirm');
ok(readme.includes('step by step'),'readme steps');ok(readme.includes('Honest limits'),'readme limits');
ok(readme.includes('Preview before going live'),'readme preview gate');
ok(readme.includes('US$19')&&readme.includes('Joel Garland'),'readme price/author');
ok(readme.includes('does **not** scan'),'readme no-scan limit');
ok(readme.includes('node test.js'),'readme test command');
// Buttons exist and are wired
['addAssetBtn','sampleAssetsBtn','clearAssetsBtn','resetChecksBtn','copyReportBtn','exportTxtBtn','exportJsonBtn','printBtn','quizGradeBtn','quizResetBtn'].forEach(id=>{
  ok(html.includes('id="'+id+'"'),'button exists '+id);
  ok(html.includes("$('"+id+"').addEventListener"),'button wired '+id);
});
['assetName','assetType','assetExposure','assetUpdates','assetMfa','assetNotes','assetMsg','assetList','checkSearch','checkGroups','checkScore','checkBar','checkProgressText','guideScore','guideBar','guideScoreText','fixList','reportPreview','fixMsg','quizList','quizResult'].forEach(id=>ok(html.includes('id="'+id+'"'),'field exists '+id));
['guide','assets','checklist','accounts','exposure','fixplan','quiz','help'].forEach(id=>ok(html.includes('<section id="'+id+'"'),'section '+id));
['guide','assets','checklist','accounts','exposure','fixplan','quiz','help'].forEach(id=>ok(html.includes('data-go="'+id+'"'),'rail button '+id));
// Logic
const script=html.match(/<script>([\s\S]*)<\/script>/)[1];
new vm.Script(script);ok(true,'inline script parses');
const logic=script.match(/\/\*LOGIC-START\*\/([\s\S]*?)\/\*LOGIC-END\*\//)[1];
const ctx={};vm.createContext(ctx);vm.runInContext(logic,ctx);
const all=ctx.checks();
eq(all.length,30,'30 checks');
eq(new Set(all.map(c=>c.id)).size,30,'check ids unique');
eq(ctx.GROUPS,['Devices','Network','Accounts','Software','Data & backups','Public footprint'],'six groups');
ctx.GROUPS.forEach(g=>eq(all.filter(c=>c.g===g).length,5,'five checks in '+g));
all.forEach(c=>{
  ok(c.t.length>8,'check title '+c.id);ok(c.d.length>40,'check detail '+c.id);
  ok(c.f.length>30,'check fix '+c.id);ok([1,2,3].includes(c.w),'check weight '+c.id);
  ok(ctx.GROUPS.includes(c.g),'check group valid '+c.id);
});
eq(ctx.checkById('nope'),null,'unknown check null');
eq(ctx.checkById('a2').g,'Accounts','a2 is accounts');
const copy=ctx.checks();copy[0].t='mutated';ok(ctx.checks()[0].t!=='mutated','checks returns copies');
ok(ctx.totalWeight()>30&&ctx.totalWeight()<=90,'total weight sane: '+ctx.totalWeight());
// Scoring
let sc=ctx.scoreChecklist([]);
eq([sc.done,sc.total,sc.pct,sc.complete],[0,30,0,false],'score empty');
eq(sc.label,'Not started','score empty label');
sc=ctx.scoreChecklist(all.map(c=>c.id));
eq([sc.done,sc.pct,sc.complete],[30,100,true],'score full');
ok(/review monthly/i.test(sc.label),'score full label');
eq(ctx.scoreChecklist(['a1','a1','bogus',null,42]).done,1,'score dedupes and ignores junk');
eq(ctx.scoreChecklist(null).done,0,'score null');
eq(ctx.scoreChecklist('a1').done,0,'score non-array');
const heavy=all.filter(c=>c.w===3).map(c=>c.id);
ok(ctx.scoreChecklist(heavy).pct>ctx.scoreChecklist(all.filter(c=>c.w===1).map(c=>c.id)).pct,'heavy checks weigh more');
// Group progress
const gp=ctx.groupProgress(['d1','d2','d3','d4','d5','a1']);
eq(gp.length,6,'group progress six');
eq(gp[0],{group:'Devices',done:5,total:5,pct:100},'devices complete');
eq(gp[2].done,1,'accounts one done');
eq(ctx.groupProgress([]).every(g=>g.pct===0),true,'group progress empty');
// Remaining / search
eq(ctx.remainingChecks(all.map(c=>c.id)).length,0,'nothing remaining when all done');
eq(ctx.remainingChecks([]).length,30,'all remaining when none done');
ok(ctx.remainingChecks([])[0].w===3,'remaining sorted heaviest first');
ok(!ctx.remainingChecks(['a1']).some(c=>c.id==='a1'),'remaining excludes done');
eq(ctx.searchChecks('').length,30,'search empty returns all');
eq(ctx.searchChecks(null).length,30,'search null returns all');
ok(ctx.searchChecks('router').length>=3,'search router finds network checks');
ok(ctx.searchChecks('MFA').some(c=>c.id==='a2'),'search MFA finds a2');
eq(ctx.searchChecks('zzzznope').length,0,'search no match');
ok(ctx.searchChecks('BACKUP').length>=2,'search case-insensitive');
// Secret guard
eq(ctx.containsSecret('password: hunter2'),true,'secret password blocked');
eq(ctx.containsSecret('PIN=1234'),true,'secret pin blocked');
eq(ctx.containsSecret('api key: abc'),true,'secret api key blocked');
eq(ctx.containsSecret('In the lounge room, bought 2024'),false,'normal note allowed');
eq(ctx.containsSecret(''),false,'empty note allowed');
eq(ctx.containsSecret(null),false,'null note allowed');
// Asset validation
const good={name:'Home router',type:'Router / modem',exposure:'internet',updates:'unknown',mfa:'no',notes:'Lounge room'};
eq(ctx.validateAsset(good).ok,true,'valid asset passes');
eq(ctx.validateAsset({}).ok,false,'empty asset fails');
ok(ctx.validateAsset({}).errors.length>=4,'empty asset lists errors');
eq(ctx.validateAsset({...good,name:'  '}).ok,false,'blank name fails');
eq(ctx.validateAsset({...good,name:'x'.repeat(61)}).ok,false,'long name fails');
eq(ctx.validateAsset({...good,type:'Spaceship'}).ok,false,'bad type fails');
eq(ctx.validateAsset({...good,exposure:'everyone'}).ok,false,'bad exposure fails');
eq(ctx.validateAsset({...good,updates:'sometimes'}).ok,false,'bad updates fails');
eq(ctx.validateAsset({...good,mfa:'maybe'}).ok,false,'bad mfa fails');
eq(ctx.validateAsset({...good,notes:'password: hunter2'}).ok,false,'secret note fails validation');
eq(ctx.validateAsset(null).ok,false,'null asset fails');
// Asset risk maths
eq(ctx.assetRisk({exposure:'private',updates:'auto',mfa:'yes'}),{score:0,max:8,band:'Low',reasons:[]},'tidy asset low');
eq(ctx.assetRisk({exposure:'public',updates:'outdated',mfa:'no'}).score,8,'worst asset scores 8');
eq(ctx.assetRisk({exposure:'public',updates:'outdated',mfa:'no'}).band,'High','worst asset high');
eq(ctx.assetRisk({exposure:'internet',updates:'manual',mfa:'unknown'}).score,4,'mid asset scores 4');
eq(ctx.assetRisk({exposure:'internet',updates:'manual',mfa:'unknown'}).band,'Medium','mid asset medium');
eq(ctx.assetRisk({exposure:'private',updates:'unknown',mfa:'na'}).score,2,'unknown updates only');
eq(ctx.assetRisk({}).score,0,'empty asset risk zero');
ok(ctx.assetRisk({exposure:'public',updates:'auto',mfa:'yes'}).reasons.length===1,'reasons listed');
// Priority + summary
const assets=[
 {name:'Phone',type:'Phone',exposure:'internet',updates:'auto',mfa:'yes'},
 {name:'Old website',type:'Website I own',exposure:'public',updates:'outdated',mfa:'no'},
 {name:'Router',type:'Router / modem',exposure:'internet',updates:'unknown',mfa:'no'}
];
eq(ctx.priorityAssets(assets).map(a=>a.name),['Old website','Router','Phone'],'priority order');
eq(assets[0].name,'Phone','priority does not mutate input');
eq(ctx.priorityAssets(null),[],'priority null');
const sum=ctx.exposureSummary(assets);
eq([sum.total,sum.public,sum.internet,sum.private],[3,1,2,0],'summary exposure counts');
eq([sum.high,sum.medium,sum.low],[2,0,1],'summary band counts');
eq([sum.outdated,sum.noMfa],[1,2],'summary outdated/noMfa');
eq(ctx.exposureSummary([]).total,0,'summary empty');
eq(ctx.exposureSummary('junk').total,0,'summary junk');
// Quiz
const quiz=ctx.quizData();
eq(quiz.length,8,'eight quiz questions');
quiz.forEach((q,i)=>{
  ok(q.q.length>10,'quiz question '+i);eq(q.o.length,3,'quiz options '+i);
  ok(q.a>=0&&q.a<3,'quiz answer in range '+i);ok(q.why.length>15,'quiz why '+i);
});
eq(ctx.gradeQuiz(quiz.map(q=>q.a)).score,8,'quiz perfect');
eq(ctx.gradeQuiz(quiz.map(q=>q.a)).pct,100,'quiz perfect pct');
eq(ctx.gradeQuiz([]).score,0,'quiz blank');
eq(ctx.gradeQuiz([null,null]).score,0,'quiz nulls');
eq(ctx.gradeQuiz(quiz.map(q=>(q.a+1)%3)).score,0,'quiz all wrong');
ok(/Perfect/.test(ctx.gradeQuiz(quiz.map(q=>q.a)).label),'quiz perfect label');
eq(ctx.gradeQuiz(quiz.map(q=>q.a)).detail.length,8,'quiz detail rows');
// Report
const report=ctx.buildReport({assets,done:['a1','a2'],date:'28 Dec 2026'});
ok(report.includes('Xgo Attack Surface Checklist'),'report title');
ok(report.includes('28 Dec 2026'),'report date');
ok(report.includes('Hardening score:'),'report score');
ok(report.includes('Old website'),'report lists assets');
ok(report.indexOf('Old website')<report.indexOf('Phone'),'report assets in priority order');
ok(report.includes('Next fixes, highest risk first:'),'report fixes heading');
ok(report.includes('Not a penetration test'),'report honest limits');
ok(!/password\s*[:=]/i.test(report),'report contains no secrets');
const fullReport=ctx.buildReport({assets:[],done:all.map(c=>c.id),date:'today'});
ok(fullReport.includes('100%'),'full report 100%');
ok(fullReport.includes('All 30 checks ticked'),'full report complete line');
ok(ctx.buildReport({}).includes('Assets listed: 0'),'empty report safe');
ok(ctx.buildReport(null).includes('Hardening score: 0%'),'null report safe');
// Embedded icon matches file on disk
const iconB64=fs.readFileSync(__dirname+'/icon.webp').toString('base64');
ok(html.includes(iconB64),'embedded icon matches icon.webp byte for byte');
// No placeholder leftovers
ok(!html.includes('__ICON__'),'no icon placeholder left');
ok(!/TODO|FIXME|lorem ipsum/i.test(html),'no placeholder text');
console.log(pass+' passed, '+fail+' failed');
process.exit(fail?1:0);
