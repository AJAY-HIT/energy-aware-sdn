// Endpoints, shared capacity (Mbps), one-way latency (ms) and active power (W).
const links = [
  ['A','B',100,2,9], ['A','C',100,3,5], ['B','C',80,2,3],
  ['B','D',100,2,9], ['B','E',70,4,4], ['C','D',70,4,4],
  ['C','E',100,3,5], ['D','E',80,2,3], ['D','F',100,2,9], ['E','F',100,3,5]
].map(([a,b,capacity,ms,watts])=>({a,b,capacity,ms,watts,id:a+b}));
const demands=[['A','F'],['A','D'],['C','F']];
function paths(from,to,limit,rate) {
  const results=[];
  function walk(nodes,edges,delay) {
    const u=nodes.at(-1);
    if (u===to) { results.push({nodes,edges,delay}); return; }
    for (const link of links) {
      const v=link.a===u ? link.b : link.b===u ? link.a : null;
      if (!v || nodes.includes(v) || rate>link.capacity || delay+link.ms>limit) continue;
      walk([...nodes,v],[...edges,link.id],delay+link.ms);
    }
  }
  walk([from],[],0);
  return results;
}

// Exhaustive search is tractable only for the deliberately small teaching graph.
function solve(rates,limit) {
  if (rates.length!==3 || ![...rates,limit].every(n=>Number.isFinite(n) && n>=0))
    throw Error('Expected three nonnegative rates and a latency limit.');
  const choices=demands.map(([a,b],i)=>rates[i]===0 ?
    [{nodes:[],edges:[],delay:0}] : paths(a,b,limit,rates[i]));
  const capacity=Object.fromEntries(links.map(l=>[l.id,l.capacity]));
  const usage=Object.fromEntries(links.map(l=>[l.id,0]));
  const allOn=links.reduce((n,l)=>n+l.watts,0);
  let best=null,fastest=null,count=0;
  function search(selected,delay) {
    const i=selected.length;
    if (i===rates.length) {
      count++;
      const power=links.reduce((n,l)=>n+(usage[l.id]>0?l.watts:0),0);
      const candidate={routes:selected,usage:{...usage},power,delay};
      if (!best || power<best.power || (power===best.power && delay<best.delay)) best=candidate;
      if (!fastest || delay<fastest.delay || (delay===fastest.delay && power<fastest.power)) fastest=candidate;
      return;
    }
    for (const path of choices[i]) {
      if (path.edges.some(id=>usage[id]+rates[i]>capacity[id])) continue;
      for (const id of path.edges) usage[id]+=rates[i];
      search([...selected,path],delay+path.delay*rates[i]);
      for (const id of path.edges) usage[id]-=rates[i];
    }
  }
  search([],0);
  return {best,fastest,count,allOn};
}
if (typeof module!=='undefined') module.exports={links,demands,paths,solve};
