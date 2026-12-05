/* Preserve comparison expansion during multiplayer polling, without changing game state. */
(()=>{const open=new Set();function key(d){const row=d.closest('.qol-item');return (row?.querySelector('[data-item]')?.getAttribute('data-item')||row?.querySelector('[data-a^="equip:"]')?.getAttribute('data-a')||'')+'|'+(d.querySelector('.comparison-names')?.textContent||'')}
document.addEventListener('toggle',e=>{const d=e.target;if(!d.matches?.('details.gear-comparison-fixed')||!d.isConnected)return;if(d.open)open.add(key(d));else open.delete(key(d))},true);
const app=document.querySelector('#app');if(app)new MutationObserver(()=>{for(const d of app.querySelectorAll('details.gear-comparison-fixed'))if(open.has(key(d))&&!d.open)d.open=true}).observe(app,{childList:true,subtree:true});})();
