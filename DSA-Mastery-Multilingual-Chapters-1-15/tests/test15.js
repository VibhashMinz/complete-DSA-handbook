const fs=require('fs'),vm=require('vm'),assert=require('assert').strict;
const c=vm.createContext({window:{},localStorage:{getItem:()=>JSON.stringify({activeChapter:14,chapter14:{notes:'fourteen',drafts:{java:'old java'}}})},document:{querySelector:()=>null},console});
for(let i=1;i<=15;i++){vm.runInContext(fs.readFileSync('chapters/'+String(i).padStart(2,'0')+'.js','utf8'),c);if(i>1)vm.runInContext(fs.readFileSync('assets/chapter'+i+'.js','utf8'),c)}
for(const f of ['language-data.js','code-tools.js'])vm.runInContext(fs.readFileSync('assets/'+f,'utf8'),c);
const d=c.window.MULTI_CODE;
const A=new Function(Array.from({length:14},(_,i)=>d['15.'+(i+1)].js).join('\n')+'\nreturn {prefixSums,staticSum,batchAdd,SqrtSum,SegmentSum,LazySum,SparseMin,Fenwick,RangeFenwick,coordinates,inversions,kth,sweepStats,rectangleArea,mutableSumBrute,mutableSumPrefix,mutableSum}')();
let seed=123456;const rnd=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>12)%n,sum=a=>a.reduce((s,x)=>s+x,0);
for(let trial=0;trial<260;trial++){
 const n=rnd(40),a=Array.from({length:n},()=>rnd(41)-20),orig=a.slice(),b=a.slice(),laz=a.slice(),rbase=Array(n).fill(0);
 const sqrt=new A.SqrtSum(a),seg=new A.SegmentSum(a),bit=A.Fenwick.from(a),lazy=new A.LazySum(a),dual=new A.RangeFenwick(n),st=new A.SparseMin(a),p=A.prefixSums(a);
 const ops=[],batch=[];
 for(let j=0;j<40;j++){
  let l=rnd(n+1),r=rnd(n+1);if(l>r)[l,r]=[r,l];
  const x=rnd(41)-20,i=n?rnd(n):0;
  if(n&&rnd(2)){
   ops.push([0,i,x]);sqrt.set(i,x);seg.set(i,x);bit.add(i,x-b[i]);b[i]=x;
  }else{
   ops.push([1,l,r]);const expected=sum(b.slice(l,r));
   for(const s of [sqrt,seg,bit])assert.equal(s.query(l,r),expected);
  }
  if(l<r)assert.equal(st.query(l,r),Math.min(...a.slice(l,r)));
  assert.equal(A.staticSum(p,l,r),sum(a.slice(l,r)));
  lazy.add(l,r,x);dual.add(l,r,x);batch.push([l,r,x]);
  for(let k=l;k<r;k++){laz[k]+=x;rbase[k]+=x;}
  let ql=rnd(n+1),qr=rnd(n+1);if(ql>qr)[ql,qr]=[qr,ql];
  assert.equal(lazy.query(ql,qr),sum(laz.slice(ql,qr)));
  assert.equal(dual.query(ql,qr),sum(rbase.slice(ql,qr)));
  if(n)assert.equal(dual.point(i),rbase[i]);
 }
 assert.deepEqual(A.batchAdd(a,batch),laz);
 const expected=A.mutableSumBrute(a,ops);assert.deepEqual(A.mutableSumPrefix(a,ops),expected);assert.deepEqual(A.mutableSum(a,ops),expected);assert.deepEqual(a,orig);
 let inv=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(a[i]>a[j])inv++;
 assert.equal(A.inversions(a),inv);
 const freq=a.map(x=>Math.abs(x)%4),f=A.Fenwick.from(freq),all=freq.flatMap((v,i)=>Array(v).fill(i));
 for(let k=0;k<=all.length+1;k++)assert.equal(A.kth(f,k),all[k-1]??-1);
 const ivs=Array.from({length:rnd(10)},()=>{let l=rnd(10)-5,r=rnd(10)-5;return [Math.min(l,r),Math.max(l,r)]});
 let peak=0,length=0;for(let x=-5;x<5;x++){const count=ivs.filter(([l,r])=>l<=x&&x<r).length;peak=Math.max(peak,count);length+=count>0;}
 assert.deepEqual(A.sweepStats(ivs),[peak,length]);
 const rects=Array.from({length:rnd(10)},()=>{let x=rnd(10)-5,y=rnd(10)-5,w=rnd(5),h=rnd(5);return [x,y,x+w,y+h]});
 const cells=new Set();for(const [x,y,X,Y] of rects)for(let i=x;i<X;i++)for(let j=y;j<Y;j++)cells.add(i+','+j);
 assert.equal(A.rectangleArea(rects),cells.size);
}
const app=fs.readFileSync('assets/app.js','utf8'),fn=app.slice(app.indexOf('function runJS15('),app.indexOf('\nfunction ',app.indexOf('function runJS15(')+1));const expr=fn.slice(fn.indexOf('const harness=')+'const harness='.length,fn.indexOf(';try{url='));
const hc=vm.createContext({tests:JSON.stringify(c.window.LEARNING[15].testCases)}),harness=vm.runInContext(expr,hc);
for(const source of [d['15.14'].js,d['15.6'].js+'\n'+d['15.14'].js]){
 const ctx=vm.createContext({result:null});vm.runInContext('self=globalThis;self.postMessage=(m)=>{result=m};',ctx);vm.runInContext(source+harness+'\nself.onmessage();',ctx,{timeout:1000});assert.equal(ctx.result.split('\n').filter(x=>x.startsWith('PASS')).length,10,ctx.result);
}
for(const k of ['seg15','lazy15','bit15','sweep15','compress15','challenge15']){
 const controls={next:{dataset:{s:'1'}},prev:{dataset:{s:'-1'}},reset:{}};const el={innerHTML:'',querySelector(){return controls.reset},querySelectorAll(){return [controls.prev,controls.next]}};c.el=el;c.kind=k;vm.runInContext('vizChapter15(el,kind)',c);
 const steps=Number(el.innerHTML.match(/Step 1 \/ (\d+)/)[1]);assert(steps>=3);
 for(let i=1;i<steps;i++){controls.next.onclick();assert(el.innerHTML.includes('Step '+(i+1)+' / '+steps));}
 controls.prev.onclick();assert(el.innerHTML.includes('Step '+(steps-1)+' / '+steps));controls.reset.onclick();assert(el.innerHTML.includes('Step 1 / '+steps));
}
const clean=app.slice(app.indexOf('function cleanChapter('),app.indexOf("$('#import').onchange"));vm.runInContext(app.slice(0,app.indexOf("$('#theme').onclick"))+'\n'+clean,c);
assert.equal(vm.runInContext('state.chapter14.notes',c),'fourteen');
assert.equal(vm.runInContext('state.chapter15.notes',c),'');
assert.equal(vm.runInContext('availableChapters().length',c),15);
assert.equal(c.window.CHAPTERS[15].sections.length,7);assert.equal((c.window.CHAPTERS[15].html.match(/class="code-wrap"/g)||[]).length,14);
assert.equal(Object.keys(d).length,258);assert.equal(c.window.LEARNING[15].problems.length,5);
assert(app.indexOf("k.endsWith('15')")<app.indexOf("k.endsWith('5')"));
console.log('PASS 260 randomized JS batches, 20 worker tests, 6 visualizer sequences, 15 chapters, 258 template groups and progress migration');
