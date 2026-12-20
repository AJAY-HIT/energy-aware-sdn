const $=id=>document.getElementById(id);
const pos={A:[50,174],B:[210,46],C:[210,304],D:[490,46],E:[490,304],F:[650,174]};
let result,rates;
function diagram(usage){
  let lines='',labels='',nodes='';
  for(const {id,a,b,capacity} of links){
    const [x,y]=pos[a],[u,v]=pos[b], used=usage[id];
    const color=!used?'#b4bed2':used/capacity>=.85?'#b7510b':'#534ba5';
    const t=['BE','CD'].includes(id)?0.29:0.5;
    const cx=x+(u-x)*t,cy=y+(v-y)*t;
    lines+='<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+color+'" stroke-width="'+(used?5:2)+'" stroke-dasharray="'+(used?'none':'7 6')+'"/>';
    labels+='<g transform="translate('+cx+' '+cy+')"><rect x="-33" y="-12" width="66" height="24" rx="7" fill="white" stroke="'+color+'"/><text y="5" font-size="13">'+used+'/'+capacity+'</text></g>';
  }
  for(const [name,[x,y]] of Object.entries(pos))
    nodes+='<circle cx="'+x+'" cy="'+y+'" r="23" fill="#1e2644"/><text fill="white" font-weight="700" x="'+x+'" y="'+(y+6)+'">'+name+'</text>';
  $('network').innerHTML='<g text-anchor="middle">'+lines+labels+nodes+'</g>';
}
function draw(){
  if(!result.best)return;
  const policy=result[$('view').value];
  const total=rates.reduce((a,b)=>a+b,0);
  const mean=p=>total?(p.delay/total).toFixed(2):'0.00';
  $('stats').innerHTML=[['Active link power',policy.power+' W'],['Saving vs all on',((1-policy.power/result.allOn)*100).toFixed(1)+'%'],
    ['Mean delay',mean(policy)+' ms'],['Sleeping links',Object.values(policy.usage).filter(v=>!v).length+'/10']].map(([k,v])=>'<article><small>'+k+'</small><b>'+v+'</b></article>').join('');
  diagram(policy.usage);
  $('routes').innerHTML=policy.routes.map((p,i)=>'<tr>'+[demands[i].join(' → '),rates[i]+' Mbps',p.nodes.join(' → ')||'Idle',p.delay+' ms'].map(s=>'<td>'+s+'</td>').join('')+'</tr>').join('');
  $('compare').textContent='All links on: '+result.allOn+' W. Minimum power: '+result.best.power+' W at '+mean(result.best)+' ms. Minimum delay: '+result.fastest.power+' W at '+mean(result.fastest)+' ms.';
}
function run(){
  const values=Array.from(document.querySelectorAll('input'),x=>Number(x.value));
  rates=values.slice(0,3);
  result=solve(rates,values[3]);
  $('results').hidden=!result.best;
  $('status').className=result.best?'':'error';
  $('status').textContent=result.best?result.count+' feasible route combinations. All requested traffic served.':
    'No feasible assignment. Reduce a flow or raise the delay limit. No partial allocation is shown.';
  draw();
}
$('settings').onsubmit=e=>{e.preventDefault();run();};
$('view').onchange=draw;
$('settings').oninput=()=>{$('results').hidden=true;$('status').textContent='Select Optimize to apply these changes.';};
run();
