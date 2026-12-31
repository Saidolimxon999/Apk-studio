const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const postcss=require('postcss');

const read=file=>fs.readFileSync(path.join(process.cwd(),file),'utf8');
const html=read('index.html');
const app=read('src/app.js');
const studio=read('src/studio-v2.js');
const css=read('src/styles.css');

test('HTML element IDs are unique',()=>{
 const ids=[...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match=>match[1]);
 const duplicates=ids.filter((id,index)=>ids.indexOf(id)!==index);
 assert.deepEqual([...new Set(duplicates)],[]);
});

test('every navigation destination has a matching view',()=>{
 const targets=new Set([...html.matchAll(/data-view-target=["']([^"']+)["']/g)].map(match=>match[1]));
 const views=new Set([...html.matchAll(/data-view=["']([^"']+)["']/g)].map(match=>match[1]));
 assert.ok(targets.size>0,'navigation targets should exist');
 assert.deepEqual([...targets].filter(target=>!views.has(target)),[]);
 assert.deepEqual([...views].filter(view=>!targets.has(view)),[]);
});

test('initial home view is activated without an intro transition',()=>{
 assert.match(app,/let currentView=null;/);
 assert.match(app,/switchView\('home',true\);/);
 assert.match(app,/nav-item\[data-view-target\]/);
});

test('all local scripts referenced by the page exist',()=>{
 const scripts=[...html.matchAll(/<script[^>]+src=["']([^"']+)["']/g)].map(match=>match[1].split('?')[0]);
 for(const script of scripts)assert.ok(fs.existsSync(path.join(process.cwd(),script)),script+' is missing');
});

test('frontend JavaScript parses successfully',()=>{
 const files=['src/app.js','src/freefall-companion.js','src/studio-v2.js'];
 const {spawnSync}=require('node:child_process');
 for(const file of files){
  const result=spawnSync(process.execPath,['--check',file],{encoding:'utf8'});
  assert.equal(result.status,0,file+': '+result.stderr);
 }
});

test('direct Gemini API paste and automatic verification are wired',()=>{assert.match(app,/pasteGeminiApiKey/);assert.match(app,/clipboard/);assert.match(app,/verifyKey\(\)/);assert.match(app,/generateContent/)});

test('stylesheet parses and responsive navigation rules exist',()=>{
 assert.doesNotThrow(()=>postcss.parse(css));
 assert.match(css, /\.app-shell>\.sidebar\{display:flex!important/);
 assert.match(css, /\.app-shell>\.sidebar\{display:none!important/);
});

test('v2 hamburger is unique and drawer actions are implemented',()=>{
 assert.match(studio,/let menuToggle=\$\('#menuToggle'\)/);
 assert.match(studio,/function setDrawer\(open\)/);
 assert.match(studio,/window\.setDevStudioDrawer=setDrawer/);
 assert.doesNotMatch(studio,/const menuToggle=document\.createElement\('button'\)/);
});
test('profile settings open the active v2 profile page',()=>{
 assert.match(app,/window\.showDevStudioPage==='function'\)window\.showDevStudioPage\('profile'\)/);
 assert.match(studio,/window\.showDevStudioPage=showPage/);
});
test('local diagnostics check menu, navigation and API status controls',()=>{
 assert.match(app,/Menyu boshqaruvi/);
 assert.match(app,/Sahifa navigatsiyasi/);
 assert.match(app,/API tekshirish boshqaruvi/);
});
