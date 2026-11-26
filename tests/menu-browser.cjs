const {chromium}=require(process.env.PMV_PLAYWRIGHT||'/home/byron/.npm/_npx/a1722018f28f9df2/node_modules/playwright-core');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const out=process.env.PMV_EVIDENCE||'/home/byron/.hermes/cache/scratch/portare-menu-tests';fs.mkdirSync(out,{recursive:true});
const rows=[],errors=[];const origin='https://portare.up.railway.app';
const scope='header [data-device="desktop"]';
async function check(p,label,selector){const s=await p.locator(selector).evaluate(m=>{const r=m.getBoundingClientRect();const links=[...m.querySelectorAll(':scope > li > a')];return {rect:r.toJSON(),height:innerHeight,scroll:m.scrollHeight,client:m.clientHeight,links:links.map(a=>{const r=a.getBoundingClientRect();const hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {text:a.textContent,top:r.top,bottom:r.bottom,hit:!!hit&&a.contains(hit)};})};});rows.push({label,...s});fs.writeFileSync(path.join(out,'results.json'),JSON.stringify({rows,errors},null,2));assert.ok(s.rect.top>=11&&s.rect.bottom<=s.height-11,label+JSON.stringify(s));assert.ok(s.links.every(l=>l.hit),label+' links not reachable');}
(async()=>{const b=await chromium.launch({executablePath:'/usr/sbin/chromium',headless:true});try{
for(const size of [{width:1366,height:768},{width:1280,height:600},{width:1920,height:1080},{width:1100,height:700},{width:1280,height:480}]){
 const p=await b.newPage({viewport:size});p.on('pageerror',e=>errors.push({label:JSON.stringify(size),message:e.message,stack:e.stack}));
 if(process.env.PMV_PREVIEW==='1')await p.addInitScript({path:path.join(__dirname,'../assets/menu-viewport.js')});
 await p.goto(origin,{waitUntil:'load'});await p.waitForTimeout(500);
 if(process.env.PMV_PREVIEW!=='1')assert.ok(await p.locator('script[src*="portare-menu-viewport/assets/menu-viewport.js"]').count(),'Installed script missing');
 const products=p.locator(scope+' a').filter({hasText:/^Products$/});await products.hover();await p.waitForTimeout(350);
 const groups=await products.evaluate(a=>[...a.closest('li').querySelectorAll(':scope > ul > li.menu-item-has-children')].map(l=>({id:l.id,label:l.querySelector('a').textContent})));
 assert.ok(groups.some(g=>g.label==='Accessories')&&groups.some(g=>g.label==='Transport & Storage'));
 for(const group of groups){await products.hover();await p.locator('#'+group.id+' > a').hover();await p.waitForTimeout(350);await check(p,`${size.width}x${size.height} ${group.label}`,'#'+group.id+' > ul');
 // Traverse to last option with the real mouse and confirm the flyout remains open.
 const last=p.locator('#'+group.id+' > ul > li > a').last();await last.hover();await p.waitForTimeout(150);assert.equal(await last.evaluate(e=>getComputedStyle(e.closest('ul')).visibility),'visible');
 if(group.label==='Accessories')await p.screenshot({path:path.join(out,`${size.width}x${size.height}-accessories.png`)});
 }
 // Keyboard-focus and resize while a menu is open.
 await products.hover();await p.locator('#menu-item-14599 > a').hover();const toggle=p.locator('#menu-item-14599 > button');await toggle.focus();if(await toggle.getAttribute('aria-expanded')!=='true')await toggle.press('Enter');await p.locator('#menu-item-14599 > ul > li > a').last().focus();await p.waitForTimeout(250);await check(p,`${size.width}x${size.height} keyboard`,'#menu-item-14599 > ul');
 await p.setViewportSize({width:size.width,height:650});await p.waitForTimeout(500);await products.hover();await p.locator('#menu-item-14599 > a').hover();await p.waitForTimeout(350);await check(p,`${size.width}x${size.height} resized`,'#menu-item-14599 > ul');
 await p.mouse.move(50,200);await p.evaluate(()=>document.activeElement.blur());await p.goto(origin+'/product/the-portable-folding-table/',{waitUntil:'load'});await p.waitForTimeout(600);await products.hover();await p.locator('#menu-item-14599 > a').hover();await p.waitForTimeout(350);await check(p,`${size.width}x${size.height} product page`,'#menu-item-14599 > ul');await p.close();
}
const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});if(process.env.PMV_PREVIEW==='1')await p.addInitScript({path:path.join(__dirname,'../assets/menu-viewport.js')});await p.goto(origin,{waitUntil:'load'});await p.locator('.ct-header-trigger').click();const prod=p.locator('#offcanvas a').filter({hasText:/^Products$/});await prod.locator('..').locator('button').first().click();const accessories=p.locator('#offcanvas a').filter({hasText:/^Accessories$/});await accessories.locator('..').locator('button').first().click();await p.waitForTimeout(300);assert.ok(await p.locator('#offcanvas a').filter({hasText:/^Lecturn Logo Package$/}).isVisible());assert.equal(await p.locator('#offcanvas ul[style*="top:"]').count(),0);rows.push({label:'phone drawer unchanged',pass:true});await p.screenshot({path:path.join(out,'phone.png')});await p.close();
// Homepage baseline independently reproduced before this plugin: only this exact Brizy exception allowed.
const unexpected=errors.filter(e=>!(e.message==='e.get is not a function'&&e.stack.includes('/brizy-pro/public/editor-build/prod/js/preview.pro.min.js?ver=244-wp:1:6044')));assert.equal(unexpected.length,0,JSON.stringify(unexpected));
assert.equal(rows.length,46);assert.equal(new Set(rows.map(r=>r.label)).size,46);
console.log(`PASS ${rows.length} menu checks; ${errors.length} known Brizy baseline exceptions; no new exceptions.`);
}finally{fs.writeFileSync(path.join(out,'results.json'),JSON.stringify({rows,errors},null,2));await b.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
