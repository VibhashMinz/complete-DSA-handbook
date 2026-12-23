window.LEARNING=window.LEARNING||{};
window.LEARNING[7]={
problems:[
['191','Number of 1 Bits','Easy','number-of-1-bits','Observe what changes when a positive mask is ANDed with one less than itself.'],
['90','Subsets II','Medium','subsets-ii','Sort first, then distinguish duplicate siblings from legitimate repeated choices at deeper levels.'],
['79','Word Search','Medium','word-search','A cell may be used once on a path; restore that state before trying another branch.'],
['51','N-Queens','Hard','n-queens','Place one queen per row, track columns and both diagonal directions; build board strings only at a complete placement.'],
['37','Sudoku Solver','Hard','sudoku-solver','Choose an empty cell, test row/column/box legality and restore failed assignments.']
],
qs:[
['What must a valid recursive call do?',['Always create two children','Move toward a reachable base case','Use a global variable','Return a list'],1,'Every non-base branch needs a decreasing measure.'],
['A binary recursion tree of depth n has exponentially many calls. Peak call stack?',['O(2^n)','O(n)','O(n²)','O(1)'],1,'Only one active root-to-leaf path is on the stack.'],
['Why copy a path when recording a solution?',['Copying is always O(1)','Undo mutates the original path','To avoid arithmetic overflow','To sort the result'],1,'Otherwise all recorded results can refer to the same mutable object.'],
['For unique subsets with sorted input, which duplicate choices are skipped?',['Every repeated value','Duplicate siblings at the same depth','All equal pairs in the path','Only the final index'],1,'Repeated values may be legal deeper in the path.'],
['Combination Sum with positive reusable candidates recurses using which next index?',['i+1','0 regardless of i','i','last index'],2,'The same position can be chosen again while preserving canonical order.'],
['Why is a memo key (row,col,index) insufficient for general Word Search?',['The board is sorted','Visited path differs between calls','It always includes too much data','There are no overlapping states'],1,'Legal extensions depend on cells previously used.'],
['For positive x, what does x & (x-1) do?',['Sets all bits','Clears lowest set bit','Doubles x','Flips the sign'],1,'It removes exactly the lowest one.'],
['What does XOR of equal integers return?',['The integer itself','1','0','-1'],2,'Equal bits cancel; x^x=0.'],
['Why use full & ~(cols|d1|d2) in bitmask queens?',['To remove occupied and attacked columns within board width','To allocate a board','To count queens directly','To sort columns'],0,'Complement must be clipped to legal column bits.'],
['Enumerating every submask of every n-bit mask costs what total order?',['O(n²)','O(2^n)','O(3^n)','O(n!)'],2,'Each bit has three membership possibilities.']
],
mastery:['Define recursive contract, base and progress measure','Distinguish total tree work from peak stack','Implement divide and conquer and memoization','Use choose/explore/undo and snapshot results','Generate subsets and combinations without accidental duplicates','Generate permutations by index and unique permutations by value','Prove positive-candidate pruning and state restoration','Perform palindrome partition, word search and Sudoku','Use bit tests, XOR, lowest set bit and bounded complements','Enumerate subsets/submasks and understand meet-in-the-middle','Explain N-Queens occupancy and bitmask diagonal transitions'],
cards:[
['Recursive contract?','What each call solves, which base stops it, and how the next input strictly progresses.'],
['Call tree vs call stack?','Tree measures all calls; stack stores the current active chain.'],
['Backtracking steps?','Choose, update, recurse, undo. Record snapshot on success.'],
['Subsets vs permutations?','Subsets disregard order; permutations enumerate ordered arrangements.'],
['Duplicate subset rule?','Sort and skip equal sibling values when i>start.'],
['Unique permutation duplicate rule?','Skip equal later copy when previous equal copy is not used in current path.'],
['Memoization key?','All state variables that determine result; path-dependent choices may require visited state.'],
['Lowest signed-domain set bit?','For positive bounded x, x & -x isolates it; x & (x-1) clears it.'],
['Mask availability?','full & ~blocked; clip to intended width.'],
['Meet-in-the-middle cost?','Two half-size subset enumerations, usually O(n*2^(n/2)) with sort/search.']
],
lead:'Build rigorous recursive contracts, prune decision trees and manipulate compact state with bit masks.',
challenge:'N-Queens II',
challengeDesc:'Return the number of distinct placements of n mutually nonattacking queens on an n×n board, one queen per row. Domain 1 ≤ n ≤ 15. Count solutions without materializing every board.',
dartDraft:"int countNQueens(int n) {\n  // Track columns and diagonal constraints.\n  return 0;\n}\n\nvoid main() {\n  print(countNQueens(4));\n}",
jsDraft:"function countNQueens(n) {\n  // Count legal placements using backtracking.\n  return 0;\n}",
testCases:[[1,1],[2,0],[3,0],[4,2],[5,10],[6,4],[7,40],[8,92],[9,352],[10,724]]
};
function vizChapter7(el,kind){
 const frames=[],f=(html,msg)=>frames.push({html,msg});
 const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 const row=(label,a,active=[])=>'<div class="array-scroll"><small>'+esc(label)+'</small><div class="array">'+(a.length?a.map((v,i)=>'<div class="cell '+(active.includes(i)?'active':'')+'"><span class="idx">'+i+'</span><b>'+esc(v)+'</b></div>').join(''):'<span class="muted">Empty</span>')+'</div></div>';
 const stats=(...pairs)=>'<div class="map-grid">'+pairs.map(([k,v])=>'<span>'+esc(k)+' = '+esc(v)+'</span>').join('')+'</div>';
 const bin=(x,n=4)=>(x>>>0).toString(2).padStart(n,'0').slice(-n);
 function board(path,nextRow=path.length,highlight=-1){
  return '<div class="queens-grid" role="img" aria-label="Four by four queen board, columns '+path.join(', ')+'">'+Array.from({length:16},(_,i)=>{
   const r=Math.floor(i/4),c=i%4,occupied=path[r]===c,attacked=r===nextRow&&path.some((v,j)=>v===c||Math.abs(v-c)===Math.abs(j-r));
   return '<div class="queens-square '+((r+c)%2?'dark-square':'light-square')+' '+(attacked?'attacked':'')+' '+(r===nextRow&&c===highlight?'choice':'')+'">'+(occupied?'♛':attacked?'×':'')+'</div>';
  }).join('')+'</div>';
 }
 let title='';
 if(kind==='calls7'){
  title='Call stack · factorial(4)';let stack=[];
  for(let n=4;n>=1;n--){stack.push('fact('+n+')');f(row('Live frames · top at right',stack,[stack.length-1]),n===1?'Base returns 1.':'Call fact('+(n-1)+'); frame waits.');}
  let value=1;
  for(let n=1;n<=4;n++){value*=n;stack.pop();f(row('Live frames · top at right',stack,[stack.length-1])+stats(['Returned result',value]),'Unwind fact('+n+') → '+value+'.');}
 }else if(kind==='subsets7'){
  title='Subsets · include/exclude DFS';const a=[1,2],out=[],path=[];
  function dfs(i){if(i===a.length){out.push('['+path.join(',')+']');f(row('Path',path)+row('Captured snapshots',out),'Leaf: copy current path.');return}
   path.push(a[i]);f(row('Path',path)+row('Captured snapshots',out),'Include '+a[i]+'.');dfs(i+1);path.pop();f(row('Path',path)+row('Captured snapshots',out),'Undo '+a[i]+', then explore exclusion.');dfs(i+1);
  }dfs(0);f(row('All captured subsets',out),'Four distinct leaves. Path has been restored.');
 }else if(kind==='permutations7'){
  title='Permutations · choose and undo';const a=['A','B','C'],used=[false,false,false],path=[],out=[];
  function dfs(){if(path.length===3){out.push(path.join(''));f(row('Path',path)+row('Recorded permutations',out),'Record a copy.');return}
   for(let i=0;i<3;i++)if(!used[i]){used[i]=true;path.push(a[i]);f(row('Path',path)+row('Used A/B/C',used.map(v=>v?'T':'F')),'Choose '+a[i]+'.');dfs();path.pop();used[i]=false;f(row('Path',path)+row('Used A/B/C',used.map(v=>v?'T':'F')),'Undo '+a[i]+' and restore its flag.');}
  }dfs();f(row('All six permutations',out),'All choices restored.');
 }else if(kind==='queens7'||kind==='mask7'){
  title=kind==='queens7'?'N-Queens · legal columns':'N-Queens · diagonal bit masks';
  const path=[],colsChosen=[1,3,0,2],full=15;let cols=0,d1=0,d2=0;
  for(let r=0;r<4;r++){const available=full&~(cols|d1|d2),c=colsChosen[r],bit=1<<c;
   f(board(path,r,c)+stats(['cols',bin(cols)],['d1',bin(d1)],['d2',bin(d2)],['available',bin(available)]),'Row '+r+': attacked cells marked ×. Choose column '+c+' (bit '+bin(bit)+').');
   path.push(c);cols|=bit;d1=((d1|bit)<<1)&full;d2=(d2|bit)>>>1;}
  f(board(path)+stats(['cols',bin(cols)]),'Complete placement: all four rows and columns occupied.');
 }else if(kind==='optimal7'){
  title='N-Queens · complete pruned bitmask search';const path=[],full=15;let count=0;
  function dfs(cols,d1,d2){if(cols===full){count++;f(board(path)+stats(['Solutions',count]),'Complete solution '+count+'. Return to explore other branches.');return}
   let avail=full&~(cols|d1|d2);
   if(!avail){f(board(path)+stats(['Available',bin(avail)],['Solutions',count]),'No legal column remains. Backtrack.');return}
   while(avail){const bit=avail&-avail,c=Math.log2(bit);f(board(path,path.length,c)+stats(['Available',bin(avail)],['Chosen bit',bin(bit)],['Solutions',count]),'Choose column '+c+' at row '+path.length+'.');
    avail^=bit;path.push(c);dfs(cols|bit,((d1|bit)<<1)&full,(d2|bit)>>>1);path.pop();}
  }dfs(0,0,0);f(board([])+stats(['Solutions',count]),'All legal branches exhausted. Total = '+count+'.');
 }else if(kind==='bits7'){
  title='Bit operations · mask 1010';const x=10,b=4;
  for(const [label,result,msg] of [['test x & b',x&b,'Zero means bit 2 was absent.'],['set x | b',x|b,'Set bit 2 without disturbing the others.'],['toggle x ^ b',x^b,'Toggle bit 2 from off to on.'],['clear (x|b) & ~b',(x|b)&~b,'Clear bit 2, restoring original mask.'],['lowest bit x & -x',x&-x,'Isolate lowest set bit.'],['clear lowest x & (x-1)',x&(x-1),'Remove lowest set bit.']]){
   f(row('Original mask',bin(x).split(''))+row(label,bin(result).split(''))+stats(['Decimal result',result]),msg);}
 }else if(kind==='memo7'){
  title='Memoized Fibonacci · reuse states';const cache=new Map([[0,0],[1,1]]),stack=[];
  function fib(k){stack.push(k);if(cache.has(k)){f(row('Active calls',stack)+stats(...[...cache].map(([i,v])=>['fib('+i+')',v])),'Cache hit for '+k+'.');stack.pop();return cache.get(k)}
   f(row('Active calls',stack)+stats(...[...cache].map(([i,v])=>['fib('+i+')',v])),'Compute fib('+k+') from smaller states.');const val=fib(k-1)+fib(k-2);cache.set(k,val);f(row('Active calls',stack)+stats(...[...cache].map(([i,v])=>['fib('+i+')',v])),'Store fib('+k+') = '+val+'.');stack.pop();return val;
  }const r=fib(5);f(stats(['fib(5)',r],['Distinct states',cache.size]),'All results reused through the cache.');
 }else if(kind==='word7'){
  title='Word search · ABEF';const b=['A','B','C','D','E','F'];
  function grid(path,fail=-1){return '<div class="word-grid">'+b.map((x,i)=>'<div class="queens-square '+(path.includes(i)?'choice':'')+' '+(i===fail?'attacked':'')+'">'+x+'</div>').join('')+'</div>'+row('Path',path.map(i=>b[i]));}
  f(grid([]),'Choose A at (0,0).');f(grid([0],3),'Trying D for B fails; move to another neighbor.');
  f(grid([0,1]),'Choose B at (0,1).');f(grid([0,1],2),'Trying C for E fails. Do not mark it.');
  f(grid([0,1,4]),'Choose E at (1,1).');f(grid([0,1,4,5]),'Choose F. Complete word found.');
  f(grid([]),'Unwind and restore visited marks before returning true.');
 }else if(kind==='meet7'){
  title='Meet in the middle · target 7';const left=[0,2,4,6],right=[0,1,5,6];
  f(row('Left half [2,4]',[2,4])+row('Right half [1,5]',[1,5]),'Split original array into two halves.');
  f(row('Left subset sums',left)+row('Right sorted sums',right),'Generate each half independently.');
  for(let i=0;i<left.length;i++){const wanted=7-left[i],j=right.indexOf(wanted);f(row('Left sums',left,[i])+row('Right sums',right,j>=0?[j]:[])+stats(['Complement',wanted]),j<0?'Complement absent. Continue.':'Found matching half sums: '+left[i]+' + '+wanted+' = 7.');if(j>=0)break;}
 }
 let i=0;function draw(){const data=frames[i];if(!data)return;el.innerHTML='<div class="widget"><div class="section-head" style="margin:0"><h3>'+title+'</h3><small>Step '+(i+1)+' / '+frames.length+'</small></div>'+data.html+'<div class="widget-result">'+data.msg+'</div><div class="buttons"><button class="btn secondary" data-s="-1" '+(!i?'disabled':'')+'>Previous</button><button class="btn" data-s="1" '+(i===frames.length-1?'disabled':'')+'>Next step</button><button class="btn secondary" data-reset>Reset</button></div></div>';el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{i=Math.max(0,Math.min(frames.length-1,i+Number(b.dataset.s)));draw()});el.querySelector('[data-reset]').onclick=()=>{i=0;draw()};}
 draw();
}
