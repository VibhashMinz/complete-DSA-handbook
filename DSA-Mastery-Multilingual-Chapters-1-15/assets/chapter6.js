window.LEARNING=window.LEARNING||{};
window.LEARNING[6]={
problems:[
['20','Valid Parentheses','Easy','valid-parentheses','Keep track of the most recent unmatched opening, not just counts.'],
['739','Daily Temperatures','Medium','daily-temperatures','Maintain unresolved day indices until the next warmer temperature arrives.'],
['402','Remove K Digits','Medium','remove-k-digits','When a smaller digit arrives, ask which preceding digit may be removed to improve the earliest position.'],
['85','Maximal Rectangle','Hard','maximal-rectangle','Turn each matrix row into a histogram of consecutive ones ending at that row.'],
['42','Trapping Rain Water','Hard','trapping-rain-water','Think about which basin acquires a right boundary when a higher bar arrives.']
],
qs:[
['What is a stack’s removal order?',['FIFO','LIFO','Sorted by value','Random'],1,'Latest inserted item leaves first.'],
['In a ring queue, head==tail can mean which states?',['Only empty','Only full','Either empty or full','Always one element'],2,'Track size or reserve a slot to disambiguate.'],
['What is the amortized dequeue cost with the two-stack queue?',['O(1)','O(log n)','O(n²)','Always O(n)'],0,'Each item moves between stacks at most once.'],
['For valid brackets, a closing symbol matches which opening?',['Any previous opening','Oldest opening','Most recent unmatched opening','The next opening'],2,'Nested scopes require LIFO matching.'],
['In RPN evaluation, which value is popped first for a minus operation?',['Left operand','Right operand','The operator','Either'],1,'The later operand is on top.'],
['For next strictly greater, when is a pending index popped?',['Its value equals current','Its value is strictly smaller','It expires after k','Its index is zero'],1,'The current index is its first strictly greater value.'],
['Why remove an older equal value from a sliding maximum deque?',['Duplicates are invalid','New equal value expires later','The older index is larger','All windows are distinct'],1,'The newer equal candidate dominates the older one.'],
['In histogram search, if left=i-4 and current right=i, rectangle width?',['4','5','3','2'],2,'Both boundaries are excluded: i-(i-4)-1=3.'],
['Why does an increasing prefix deque pop back when the new prefix is smaller?',['New start is later and has no larger prefix','It wants the largest prefix','Negative inputs are prohibited','The deque must stay full'],0,'A later smaller prefix dominates the earlier start.'],
['If each index is pushed once and popped at most once, total stack operations?',['O(n²)','O(n log n)','O(n)','O(2^n)'],2,'Aggregate work is linear even with nested loops.']
],
mastery:['Explain LIFO, FIFO, and deque semantics','Implement bounded circular queue and distinguish full/empty','Explain amortized queue using two stacks','Use min stack safely with duplicate minima','Validate brackets and evaluate postfix expressions','Recognize next-greater / previous-smaller patterns','Handle equal values deliberately in monotone stacks','Derive window expiration and dominance in a deque','Optimize shortest subarray despite negatives via prefixes','Derive histogram boundaries and virtual sentinel behavior','Translate at least two patterns into another language and solve the ladder'],
cards:[
['Stack invariant?','The newest unresolved item is on top; pop resolves or removes it first.'],
['Queue vs deque?','Queue adds at back/removes front. Deque supports both ends.'],
['Circular queue tail formula?','(head + size) mod capacity; size distinguishes empty/full.'],
['Two-stack queue amortization?','An item pushes once, transfers once, pops once.'],
['Valid brackets rule?','Each closer must match the top unmatched opener, and no openers remain.'],
['RPN operand order?','Pop right operand first, then left; compute left op right.'],
['Next strictly greater stack order?','Pending indices in nonincreasing value order; pop only strictly smaller values.'],
['Window maximum deque invariant?','Live indices increasing by time, values decreasing; front is maximum.'],
['Histogram width?','right - previous remaining stack top - 1; use -1 when stack empty.'],
['Why prefix deque handles negative input?','Prefix differences encode sums, and newer smaller prefixes dominate earlier starts.']
],
lead:'Turn unresolved work into efficient stack and queue patterns, then master monotonic structures for nearest-neighbor, window and histogram optimization.',
challenge:'Largest Rectangle in Histogram',
challengeDesc:'Given an array of nonnegative bar heights of unit width, return the largest rectangle area. Empty arrays return zero. Include equal heights, zero separators, increasing/decreasing inputs, and large areas.',
dartDraft:"int largestRectangleArea(List<int> heights) {\n  // Use an increasing stack of indices.\n  return 0;\n}\n\nvoid main() {\n  print(largestRectangleArea([2, 1, 5, 6, 2, 3]));\n}",
jsDraft:"function largestRectangleArea(heights) {\n  // Use an increasing stack of indices.\n  return 0;\n}",
testCases:[[[],0],[[5],5],[[2,1,5,6,2,3],10],[[2,2,2,2],8],[[1,2,3,4,5],9],[[5,4,3,2,1],9],[[2,0,2],2],[[0,0,0],0],[[1000000000,1000000000,1000000000],3000000000],[[4,2,0,3,2,5],6]]
};
function vizChapter6(el,kind){
 const frames=[], f=(html,msg)=>frames.push({html,msg});
 const escape=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 const row=(label,a,active=[])=>'<div class="array-scroll"><small>'+escape(label)+'</small><div class="array">'+(a.length?a.map((v,i)=>'<div class="cell '+(active.includes(i)?'active':'')+'"><span class="idx">'+i+'</span><b>'+escape(v)+'</b></div>').join(''):'<span class="muted">Empty</span>')+'</div></div>';
 const chip=(label,value)=>'<span>'+escape(label)+' = '+escape(value)+'</span>';
 const stats=(...parts)=>'<div class="map-grid">'+parts.join('')+'</div>';
 let title='';
 if(kind==='stack6'){
  title='LIFO stack · inspect the top';
  [[[], 'Start empty.'],[[4],'push(4)'],[[4,7],'push(7)'],[[4,7,2],'push(2)'],[[4,7,2,9],'push(9)'],[[4,7,2],'pop(): returns 9.'],[[4,7,2],'peek(): returns 2; size unchanged.']].forEach(([a,m])=>f(row('Bottom → top',a,[a.length-1])+stats(chip('Size',a.length),chip('Top',a.at(-1)??'none')),m));
 }else if(kind==='ring6'){
  title='Circular queue · capacity 4';const buf=Array(4).fill('—');let head=0,size=0;
  function snapshot(m){const tail=(head+size)%4,order=Array.from({length:size},(_,i)=>buf[(head+i)%4]);f(row('Physical slots',buf,[head,tail])+stats(chip('head',head),chip('tail',tail),chip('size',size))+row('Logical FIFO order',order),m)}
  snapshot('Empty: head and tail both 0.');
  for(const x of ['A','B','C']){buf[(head+size)%4]=x;size++;snapshot('Enqueue '+x+'.');}
  buf[head]='—';head=(head+1)%4;size--;snapshot('Dequeue A; advance head, no shifting.');
  for(const x of ['D','E']){buf[(head+size)%4]=x;size++;snapshot('Enqueue '+x+'. Tail wraps; '+(size===4?'head and tail equal but size=4 means full.':'next insertion slot is 0.'));}
 }else if(kind==='brackets6'){
  title='Bracket matching · {[()]}';const input='{[()]}',s=[],pair={')':'(',']':'[','}':'{'};
  f(row('Input',[...input])+row('Unmatched openings',s),'Start empty.');
  for(let i=0;i<input.length;i++){const c=input[i],opening='([{'.includes(c);if(opening)s.push(c);else s.pop();f(row('Input',[...input],[i])+row('Stack (top at right)',s,[s.length-1]),opening?'Push opener '+c+'.':'Match '+c+' with '+pair[c]+' and pop.');}
  f(row('Unmatched openings',s),'Stack empty: the sequence is valid.');
 }else if(kind==='next6'){
  title='Next strictly greater indices';const a=[2,1,5,3,4],s=[],out=Array(a.length).fill(-1);
  for(let i=0;i<a.length;i++){
   while(s.length&&a[s.at(-1)]<a[i]){const j=s.pop();out[j]=i;f(row('Values',a,[j,i])+row('Pending indices',s)+row('Answer indices',out),'Value '+a[i]+' resolves index '+j+' (value '+a[j]+').');}
   s.push(i);f(row('Values',a,[i])+row('Pending indices',s)+row('Answer indices',out),'Push index '+i+' as unresolved.');
  }
  f(row('Answer indices',out),'Indices left on stack have no strictly greater value to their right.');
 }else if(kind==='deque6'){
  title='Sliding window maximum · k = 3';const a=[1,3,-1,-3,5,3,6,7],dq=[],out=[],k=3;
  for(let r=0;r<a.length;r++){const expired=[],dominated=[];while(dq.length&&dq[0]<=r-k)expired.push(dq.shift());while(dq.length&&a[dq.at(-1)]<=a[r])dominated.push(dq.pop());dq.push(r);if(r>=k-1)out.push(a[dq[0]]);const active=Array.from({length:Math.min(k,r+1)},(_,i)=>Math.max(0,r-k+1)+i);
   f(row('Active window',a,active)+row('Deque indices (front → back)',dq)+row('Output maxima',out),'Expire ['+expired.join(', ')+']; discard dominated ['+dominated.join(', ')+']; append '+r+'. '+(r>=k-1?'Maximum '+a[dq[0]]+'.':'Waiting for first full window.'));}
 }else if(kind==='hist6'||kind==='optimal6'){
  title='Largest rectangle · increasing stack';const h=[2,1,5,6,2,3],s=[];let best=0;
  function bars(active=[],covered=[]){return '<div class="hist-bars" role="img" aria-label="Histogram heights '+h.join(', ')+'">'+h.map((v,i)=>'<div class="hist-col"><div class="hist-bar '+(covered.includes(i)?'covered':'')+' '+(active.includes(i)?'selected':'')+'" style="height:'+(v*18+3)+'px"><b>'+v+'</b></div><small>'+i+'</small></div>').join('')+'</div>';}
  for(let i=0;i<=h.length;i++){const current=i===h.length?0:h[i];while(s.length&&h[s.at(-1)]>current){const j=s.pop(),left=s.length?s.at(-1):-1,width=i-left-1,area=h[j]*width;best=Math.max(best,area);f(bars([j],Array.from({length:width},(_,x)=>left+1+x))+row('Remaining stack indices',s)+stats(chip('height',h[j]),chip('width',width),chip('area',area),chip('best',best)),'Right boundary '+i+'; pop '+j+'. Width = '+i+' − ('+left+') − 1.');}if(i<h.length){s.push(i);f(bars([i])+row('Pending indices',s)+stats(chip('best',best)),'Push index '+i+'; no unresolved bar higher than current remains.');}}
  f(bars([], [2,3])+stats(chip('Maximum area',best)),'Finish at virtual height zero. Best rectangle uses indices 2 and 3 with height 5, width 2.');
 }else if(kind==='prefix6'){
  title='Shortest sum ≥ 3 with negatives';const a=[2,-1,2],p=[0,2,1,3],dq=[];let best=Infinity;
  for(let j=0;j<p.length;j++){while(dq.length&&p[j]-p[dq[0]]>=3){const i=dq.shift();best=Math.min(best,j-i);f(row('Prefix sums',p,[i,j])+row('Candidate starts',dq)+stats(chip('best',best)),'Start '+i+' gives sum '+(p[j]-p[i])+', length '+(j-i)+'. Pop resolved start.');}while(dq.length&&p[dq.at(-1)]>=p[j]){const old=dq.pop();f(row('Prefix sums',p,[old,j])+row('Candidate starts',dq),'New prefix '+p[j]+' dominates older prefix '+p[old]+'.');}dq.push(j);f(row('Prefix sums of ['+a+']',p,[j])+row('Candidate starts',dq),'Append prefix index '+j+'.');}
  f(row('Input',a)+stats(chip('Shortest length',best)),'The shortest qualifying subarray has length '+best+'.');
 }
 let i=0;
 function draw(){const data=frames[i];if(!data)return;el.innerHTML='<div class="widget"><div class="section-head" style="margin:0"><h3>'+title+'</h3><small>Step '+(i+1)+' / '+frames.length+'</small></div>'+data.html+'<div class="widget-result">'+data.msg+'</div><div class="buttons"><button class="btn secondary" data-s="-1" '+(!i?'disabled':'')+'>Previous</button><button class="btn" data-s="1" '+(i===frames.length-1?'disabled':'')+'>Next step</button><button class="btn secondary" data-reset>Reset</button></div></div>';el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{i=Math.max(0,Math.min(frames.length-1,i+Number(b.dataset.s)));draw()});el.querySelector('[data-reset]').onclick=()=>{i=0;draw()};}
 draw();
}
