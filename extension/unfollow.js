// FB Unfollow: injected by the extension when you click its icon.
// Unfollows everyone on your Following list except names matching `keep` below.
(()=>{let b=document.getElementById('uf-badge');if(!b){b=document.createElement('div');b.id='uf-badge';b.style.cssText='position:fixed;bottom:20px;left:20px;z-index:99999;background:#1877f2;color:#fff;font:600 16px sans-serif;padding:12px 16px;border-radius:10px;box-shadow:0 4px 12px rgba(0,0,0,.4)';document.body.appendChild(b);}
b.textContent='Starting...';
if(window.__ufTick)clearInterval(window.__ufTick);
window.__ufTick=setInterval(()=>{const p=window.__prog;if(!p)return;b.textContent=(p.running?'Unfollowing... ':'DONE. ')+p.done.length+' unfollowed'+(p.fail.length?' · '+p.fail.length+' skipped':'')+(p.why?' · stopped: left the page':'')+(p.running?' (keep this tab open)':'');if(!p.running)clearInterval(window.__ufTick);},1500);})();
if(!(window.__prog&&window.__prog.running)){
(async()=>{await new Promise(r=>setTimeout(r,3000));
window.__prog={done:[],kept:[],fail:[],running:true,stop:false,rounds:0,seenN:0};
// EDIT ME: pages/people to keep following (case-insensitive, separate with |)
const keep=/my favorite page|my best friend/i;
const w=ms=>new Promise(r=>setTimeout(r,ms));
const btnText=b=>(b.innerText||b.getAttribute('aria-label')||'').trim();
async function one(a,name){
  a.scrollIntoView({block:'center'}); await w(300);
  a.dispatchEvent(new MouseEvent('mouseover',{bubbles:true})); a.dispatchEvent(new MouseEvent('mouseenter',{bubbles:true}));
  let fb=null;
  for(let i=0;i<12&&!fb;i++){ await w(300); fb=[...document.querySelectorAll('[role=button]')].find(b=>/^Following$/.test(btnText(b)) && (()=>{let c=b;for(let k=0;k<9&&c;k++){if((c.innerText||'').includes(name.slice(0,18)))return true;c=c.parentElement}return false})()); }
  if(!fb) return 'nocard';
  fb.click(); await w(1200);
  const dlg=[...document.querySelectorAll('[role=dialog]')].find(d=>/Follow settings/i.test(d.innerText));
  if(dlg){
    const opt=[...dlg.querySelectorAll('[role=radio],input[type=radio],label,[role=button],div')].find(e=>e.innerText&&e.innerText.trim().startsWith('Unfollow')&&e.innerText.length<80);
    if(!opt) return 'noopt';
    opt.click(); await w(500);
    const up=[...dlg.querySelectorAll('[role=button]')].find(b=>btnText(b)=='Update');
    if(!up) return 'noupdate';
    up.click(); await w(1200); return 'ok';
  }
  const mi=[...document.querySelectorAll('[role=menuitem]')].find(m=>/^Unfollow/i.test(m.innerText.trim()));
  if(mi){ mi.click(); await w(1200); const c=[...document.querySelectorAll('[role=dialog] [role=button]')].find(b=>/^(Unfollow|Confirm)$/i.test(btnText(b))); if(c){c.click(); await w(1000);} return 'ok-menu'; }
  if(/temporarily blocked|try again later|slow down/i.test(document.body.innerText)) return 'BLOCKED';
  return 'nomenu';
}
const ME='/'+location.pathname.split('/')[1];
const seen=new Set(); let idle=0;
while(!window.__prog.stop && idle<10){
  if(!/\/following/.test(location.href)){ window.__prog.stop=true; window.__prog.why='left page: '+location.href; break; }
  window.__prog.rounds++;
  const tab=[...document.querySelectorAll('a,[role=tab]')].find(e=>e.innerText.trim()=='All friends');
  let box=tab; for(let i=0;i<12&&box;i++){ if(box.querySelectorAll('img').length>10) break; box=box.parentElement; }
  const links=[...box.querySelectorAll('a[href]')].filter(a=>{const t=(a.innerText||'').trim(); return t && !/\n/.test(t) && !/^(All friends|Following|Friend requests|Find Friends|Add friend|\d+ mutual friends?)$/i.test(t) && !(p=>p===ME||p.startsWith(ME+'/'))(new URL(a.href).pathname)});
  let fresh=0;
  for(const a of links){
    if(window.__prog.stop || !/\/following/.test(location.href)) break;
    const name=a.innerText.trim(); const key=a.href.split('?')[0]+'|'+name;
    if(seen.has(key)) continue; seen.add(key); fresh++; window.__prog.seenN=seen.size;
    if(keep.test(name)){ window.__prog.kept.push(name); continue; }
    let r; try{ r=await one(a,name);}catch(e){ r='err:'+e.message }
    (r.startsWith('ok')?window.__prog.done:window.__prog.fail).push(name+(r.startsWith('ok')?'':' ['+r+']'));
    if(r==='BLOCKED'){ window.__prog.stop=true; break; }
    document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
    a.dispatchEvent(new MouseEvent('mouseout',{bubbles:true})); a.dispatchEvent(new MouseEvent('mouseleave',{bubbles:true}));
    await w(700);
  }
  const last=links[links.length-1]; if(last) last.scrollIntoView({block:'end'});
  window.scrollBy(0,1500); await w(1500); document.scrollingElement.scrollTop=document.scrollingElement.scrollHeight; await w(3000);
  idle = fresh? 0 : idle+1;
}
window.__prog.running=false;})()
}
