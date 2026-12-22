window.LEARNING=window.LEARNING||{};
window.LEARNING[9]={
problems:[
['703','Kth Largest Element in a Stream','Easy','kth-largest-element-in-a-stream','Keep a small heap whose root is the weakest retained candidate.'],
['347','Top K Frequent Elements','Medium','top-k-frequent-elements','Separate counting distinct values from selecting the top-ranked entries.'],
['373','Find K Pairs with Smallest Sums','Medium','find-k-pairs-with-smallest-sums','Imagine one sorted row per first-array value and track only its frontier.'],
['295','Find Median from Data Stream','Hard','find-median-from-data-stream','Divide values into two ordered halves and maintain their boundaries.'],
['632','Smallest Range Covering Elements from K Lists','Hard','smallest-range-covering-elements-from-k-lists','Keep one frontier from each source and track the maximum alongside the heap minimum.']
],
qs:[
['What is the min-heap invariant?',['All positions globally sorted','Every parent <= its children','Left < parent < right','Every sibling equal'],1,'Heap order constrains parent-child edges only.'],
['Parent index for zero-based i>0?',['2*i+1','i/2 rounded up','floor((i-1)/2)','i-1'],2,'Array-based complete-tree indexing.'],
['Why choose the smaller child during min-heap sift down?',['To preserve sibling order','Other child must not outrank the new parent','To skip all descendants','To find target key'],1,'The best child can safely replace the parent.'],
['Bottom-up heapify time?',['O(log n)','O(n)','O(n log n)','O(n²)'],1,'Most internal nodes have small height; weighted sum is linear.'],
['For k largest, what heap stores accepted items?',['Max-heap','Min-heap','FIFO','Sorted linked list only'],1,'Root is weakest retained candidate.'],
['Running median partition?',['Both heaps max','Lower min, upper max','Lower max, upper min','Every value in both'],2,'Expose both boundaries.'],
['K-way merge heap size for K sorted sources?',['All N records','At most K','Exactly N/K','Always 1'],1,'One frontier per nonempty source.'],
['Why not mutate a queued priority in place?',['Heap order may become invalid','Arrays cannot mutate','Heap becomes sorted','All values disappear'],0,'Comparator does not trigger automatic reheapification.'],
['Lazy deletion can retain how much physical storage after U updates?',['Always O(1)','Always active count','O(U) worst case','O(log U)'],2,'Stale non-root entries need not be removed immediately.'],
['Bounded kth-largest time and extra space?',['O(n²), O(1)','O(n log(k+1)), O(k)','O(k), O(n)','O(log n), O(1)'],1,'Process n values with a size-k heap.']
],
mastery:['Explain heap vs priority queue vs BST','Derive parent and child index formulas','Implement sift up, sift down and bottom-up heapify','Explain O(n) heapify and O(log n) update bounds','Use bounded heaps for top-k and kth stream','Handle tie comparators and frequency ranking','Maintain two heap order and size for median','Merge sorted sources and pair-sum frontiers','Track meeting resources and prove merge-cost greedy choice','Understand lazy expiry, versions and indexed heap updates','Solve all five practice problems and justify the kth-largest progression'],
cards:[
['Priority queue abstraction?','Remove highest-priority item according to a comparator.'],
['Complete binary heap indices?','Parent floor((i-1)/2), left 2i+1, right 2i+2.'],
['Heap order vs sorted order?','Every parent outranks children; array iteration is not sorted.'],
['Bottom-up heapify?','Sift down internal nodes in reverse order, O(n).'],
['Keep k largest?','Min-heap of size k; root is kth largest.'],
['Median partition invariant?','Low max-heap, high min-heap; low <= high and low equal or one larger.'],
['K-way merge invariant?','Heap has one unseen head per nonempty source.'],
['Meeting rooms condition?','Release ends <= next start for half-open intervals.'],
['Lazy deletion trap?','Validate versions/indices at root; physical heap may accumulate stale entries.'],
['When is a heap not best?','Static quickselect for one rank; monotonic deque for window max; hash for lookup.']
],
lead:'Build binary heaps from first principles, then master bounded selection, two heaps, frontier merging, resource scheduling and mutable priority patterns.',
challenge:'Kth Largest Element in an Array',
challengeDesc:'Return the kth largest element, counting duplicates, with 1 <= k <= array length. Try retaining only k values using a min-heap. In JavaScript the runner supplies Heap (peek, push, pop, length); you can also implement your own differently named heap.',
dartDraft:"// Paste the Heap class and asc comparator from section 4.1 if using a heap.\nint kthLargest(List<int> a, int k) {\n  // Keep k largest values.\n  return 0;\n}\n\nvoid main() {\n  print(kthLargest([3, 2, 1, 5, 6, 4], 2)); // 5\n}",
jsDraft:"// The runner supplies Heap; new Heap() is a min-heap.\nfunction kthLargest(a, k) {\n  // Keep k largest values.\n  return 0;\n}",
testCases:[[[3,2,1,5,6,4],2,5],[[2,2,2],2,2],[[-8,-2,-5],1,-2],[[5],1,5],[[4,3,2,1],4,1],[[1,2,3,4],2,3],[[3,2,3,1,2,4,5,5,6],4,4],[[0,-1,0,9,9],3,0],[[9,8,7,6,5],1,9],[[1,1,2,2,3],5,1]]
};
function vizChapter9(el,kind){
 const frames=[],f=(html,msg)=>frames.push({html,msg});
 const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 const row=(label,a,active=[])=>'<div class="array-scroll"><small>'+esc(label)+'</small><div class="array">'+(a.length?a.map((v,i)=>'<div class="cell '+(active.includes(i)?'active':'')+'"><span class="idx">'+i+'</span><b>'+esc(v)+'</b></div>').join(''):'<span class="muted">empty</span>')+'</div></div>';
 const stats=(...pairs)=>'<div class="map-grid">'+pairs.map(([k,v])=>'<span>'+esc(k)+' = '+esc(v)+'</span>').join('')+'</div>';
 function tree(a,active=[]){
   if(!a.length)return row('Heap array',a);
   const pos=new Map();let x=0,depth=0;
   function layout(i,d){if(i>=a.length)return;layout(2*i+1,d+1);pos.set(i,{x:32+x++*51,y:29+d*55});depth=Math.max(depth,d);layout(2*i+2,d+1);}
   layout(0,0);
   let html='<div class="tree-scroll"><div class="tree-diagram" style="width:'+Math.max(160,x*51+15)+'px;height:'+(depth*55+70)+'px">';
   for(let i=1;i<a.length;i++){const p=pos.get(Math.floor((i-1)/2)),q=pos.get(i),dx=q.x-p.x,dy=q.y-p.y;html+='<span class="tree-edge" style="left:'+p.x+'px;top:'+p.y+'px;width:'+Math.hypot(dx,dy)+'px;transform:rotate('+Math.atan2(dy,dx)*180/Math.PI+'deg)"></span>';}
   for(let i=0;i<a.length;i++){const p=pos.get(i);html+='<div class="tree-node '+(active.includes(i)?'tree-active':'')+'" style="left:'+p.x+'px;top:'+p.y+'px"><b>'+esc(a[i])+'</b><small>'+i+'</small></div>';}
   return html+'</div></div>'+row('Heap array',a,active);
 }
 const swap=(a,i,j)=>{[a[i],a[j]]=[a[j],a[i]];};
 function down(a,i,cmp=(a,b)=>a-b,report=()=>{}){
   for(;;){let b=i,l=2*i+1,r=l+1;
     if(l<a.length&&cmp(a[l],a[b])<0)b=l;
     if(r<a.length&&cmp(a[r],a[b])<0)b=r;
     if(b===i)break;swap(a,i,b);report(i,b);i=b;}
 }
 function push(a,v,cmp=(a,b)=>a-b){a.push(v);let i=a.length-1;while(i){let p=Math.floor((i-1)/2);if(cmp(a[i],a[p])>=0)break;swap(a,i,p);i=p;}}
 function pop(a,cmp=(a,b)=>a-b){const v=a[0],last=a.pop();if(a.length){a[0]=last;down(a,0,cmp);}return v;}
 let title='';
 if(kind==='push9'){
   title='Min-heap insertion · sift up';const a=[2,4,5,9,7,8];f(tree(a),'Start with valid heap.');a.push(1);f(tree(a,[6]),'Append at the next complete-tree position.');
   let i=6;while(i){const p=Math.floor((i-1)/2);if(a[i]>=a[p])break;swap(a,i,p);f(tree(a,[i,p]),'Swap child with parent; continue from the new position.');i=p;}f(tree(a,[0]),'Root is now 1; all heap edges valid.');
 }else if(kind==='pop9'){
   title='Extract minimum · sift down';const a=[2,4,5,9,7,8];f(tree(a,[0]),'Save root 2.');a[0]=a.pop();f(tree(a,[0]),'Replace root by last element and shrink.');down(a,0,(x,y)=>x-y,(i,j)=>f(tree(a,[i,j]),'Swap with smaller child.'));f(tree(a,[0]),'Returned 2; next minimum is 4.');
 }else if(kind==='build9'){
   title='Bottom-up heapify';const a=[9,7,6,2,4,3,1];f(tree(a),'Arbitrary complete tree; leaves already heaps.');for(let i=Math.floor(a.length/2)-1;i>=0;i--){f(tree(a,[i]),'Sift subtree at index '+i+'.');down(a,i,(x,y)=>x-y,(p,q)=>f(tree(a,[p,q]),'Move smaller child up.'));}f(tree(a,[0]),'All subtrees now obey heap order.');
 }else if(kind==='top9'){
   title='Keep k largest · k = 2';const a=[3,2,1,5,6,4],h=[];f(row('Input',a)+tree(h),'Start empty.');for(let i=0;i<a.length;i++){const v=a[i];let msg;if(h.length<2){push(h,v);msg='Fill heap';}else if(v>h[0]){const old=pop(h);push(h,v);msg='Replace weakest '+old+' with '+v;}else msg='Skip '+v;f(row('Input',a,[i])+tree(h)+stats(['threshold',h[0]]),msg);}f(tree(h,[0]),'Second largest = 5.');
 }else if(kind==='median9'){
   title='Two heaps · running median';const input=[5,1,9,3,8,2],low=[],high=[],rev=(a,b)=>b-a;
   f(row('Input',input),'Lower max-heap, upper min-heap.');for(let i=0;i<input.length;i++){const v=input[i];if(!low.length||v<=low[0])push(low,v,rev);else push(high,v);
     if(low.length>high.length+1)push(high,pop(low,rev));if(high.length>low.length)push(low,pop(high));
     const m=low.length>high.length?low[0]:(low[0]+high[0])/2;
     f(row('Input',input,[i])+row('Lower max-heap',low,[0])+row('Upper min-heap',high,[0])+stats(['median',m]),'Inserted '+v+' and rebalanced. All lower values ≤ upper values.');
   }
 }else if(kind==='merge9'){
   title='K-way merge · three sources';const sources=[[1,4,8],[2,5],[3,6,7]],h=[],out=[],cmp=(a,b)=>a[0]-b[0];
   sources.forEach((a,i)=>push(h,[a[0],i,0],cmp));const show=()=>sources.map((a,i)=>row('Source '+i,a)).join('')+row('Heap value/source',h.map(e=>e[0]+' / '+e[1]),[0])+row('Output',out);
   f(show(),'Seed one head from each source.');while(h.length){const [v,i,j]=pop(h,cmp);out.push(v);if(j+1<sources[i].length)push(h,[sources[i][j+1],i,j+1],cmp);f(show(),'Emit '+v+'; advance only source '+i+'.');}
 }else if(kind==='rooms9'){
   title='Meeting rooms · earliest finish';const a=[[0,30],[5,10],[15,20],[20,25]],h=[];let best=0;f(row('Intervals',a.map(e=>e.join('–'))),'Process sorted starts.');
   for(let i=0;i<a.length;i++){const [s,e]=a[i];while(h.length&&h[0]<=s)pop(h);push(h,e);best=Math.max(best,h.length);f(row('Intervals',a.map(e=>e.join('–')),[i])+row('Active end times',h,[0])+stats(['peak rooms',best]),'Release finishes ≤ '+s+'; add end '+e+'.');}
   f(stats(['minimum rooms',best]),'Peak simultaneous meetings is 2.');
 }else if(kind==='cost9'){
   title='Optimal merge cost';const h=[2,3,4,6];let cost=0;f(tree(h),'Choose the two smallest lengths at each step.');while(h.length>1){const a=pop(h),b=pop(h),sum=a+b;cost+=sum;push(h,sum);f(tree(h)+stats(['merge',a+' + '+b],['total cost',cost]),'Combine and reinsert '+sum+'.');}f(tree(h)+stats(['minimum cost',cost]),'Every original piece is combined into one.');
 }
 let i=0;function draw(){const data=frames[i];if(!data)return;el.innerHTML='<div class="widget"><div class="section-head" style="margin:0"><h3>'+title+'</h3><small>Step '+(i+1)+' / '+frames.length+'</small></div>'+data.html+'<div class="widget-result">'+data.msg+'</div><div class="buttons"><button class="btn secondary" data-s="-1" '+(!i?'disabled':'')+'>Previous</button><button class="btn" data-s="1" '+(i===frames.length-1?'disabled':'')+'>Next step</button><button class="btn secondary" data-reset>Reset</button></div></div>';el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{i=Math.max(0,Math.min(frames.length-1,i+Number(b.dataset.s)));draw()});el.querySelector('[data-reset]').onclick=()=>{i=0;draw()};}
 draw();
}
