window.LEARNING=window.LEARNING||{};
window.LEARNING[13]={
problems:[
['860','Lemonade Change','Easy','lemonade-change','Preserve the most versatile denomination whenever multiple change combinations are available.'],
['57','Insert Interval','Medium','insert-interval','Separate intervals before the new range, overlapping it, and after it.'],
['55','Jump Game','Medium','jump-game','Maintain the farthest index that can be reached from positions already reachable.'],
['135','Candy','Hard','candy','Think about local constraints from the left and right independently.'],
['630','Course Schedule III','Hard','course-schedule-iii','When elapsed time violates a deadline, consider which selected duration is most expensive.']
],
qs:[
['What must justify a greedy choice?',['It is fast','It belongs to some optimal solution','Sorting always works','It chooses largest input'],1,'A safe greedy choice must preserve a globally optimal solution.'],
['Sort by which key for maximum compatible activities?',['Start','Duration','Finish','Value'],2,'Earliest finish leaves greatest remaining time.'],
['Closed [1,3] and [3,5] overlap?',['Yes','No','Only if equal lengths','Cannot tell'],0,'Both contain endpoint 3.'],
['Half-open [1,3) and [3,5) overlap?',['Yes','No','Only if sorted','Always conflict'],1,'End of first is excluded; back-to-back allowed.'],
['Minimum meeting rooms equals?',['Number of merged intervals','Maximum simultaneous active meetings','Shortest meeting length','Maximum selected non-overlapping count'],1,'Overlap lower bound is attainable by reusing freed rooms.'],
['Jump Game II commits a jump when?',['Every i','Every time farthest grows','Current reachable layer exhausted','Only after unreachable index'],2,'One jump extends to next BFS-like frontier.'],
['Gas station reset condition?',['Tank == 0','Tank < 0','Total positive','Every station'],1,'Negative prefix eliminates candidate and intervening starts.'],
['Fractional knapsack sort by?',['Weight ascending','Value descending','Value/weight descending','Deadline'],2,'Exchange equal weight to highest density.'],
['If intervals have arbitrary profit, earliest finish suffices?',['Always','No, weighted scheduling generally uses DP','Only with nested intervals','Always with heap'],1,'Max count and max value are different objectives.'],
['Min arrows for closed intervals chooses?',['Earliest right endpoint','Largest start','Every midpoint','All endpoints'],0,'Rightmost position in earliest-ending unhit range is safe.']
],
mastery:['Explain greedy choice, optimal substructure and exchange proof','State closed and half-open interval contracts','Merge, insert and intersect interval lists','Prove earliest finish maximizes compatible activity count','Solve minimum arrow stabbing and meeting rooms','Schedule released events with earliest deadline heap','Prove Jump I/II reachability frontier invariants','Prove gas station prefix reset','Use last-occurrence partition frontier','Distinguish fractional from 0/1 knapsack','Use unit-deadline jobs and understand cooldown bound','Derive min-removals progression and solve practice ladder'],
cards:[
['Greedy proof toolkit?','Exchange, stays-ahead, lower bound + construction, prefix elimination.'],
['Merge intervals sort key?','Start; extend last end with max if overlap.'],
['Activity selection sort key?','End; keep earliest compatible finish.'],
['Half-open meeting tie?','End processed before start.'],
['Closed arrow tie?','If start equals arrow, already hit.'],
['Jump II frontier?','CurrentEnd is farthest with current jumps; farthest accumulates next layer.'],
['Gas station condition?','Sum gas-cost nonnegative; choose after minimum prefix.'],
['Fractional vs 0/1?','Density greedy for divisible goods; indivisible generally DP.'],
['Unit-deadline jobs?','Min-heap of accepted profits, discard weakest if count exceeds deadline.'],
['Weighted interval scheduling?','DP over sorted end times + binary search predecessor.']
],
lead:'Prove safe local choices, master interval boundary contracts, optimize schedules and apply frontier greedy patterns without overgeneralizing.',
challenge:'Non-overlapping Intervals',
challengeDesc:'Return minimum removals so remaining half-open, nonempty intervals [s,e) do not overlap. Touching endpoints are compatible. Input order arbitrary; negative endpoints and duplicates allowed. Do not mutate input.',
dartDraft:"int eraseOverlapIntervals(List<List<int>> intervals) {\n  // Maximize number of compatible intervals kept.\n  return 0;\n}\n\nvoid main() { print(eraseOverlapIntervals([[1,2],[2,3],[1,3]])); }",
jsDraft:"function eraseOverlapIntervals(intervals) {\n  // Maximize number of compatible intervals kept.\n  return 0;\n}",
testCases:[
[[],0],[[[1,2]],0],[[[1,2],[2,3],[3,4]],0],[[[1,2],[1,2],[1,2]],2],
[[[1,10],[2,3],[3,4],[4,5]],1],[[[-5,-2],[-2,0],[-1,3]],1],
[[[1,2],[2,3],[3,4],[1,3]],1],[[[3,4],[1,2],[2,3]],0],
[[[0,10],[2,8],[3,5],[5,6]],2],[[[-1000000000,0],[0,1000000000],[-1,1]],1]
]
};
function vizChapter13(el,kind){
 const frames=[],f=(html,msg)=>frames.push({html,msg});
 const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 const row=(label,a,active=[])=>'<div class="array-scroll"><small>'+esc(label)+'</small><div class="array">'+(a.length?a.map((v,i)=>'<div class="cell '+(active.includes(i)?'active':'')+'"><span class="idx">'+i+'</span><b>'+esc(v)+'</b></div>').join(''):'<span class="muted">empty</span>')+'</div></div>';
 const stats=(...pairs)=>'<div class="map-grid">'+pairs.map(([k,v])=>'<span>'+esc(k)+' = '+esc(v)+'</span>').join('')+'</div>';
 function intervals(a,active=[],done=[],point=null,closed=false){
  const lo=Math.min(...a.map(x=>x[0]),point??Infinity),hi=Math.max(...a.map(x=>x[1]),point??-Infinity),span=Math.max(hi-lo,1);
  const pct=x=>((x-lo)/span*100);
  const ticks=Array.from({length:Math.min(9,span+1)},(_,i)=>lo+Math.round(i*span/Math.max(1,Math.min(8,span))));
  return '<div class="interval-scroll"><div class="interval-chart"><div class="interval-axis">'+ticks.map(t=>'<span style="left:'+pct(t)+'%">'+t+'</span>').join('')+'</div>'+
   a.map(([s,e],i)=>'<div class="interval-line"><small>'+esc((closed?'[':'[')+s+','+e+(closed?']':')'))+'</small><div class="interval-track">'+(point!==null?'<i class="interval-marker" style="left:'+pct(point)+'%"></i>':'')+'<b class="interval-bar '+(active.includes(i)?'interval-active':done.includes(i)?'interval-done':'')+'" style="left:'+pct(s)+'%;width:'+Math.max(1,pct(e)-pct(s))+'%"></b></div></div>').join('')+'</div></div>';
 }
 let title='';
 if(kind==='merge13'){
  title='Merge intervals · sorted by start';const a=[[1,3],[2,6],[8,10],[9,12]],out=[];
  f(intervals(a,[],[],null,true),'Closed intervals sorted by start.');
  for(let i=0;i<a.length;i++){const [s,e]=a[i];let msg;if(!out.length||s>out.at(-1)[1]){out.push([s,e]);msg='Start a new disjoint range.';}else{out.at(-1)[1]=Math.max(out.at(-1)[1],e);msg='Extend current merged end.';}f(intervals(a,[i],[],null,true)+row('Current union',out.map(x=>x.join('–'))),msg);}
  f(row('Merged result',out.map(x=>x.join('–'))),'Final union: [1,6], [8,12].');
 }else if(kind==='activity13'||kind==='erase13'){
  const erase=kind==='erase13';title=erase?'Minimum removals · keep earliest finish':'Activity selection · earliest finish';
  const a=(erase?[[1,2],[2,3],[3,4],[1,3]]:[[1,5],[1,3],[3,4],[4,6]]).sort((x,y)=>x[1]-y[1]),chosen=[];let end=null;
  f(intervals(a),'Sort by finish, not start.');for(let i=0;i<a.length;i++){const [s,e]=a[i];const take=end===null||s>=end;if(take){chosen.push(i);end=e;}f(intervals(a,[i],chosen,end)+stats(['kept',chosen.length],['last finish',end]),take?'Keep: compatible with previous finish.':'Skip: overlaps last selected activity.');}
  f(intervals(a,[],chosen)+stats([erase?'removals':'kept',erase?a.length-chosen.length:chosen.length]),erase?'Remove n minus number kept.':'Earliest finish maximizes count.');
 }else if(kind==='rooms13'){
  title='Meeting rooms · ends before starts at ties';const a=[[0,5],[1,3],[3,6],[4,7]],events=a.flatMap(([s,e],i)=>[[s,1,i],[e,-1,i]]).sort((x,y)=>x[0]-y[0]||x[1]-y[1]);const active=new Set();let best=0;
  f(intervals(a),'Sweep across endpoints.');for(const [t,delta,i] of events){if(delta===1)active.add(i);else active.delete(i);best=Math.max(best,active.size);f(intervals(a,[...active],[],t)+stats(['time',t],['active',active.size],['peak',best]),delta===1?'Start meeting '+i+'.':'End meeting '+i+'; release room.');}
  f(stats(['minimum rooms',best]),'Peak overlap is '+best+'.');
 }else if(kind==='jump13'){
  title='Jump Game II · frontier layers';const a=[2,3,1,1,4];let far=0,end=0,jumps=0;
  f(row('Jump lengths',a,[0])+stats(['current end',end],['next reach',far]),'Start at index 0.');for(let i=0;i<a.length-1;i++){far=Math.max(far,Math.min(a.length-1,i+a[i]));f(row('Jump lengths',a,[i])+stats(['current end',end],['next reach',far],['jumps',jumps]),'Scan reachable index '+i+'.');if(i===end){jumps++;end=far;f(row('Jump lengths',a,[end])+stats(['jumps',jumps],['new frontier',end]),'Complete layer, commit one jump.');if(end===a.length-1)break;}}
  f(stats(['minimum jumps',jumps]),'Reach target in 2 jumps.');
 }else if(kind==='gas13'){
  title='Gas station · prefix reset';const gas=[1,2,3,4,5],cost=[3,4,5,1,2],d=gas.map((v,i)=>v-cost[i]);let start=0,tank=0,total=0;
  f(row('gas − cost',d),'Check every prefix; total must be nonnegative.');
  for(let i=0;i<d.length;i++){tank+=d[i];total+=d[i];f(row('gas − cost',d,[i])+stats(['candidate',start],['tank',tank],['total',total]),'Visit '+i+'.');if(tank<0){start=i+1;tank=0;f(row('gas − cost',d,[start])+stats(['new candidate',start],['tank',tank]),'Failed prefix: skip all starts through '+i+'.');}}
  f(stats(['start',total<0?-1:start],['total',total]),'Total nonnegative and final candidate follows minimum prefix.');
 }else if(kind==='partition13'){
  title='Partition labels · close last occurrence';const s='abacbcdeed',last=new Map(),out=[];for(let i=0;i<s.length;i++)last.set(s[i],i);let start=0,end=0;
  f(row('Characters',[...s])+row('Last positions',[...last].map(([c,i])=>c+':'+i)),'Build last occurrence table.');
  for(let i=0;i<s.length;i++){end=Math.max(end,last.get(s[i]));f(row('Characters',[...s],[i,end])+stats(['segment start',start],['required end',end])+row('Completed lengths',out),'Extend required end for '+s[i]+'.');if(i===end){out.push(i-start+1);start=i+1;f(row('Completed lengths',out),'All current characters contained: cut.');}}
  f(row('Answer',out),'Maximum number of valid parts.');
 }else if(kind==='arrows13'){
  title='Minimum arrows · earliest right endpoint';const a=[[1,3],[2,5],[4,7],[7,9]].sort((x,y)=>x[1]-y[1]),hits=[];let arrow=null,count=0;
  f(intervals(a,[],[],null,true),'Sort closed ranges by right endpoint.');for(let i=0;i<a.length;i++){const [s,e]=a[i];let msg;if(arrow===null||s>arrow){arrow=e;count++;msg='New arrow at '+arrow+'.';}else msg='Existing arrow hits interval.';hits.push(i);f(intervals(a,[i],hits,arrow,true)+stats(['arrows',count]),msg);}
  f(stats(['min arrows',count]),'Touching at 7 is hit by same arrow.');
 }else if(kind==='events13'){
  title='Maximum events · earliest available deadline';const a=[[1,2],[1,1],[2,4],[4,4],[100,100]],heap=[];let day=0,i=0,count=0;
  f(intervals(a,[],[],null,true),'Each event consumes one chosen day, not its whole window.');
  while(i<a.length||heap.length){if(!heap.length&&i<a.length&&day<a[i][0]){day=a[i][0];f(row('Next day',[day]),'Jump over idle days.');}while(i<a.length&&a[i][0]<=day)heap.push(a[i++][1]);heap.sort((a,b)=>a-b);while(heap.length&&heap[0]<day)heap.shift();f(row('Available deadlines',heap)+stats(['day',day]),'Discard expired events; earliest deadline at front.');if(heap.length){const e=heap.shift();count++;f(stats(['day',day],['attend deadline',e],['attended',count]),'Attend one event and advance a day.');day++;}}
  f(stats(['max events',count]),'All possible events processed.');
 }else if(kind==='fraction13'){
  title='Fractional knapsack · descending density';const a=[[10,60],[20,100],[30,120]];let remain=50,value=0;const out=[];
  f(row('Weight:value',a.map(e=>e.join(':')))+stats(['capacity',remain]),'Sort by value density 6, 5, 4.');
  for(const [w,v] of a){const take=Math.min(remain,w);remain-=take;value+=take*v/w;out.push(take+'/'+w);f(row('Fractions taken',out)+stats(['remain',remain],['value',value]),'Take '+take+' of weight '+w+'.');}f(stats(['optimal fractional value',value]),'Fractional optimum 240; 0/1 optimum differs.');
 }else if(kind==='cool13'){
  title='Task scheduler · identical cooldown 2';const tasks=['A','A','A','B','B','B'],schedule=['A','B','idle','A','B','idle','A','B'];
  f(row('Tasks',tasks),'Both A and B occur 3 times; cooldown 2 requires two other slots between repeats.');
  f(row('Block anchors',['A','_','_','A','_','_','A']), 'Two full blocks of width 3, then final A.');
  f(row('Schedule',schedule)+stats(['tasks',6],['bound',(3-1)*(2+1)+2]),'B fills available gaps; remaining slots idle.');f(stats(['minimum slots',8]),'max(total tasks, (f−1)(c+1)+m) = 8.');
 }
 let i=0;function draw(){const data=frames[i];if(!data)return;el.innerHTML='<div class="widget"><div class="section-head" style="margin:0"><h3>'+title+'</h3><small>Step '+(i+1)+' / '+frames.length+'</small></div>'+data.html+'<div class="widget-result">'+esc(data.msg)+'</div><div class="buttons"><button class="btn secondary" data-s="-1" '+(!i?'disabled':'')+'>Previous</button><button class="btn" data-s="1" '+(i===frames.length-1?'disabled':'')+'>Next step</button><button class="btn secondary" data-reset>Reset</button></div></div>';el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{i=Math.max(0,Math.min(frames.length-1,i+Number(b.dataset.s)));draw()});el.querySelector('[data-reset]').onclick=()=>{i=0;draw()};}
 draw();
}
