// Room-local economy, quests and PvP statistics. No external dependencies.
module.exports=function(r,id,b,token){
 const p=r.players.get(id), x=p?.rpg; if(!p)throw Error('Nur Spieler');
 const market=r.market||(r.market=[]); const quest=()=>({kills:3,damage:500});
 const progress=()=>({kills:x?.kills||0,damage:x?.damage||0});
 if(b.op==='list'){} else {
 if(!x||p.eliminated||!r.training||r.pausedAt)throw Error('Nur während des aktiven Dungeons');
 const t=r.training.get(id);if(!t||!['scoreboard','ready'].includes(t.phase))throw Error('Nur in der Ausrüstungspause');
 if(b.op==='claim'){let k=b.quest;if(!Object.hasOwn(quest(),k)||progress()[k]<quest()[k]||(x.claimed||[]).includes(k))throw Error('Quest nicht erfüllt');(x.claimed||(x.claimed=[])).push(k);x.gold+=75;x.materials+=2;}
 else if(b.op==='sell'){let item=x.inventory.find(i=>i.id===b.item);let price=Number(b.price);if(!item||item.locked||Object.values(x.gear).some(i=>i.id===item.id)||!Number.isInteger(price)||price<1||price>1000||market.length>=100)throw Error('Angebot ungültig');x.inventory=x.inventory.filter(i=>i.id!==item.id);market.push({key:token(),owner:id,item,price});}
 else if(b.op==='buy'||b.op==='cancel'){let i=market.findIndex(a=>a.key===b.key),a=market[i];if(!a)throw Error('Angebot fehlt');if(b.op==='cancel'){if(a.owner!==id)throw Error('Nicht dein Angebot');x.inventory.push(a.item);}else{let seller=r.players.get(a.owner);if(a.owner===id||!seller?.rpg||x.gold<a.price)throw Error('Kauf nicht möglich');x.gold-=a.price;seller.rpg.gold+=a.price;x.inventory.push(a.item);}market.splice(i,1);}
 else throw Error('Unbekannte Aktion');
 }
 return {gold:x?.gold||0,quests:Object.entries(quest()).map(([key,target])=>({key,target,progress:progress()[key],claimed:(x?.claimed||[]).includes(key)})),market:market.map(a=>({key:a.key,item:a.item,price:a.price,own:a.owner===id,seller:r.players.get(a.owner)?.name||'Spieler'})),items:(x?.inventory||[]).filter(i=>!Object.values(x.gear).some(a=>a.id===i.id)),ranking:[...r.players.values()].map(p=>({name:p.name,wins:p.pvpWins||0,losses:p.pvpLosses||0,bounty:Math.min(100,(p.pvpStreak||0)*20)})).sort((a,b)=>b.wins-a.wins)};
};
