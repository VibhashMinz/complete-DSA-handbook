window.LEARNING=window.LEARNING||{};
window.LEARNING[15]={
problems:[
['303','Range Sum Query - Immutable','Easy','range-sum-query-immutable','Store prefix totals; subtract the prefix ending just before the queried interval.'],
['307','Range Sum Query - Mutable','Medium','range-sum-query-mutable','Maintain a range aggregate under point assignments; distinguish assignment from increment.'],
['1109','Corporate Flight Bookings','Medium','corporate-flight-bookings','Represent every booking by changes at its two boundaries, then reconstruct totals.'],
['315','Count of Smaller Numbers After Self','Hard','count-of-smaller-numbers-after-self','Scan from the right and maintain frequency summaries over ordered distinct values.'],
['850','Rectangle Area II','Hard','rectangle-area-ii','Sort vertical boundaries and maintain the actual covered length on the other axis.']
],
qs:[
['Many immutable range sum queries: best basic method?',['Lazy tree','Prefix sums','DFS','Sorting each query'],1,'Build once, then subtract prefix totals.'],
['Half-open range [l,r) length?',['r-l+1','r-l','r','l-r'],1,'The endpoint r is excluded.'],
['Point assignment a[i]=x with Fenwick requires?',['Add x','Add x-old','Add -x','Subtract prefix(n)'],1,'A point increment updates every containing block.'],
['Segment-tree merge must at least be?',['Associative with identity','Commutative only','Invertible always','Strictly increasing'],0,'A tree combines disjoint aggregates in consistent order.'],
['Lazy range sum addition of d over length L changes sum by?',['d','d+L','d*L','L'],2,'Every value grows by d.'],
['What does Fenwick bit[i] cover (one-based)?',['Always 1..i','i-lowbit(i)+1..i','i..n','Only i'],1,'Aligned binary block ends at i.'],
['kth Fenwick search requires?',['Sorted original values','Nonnegative frequencies','Distinct coordinates','Even n'],1,'Prefix counts must be monotone.'],
['Compress coordinates for union length, use?',['Rank difference only','Original coordinate difference','Number of active intervals','Integer division'],1,'Rank preserves order, not distance.'],
['Half-open intervals at same timestamp?',['Count starts first as peak','Group events before measuring next span','Count end as new interval','Ignore ends'],1,'A touching endpoint does not imply overlap.'],
['Why does coverage tree not push full cover tags?',['No overlapping rectangles','Children preserve independent partial coverage','Root never changes','All leaves equal'],1,'When full-node cover count becomes zero child summaries are still valid.']
],
mastery:['Choose static, batch or dynamic range structure from constraints','Use half-open bounds and identity values consistently','Implement difference array and square-root blocks','Build and query a segment tree and reason about merge order','Derive lazy range addition and chronological composition','Implement Fenwick linear build, updates and range queries','Derive dual Fenwick range updates and sums','Compress coordinates and count strict inversions','Use monotone frequency prefix selection','Sweep grouped events and calculate union length','Combine sweep with coverage tree for rectangle area','Finish all five practice problems and explain correctness'],
cards:[
['Static sums?','Prefix(r)-prefix(l); half-open.'],
['Batch additions?','D[l]+=delta, D[r]-=delta; reconstruct prefix.'],
['Segment invariant?','Node stores aggregate of its interval; parent merges children.'],
['Lazy sum delta?','Apply d*length to sum; retain d for descendants.'],
['Fenwick update vs prefix?','Add lowbit to climb during update; subtract lowbit to partition prefix.'],
['Two BIT prefix?','p*B1.prefix(p)-B2.prefix(p).'],
['Strict inversions?','Seen minus count ≤ current rank.'],
['kth search?','Largest prefix length whose count is <k; counts nonnegative.'],
['Sweep interval tie?','Group equal coordinates; active applies to next span.'],
['Coverage tree?','If local cover>0 use physical width, else children (or zero for leaf).']
],
lead:'Choose the right range-query structure, master lazy propagation and binary-indexed trees, and combine event sweeps with coordinate compression.',
challenge:'Mutable range sum',
challengeDesc:'Process [0,i,x] assignments and [1,l,r] half-open sum queries in order; return array of query answers. Inputs valid, including empty ranges; leave nums unchanged. JS runner supplies Fenwick if you do not define it.',
dartDraft:"List<int> mutableSum(List<int> nums,List<List<int>> ops) {\n  // Paste Fenwick from section 4.6, then process operations.\n  return [];\n}\nvoid main(){print(mutableSum([2,1,5,3,4],[[1,1,4],[0,2,7],[1,1,4],[1,0,5]]));}",
jsDraft:"function mutableSum(nums, ops) {\n  // Use Fenwick.from(nums), or implement your own.\n  return [];\n}",
testCases:[
[[2,1,5,3,4],[[1,1,4],[0,2,7],[1,1,4],[1,0,5]],[9,11,17]],
[[],[[1,0,0]],[0]],[[5],[[1,0,1],[0,0,-3],[1,0,1],[1,1,1]],[5,-3,0]],
[[1,2,3],[[0,1,2],[1,0,3],[0,1,2],[1,1,2]],[6,2]],
[[-5,-4,-3],[[1,0,3],[0,2,10],[1,0,3]],[-12,1]],
[[0,0,0],[[1,0,0],[1,0,3],[1,3,3]],[0,0,0]],
[[1,2],[[0,0,7]],[]],
[[1000000000,1000000000,1000000000],[[1,0,3]],[3000000000]],
[[2,4,6,8,10],[[1,2,5],[0,4,-2],[1,2,5],[1,0,1]],[24,12,2]],
[[7,1,9],[],[]]
]
};
function vizChapter15(el,kind){
 const frames=[],f=(html,msg)=>frames.push({html,msg});
 const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 const row=(label,a,active=[],offset=0)=>'<div class="array-scroll"><small>'+esc(label)+'</small><div class="array">'+a.map((v,i)=>'<div class="cell '+(active.includes(i+offset)?'active':'')+'"><span class="idx">'+(i+offset)+'</span><b>'+esc(v)+'</b></div>').join('')+'</div></div>';
 const stats=(...pairs)=>'<div class="map-grid">'+pairs.map(([k,v])=>'<span>'+esc(k)+' = '+esc(v)+'</span>').join('')+'</div>';
 let title='';
 if(kind==='seg15'){
   title='Segment tree · query and point assignment';
   const a=[2,1,5,3,4,2,6,1],t=[0,...Array(7).fill(0),...a];
   for(let i=7;i>0;i--)t[i]=t[2*i]+t[2*i+1];
   const show=(act=[])=>[1,2,4,8].map(j=>row('Tree level',t.slice(j,2*j),act,j)).join('');
   f(show(),'Every internal node is the sum of its children.');
   let l=9,r=15,sum=0;
   while(l<r){if(l%2){sum+=t[l];f(show([l])+stats(['sum',sum]),'Consume left boundary '+l);l++;}
     if(r%2){r--;sum+=t[r];f(show([r])+stats(['sum',sum]),'Consume right boundary '+r);}
     l=Math.floor(l/2);r=Math.floor(r/2);}
   f(show()+stats(['query [1,7)',sum]),'Disjoint cover gives 21.');
   let p=10;t[p]=7;f(show([p]),'Assign leaf 10 = 7.');
   while(p>1){p=Math.floor(p/2);t[p]=t[2*p]+t[2*p+1];f(show([p]),'Pull parent '+p+' from its children.');}
   f(show([1])+stats(['root',t[1]]),'Root sum is 26; query [1,7) now 23.');
 }else if(kind==='lazy15'){
   title='Lazy range addition · deferred descendants';
   let t=[0,24,11,13,3,8,6,7],tag=0;
   const show=act=>row('Nodes 1..7',t.slice(1),act,1)+stats(['pending at node 2',tag]);
   f(show([]),'Start with exact tree aggregates.');
   tag=3;t[2]+=3*4;t[1]=t[2]+t[3];f(show([1,2]),'Add 3 to [0,4); adjust covered sum and root, defer children.');
   f(show([2])+stats(['query [0,4)',t[2]]),'Full-cover query reads node 2 without pushing.');
   t[4]+=tag*2;t[5]+=tag*2;tag=0;f(show([2,4,5]),'Partial query needs push: each size-2 child receives +6 to its sum.');
   f(show([4])+stats(['query [0,2)',t[4]]),'Result 9. Child tags remain pending until needed; parent now has no pending tag.');
 }else if(kind==='bit15'||kind==='challenge15'){
   const challenge=kind==='challenge15';
   title=challenge?'Mutable sums · delta update':'Fenwick · binary block traversal';
   const a=challenge?[2,1,5,3,4]:[2,1,5,3,4,2,6,1],b=[0,...a],n=a.length;
   for(let i=1;i<=n;i++){const p=i+(i&-i);if(p<=n)b[p]+=b[i];}
   const show=(act=[])=>row('Array',a)+row('Fenwick (one-based)',b.slice(1),act,1);
   const prefix=end=>{let s=0;for(let i=end;i>0;i-=i&-i){s+=b[i];f(show([i])+stats(['prefix end',end],['running sum',s],['lowbit',i&-i]),'Consume aligned block ending at '+i+'.');}return s;};
   f(show(),'Each entry contains its assigned binary-aligned block.');
   if(challenge){const result=prefix(4)-prefix(1);f(show()+stats(['sum [1,4)',result]),'Subtract prefixes: 11-2=9.');}
   else {const result=prefix(7);f(show()+stats(['prefix(7)',result]),'Blocks 7,6,4 partition the prefix.');}
   a[2]=7;for(let i=3;i<=n;i+=i&-i){b[i]+=2;f(show([i]),'Point assignment 5→7 means add +2 to block '+i+'.');}
   if(challenge){const result=prefix(4)-prefix(1);f(show()+stats(['sum [1,4)',result]),'Now 13-2=11.');const total=prefix(5);f(show()+stats(['sum [0,5)',total]),'Final total 17.');}
   else f(show(),'Only containing blocks 3,4,8 changed.');
 }else if(kind==='sweep15'){
   title='Sweep · grouped events';
   const intervals=[[1,4],[2,5],[4,7],[8,9]],m=new Map();
   for(const [l,r] of intervals){m.set(l,(m.get(l)||0)+1);m.set(r,(m.get(r)||0)-1);}
   const xs=[...m.keys()].sort((a,b)=>a-b);
   let active=0,peak=0,length=0,prev=xs[0];
   const show=(i=-1)=>row('Event coordinates',xs,[i])+row('Net changes',xs.map(x=>m.get(x)),[i])+stats(['active',active],['peak',peak],['covered length',length]);
   f(show(),'Group +1 starts and −1 ends at each coordinate.');
   xs.forEach((x,i)=>{if(active>0)length+=x-prev;active+=m.get(x);peak=Math.max(peak,active);f(show(i),'Advance to '+x+', account for previous span before applying net change.');prev=x;});
   f(show(),'Peak 2; union length 7.');
 }else if(kind==='compress15'){
   title='Coordinate compression · equality and order';
   const a=[1000000000,-4,20,-4,600],xs=[...new Set(a)].sort((a,b)=>a-b),ranks=[];
   f(row('Input',a),'Only four distinct coordinates; do not allocate a billion slots.');
   f(row('Sorted distinct',xs),'Assign ordered ranks 0 through 3.');
   a.forEach((x,i)=>{const r=xs.indexOf(x);ranks.push(r);f(row('Input',a,[i])+row('Sorted distinct',xs,[r])+row('Ranks so far',ranks,[i]),x+' maps to '+r+'.');});
   f(row('Ranks',ranks),'Physical distances are not preserved.');
 }
 let i=0;
 function draw(){const d=frames[i];if(!d)return;el.innerHTML='<div class="widget"><div class="section-head" style="margin:0"><h3>'+title+'</h3><small>Step '+(i+1)+' / '+frames.length+'</small></div>'+d.html+'<div class="widget-result">'+esc(d.msg)+'</div><div class="buttons"><button class="btn secondary" data-s="-1" '+(!i?'disabled':'')+'>Previous</button><button class="btn" data-s="1" '+(i===frames.length-1?'disabled':'')+'>Next step</button><button class="btn secondary" data-reset>Reset</button></div></div>';el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{i=Math.max(0,Math.min(frames.length-1,i+Number(b.dataset.s)));draw()});el.querySelector('[data-reset]').onclick=()=>{i=0;draw()};}
 draw();
}
