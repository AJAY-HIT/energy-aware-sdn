const {test}=require('node:test');
const assert=require('node:assert/strict');
const {paths,solve,links}=require('./topology.js');
test('chooses the known lowest power path for a single flow',()=>{
  const r=solve([50,0,0],12);
  assert.equal(r.best.power,15);
  assert.equal(r.fastest.delay,6*50);
  assert.equal(r.fastest.power,27);
});
test('no silent packet dropping on infeasible inputs',()=>{
  for(const r of [solve([120,0,0],12),solve([5,0,0],5),solve([100,100,100],20)]){
    assert.equal(r.best,null);assert.equal(r.count,0);
  }
});
test('all rates and shared links obey constraints',()=>{
  const rates=[45,20,30];
  const r=solve(rates,12);
  assert.ok(r.best.power<=r.fastest.power && r.fastest.delay<=r.best.delay);
  for(const plan of [r.best,r.fastest]){
    for(const edge of links){
      const sum=plan.routes.reduce((n,p,i)=>n+(p.edges.includes(edge.id)?rates[i]:0),0);
      assert.equal(plan.usage[edge.id],sum);
      assert.ok(sum<=edge.capacity);
    }
    assert.ok(plan.routes.every(p=>p.delay<=12));
  }
});
test('no flow means no active links',()=>assert.equal(solve([0,0,0],12).best.power,0));
test('candidate paths contain no loops',()=>{
  for(const p of paths('A','F',30,5))assert.equal(p.nodes.length,new Set(p.nodes).size);
});
test('negative rates rejected',()=>assert.throws(()=>solve([-1,9,3],10)));
