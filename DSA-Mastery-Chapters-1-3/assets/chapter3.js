window.LEARNING=window.LEARNING||{};
window.LEARNING[3]={
problems:[
['977','Squares of a Sorted Array','Easy','squares-of-a-sorted-array','Compare absolute values at both ends and think about filling the result in the correct direction.'],
['1004','Max Consecutive Ones III','Medium','max-consecutive-ones-iii','Track how many zeros are inside the current window and interpret k as a budget.'],
['424','Longest Repeating Character Replacement','Medium','longest-repeating-character-replacement','Relate the window length to the frequency of its most common character.'],
['30','Substring with Concatenation of All Words','Hard','substring-with-concatenation-of-all-words','Consider each alignment modulo word length separately; maintain token frequencies.'],
['862','Shortest Subarray with Sum at Least K','Hard','shortest-subarray-with-sum-at-least-k','Negative values destroy ordinary sum-window monotonicity; think about ordering candidate prefix sums.']
],
qs:[
['Why may the left index be discarded when the sum in a sorted pair search is too small?',['It is the oldest index','It cannot pair with any remaining value to reach the target','It is necessarily negative','It has already been sorted'],1,'Even pairing with the largest remaining value yields a sum below target.'],
['What is the length of inclusive [l,r]?',['r-l','l+r','r-l+1','r+l+1'],2,'Both endpoints are included.'],
['Which condition is required when shrinking a variable upper-bound sum window greedily?',['All values must be nonnegative','The array must be sorted','All values must be unique','The array must contain negatives'],0,'Adding nonnegative values does not decrease the sum, and removing does not increase it.'],
['For a minimum covering window, when should you measure length?',['Only before the window is valid','While valid, before removing left','Only once at the end','After every invalid shrink'],1,'Record the valid candidate, then attempt to shrink further.'],
['What is the total number of left pointer advances in a monotone variable-window scan?',['O(n²)','O(log n)','O(n)','O(2ⁿ)'],2,'Left moves forward at most n times across the entire scan.'],
['What does left = max(left, previous+1) prevent?',['Repeated sorting','Left moving backwards','Missing first character','Hash collisions'],1,'A stale occurrence outside the window must not expand it backwards.'],
['Why remove a count-map key when its count becomes zero?',['To sort the map','To make map.length reflect the actual distinct count','To increase window length','To avoid integer division'],1,'A zero-count symbol is not present in the active window.'],
['How many valid subwindows end at r when [l,r] is the longest at-most-k window?',['r-l','l','r-l+1','k'],2,'Every start from l through r yields one nonempty valid suffix.'],
['What should a monotonic maximum deque store?',['Only the maximum value','Candidate indices ordered by value with stale ones expired','All window sums','Only the left boundary'],1,'Indices determine both candidate values and expiration.'],
['When Dutch national flag swaps a 2 at mid with high, what happens to mid?',['Increment immediately','Move to 0','Keep unchanged to inspect the new unknown value','Decrement twice'],2,'The swapped-in value has not yet been categorized.']
],
mastery:['Explain safe elimination for sorted pair sum','Distinguish opposite, parallel and read/write pointers','Compact arrays without repeated shifts','Explain partition regions and duplicate handling','Derive fixed-window add/subtract updates','Prove when variable-window monotonicity is valid','Differentiate longest-valid and shortest-covering timing','Track frequency and required multiplicities','Derive exact counts from two at-most counts','Explain latest-index jump without moving left backward','Understand monotonic deque expiration and solve practice ladder'],
cards:[
['What makes two-pointer elimination safe?','A proof that discarded positions cannot improve or produce a valid answer.'],
['Fixed-window sum transition?','newSum = oldSum + incoming − outgoing.'],
['Inclusive window length?','right − left + 1.'],
['Longest upper-bound window: when shrink?','While invalid; measure after validity is restored.'],
['Shortest coverage: when shrink?','While valid; measure before each removal.'],
['Why can negatives break the variable sum window?','Extending may decrease sum, and removing may increase it.'],
['Why use max(left,lastSeen+1)?','Never move the boundary backward because of a stale occurrence.'],
['Counting exactly k distinct windows?','atMost(k) − atMost(k−1).'],
['What is the deque invariant for a maximum?','Live candidate indices in decreasing value order; front is maximum.'],
['How can nested window loops be O(n)?','Each boundary advances at most n times total; each add/remove is bounded work.']
],
dartDraft:"int longestUnique(String s) {\n  // Write your solution using a sliding window.\n  return 0;\n}\n\nvoid main() {\n  print(longestUnique('abba'));\n}",
jsDraft:"function longestUnique(s) {\n  // Write your solution using a sliding window.\n  return 0;\n}",
testCases:[["abcabcbb",3],["abba",2],["bbbb",1],["pwwkew",3],["dvdf",3],["",0],["a",1],["abcdef",6],["tmmzuxt",5]],
lead:'Learn to eliminate candidates safely and reuse state across overlapping contiguous ranges.',
challenge:'Longest Substring Without Repeating Characters',
challengeDesc:'Return the longest contiguous substring length with no repeated symbol (UTF-16 code unit semantics for this exercise).'
};
function vizChapter3(el,kind){
 const arr=(a,active=[],done=[],label='')=>'<div class="array-scroll"><small>'+label+'</small><div class="array">'+a.map((v,i)=>'<div class="cell '+(active.includes(i)?'active':done.includes(i)?'done':'')+'"><span class="idx">'+i+'</span><b>'+String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</b></div>').join('')+'</div></div>';
 const range=(l,r)=>Array.from({length:Math.max(0,r-l+1)},(_,k)=>l+k);
 const map=m=>'<div class="map-grid">'+(Object.keys(m).length?Object.entries(m).map(([k,v])=>'<span>'+k+' → '+v+'</span>').join(''):'<span>Empty</span>')+'</div>';
 const frames=[];const f=(html,msg)=>frames.push({html,msg});
 let title='';
 if(kind==='opposite3'){
  title='Sorted pair search · target 10';let a=[1,3,4,6,8,11],l=0,r=a.length-1;
  while(l<r){const sum=a[l]+a[r];f(arr(a,[l,r],[], 'Active endpoints'),a[l]+' + '+a[r]+' = '+sum+'. '+(sum===10?'Found a valid pair.':sum<10?'Too small: move left forward.':'Too large: move right backward.'));if(sum===10)break;else if(sum<10)l++;else r--;}
 }else if(kind==='compact3'){
  title='Read / write · sorted compaction';let a=[1,1,2,2,3,3],w=0;f(arr(a,[],[],'Initial array'),'write starts at 0.');
  for(let read=0;read<a.length;read++){let x=a[read],keep=w===0||x!==a[w-1];if(keep)a[w++]=x;f(arr(a,[read],range(0,w-1),'Green = valid compacted prefix'), 'Read '+x+' at '+read+'. '+(keep?'Keep and advance write.':'Duplicate: skip.')+' Logical length = '+w+'.');}
 }else if(kind==='fixed3'){
  title='Fixed-size window · k = 3';let a=[2,1,5,1,3,2],k=3,sum=0,best=-Infinity;
  for(let r=0;r<a.length;r++){sum+=a[r];if(r>=k)sum-=a[r-k];if(r>=k-1){best=Math.max(best,sum);f(arr(a,range(r-k+1,r),[],'Current window'),'Sum = '+sum+'; best = '+best+'. '+(r===k-1?'First complete window.':'Removed '+a[r-k]+' and added '+a[r]+'.'));}}
 }else if(kind==='variable3'){
  title='Variable-size window · sum ≤ 4';let a=[2,1,3,1,1],l=0,sum=0,best=0;
  for(let r=0;r<a.length;r++){sum+=a[r];f(arr(a,range(l,r),[],'After expansion'),'Add '+a[r]+' → sum '+sum+'. '+(sum>4?'Invalid; remove from left.':'Valid.'));while(sum>4){let removed=a[l++];sum-=removed;f(arr(a,range(l,r),[],'After shrinking'),'Remove '+removed+' → sum '+sum+'.');}best=Math.max(best,r-l+1);f(arr(a,range(l,r),[],'Valid window'),'Length '+(r-l+1)+'; best = '+best+'.');}
 }else if(kind==='unique3'){
  title='Sliding set · abba';const a=[...'abba'];let l=0,best=0;const set=new Set();
  for(let r=0;r<a.length;r++){while(set.has(a[r])){const x=a[l++];set.delete(x);f(arr(a,range(l,r-1),[r],'Green = incoming duplicate'), 'Remove '+x+' from left; set = '+[...set].join(', ')+'.');}set.add(a[r]);best=Math.max(best,r-l+1);f(arr(a,range(l,r),[],'Unique window')+map(Object.fromEntries([...set].map(x=>[x,'present']))),'Insert '+a[r]+'; best length = '+best+'.');}
 }else if(kind==='water3'){
  title='Container area · move the shorter wall';const a=[1,8,6,2,5,4,8,3,7];let l=0,r=a.length-1,best=0;
  while(l<r){const area=Math.min(a[l],a[r])*(r-l);best=Math.max(best,area);const bars='<div class="water-chart">'+a.map((v,i)=>'<div class="water-bar '+(i===l||i===r?'selected':'')+'"><span>'+v+'</span><i style="height:'+v*11+'px"></i><small>'+i+'</small></div>').join('')+'</div>';f(bars,'Area = min('+a[l]+','+a[r]+') × '+(r-l)+' = '+area+'; best = '+best+'. Move '+(a[l]<=a[r]?'left':'right')+' (shorter or equal wall).');if(a[l]<=a[r])l++;else r--;}
 }else if(kind==='cover3'){
  title='Minimum covering window · ABC';const a=[...'ADOBECODEBANC'],need={A:1,B:1,C:1},have={};let l=0,formed=0,best=Infinity,bestStart=0;
  for(let r=0;r<a.length;r++){const x=a[r];if(x in need){have[x]=(have[x]||0)+1;if(have[x]===need[x])formed++;}
   f(arr(a,range(l,r),[],'Expand right')+map(have),'Added '+x+'; '+formed+'/3 requirements satisfied.');
   while(formed===3){let len=r-l+1;if(len<best){best=len;bestStart=l;}f(arr(a,range(l,r),[], 'Valid covering window')+map(have),'Record '+a.slice(l,r+1).join('')+'; best = '+a.slice(bestStart,bestStart+best).join('')+'. Then shrink.');
    const y=a[l++];if(y in need){if(have[y]===need[y])formed--;have[y]--;}
   }
  }f(arr(a,range(bestStart,bestStart+best-1),[],'Best cover'),'Final answer = '+a.slice(bestStart,bestStart+best).join('')+'.');
 }else if(kind==='deque3'){
  title='Monotonic deque · k = 3';const a=[1,3,-1,-3,5,3,6,7],q=[],out=[],k=3;
  for(let r=0;r<a.length;r++){while(q.length&&q[0]<=r-k)q.shift();while(q.length&&a[q.at(-1)]<=a[r])q.pop();q.push(r);if(r>=k-1)out.push(a[q[0]]);f(arr(a,range(Math.max(0,r-k+1),r),[],'Window')+'<small>Candidate deque (index → value)</small>'+map(Object.fromEntries(q.map(i=>[i,a[i]]))), 'Deque front = '+a[q[0]]+'. '+(r>=k-1?'Output: ['+out.join(', ')+']':'Waiting for a full window.'));}
 }else if(kind==='jump3'){
  title='Last-seen index jumps · abba';const a=[...'abba'],last={};let l=0,best=0;
  for(let r=0;r<a.length;r++){const c=a[r],p=last[c];if(p!==undefined&&p>=l)l=p+1;last[c]=r;best=Math.max(best,r-l+1);f(arr(a,range(l,r),[],'Unique suffix')+map(last),'Read '+c+'; previous position '+(p===undefined?'absent':p)+'. left = '+l+' (never decreases); best = '+best+'.');}
 }
 let i=0;function draw(){const data=frames[i];if(!data)return;el.innerHTML='<div class="widget"><div class="section-head" style="margin:0"><h3>'+title+'</h3><small>Step '+(i+1)+' / '+frames.length+'</small></div>'+data.html+'<div class="widget-result">'+data.msg+'</div><div class="buttons"><button class="btn secondary" data-s="-1" '+(!i?'disabled':'')+'>Previous</button><button class="btn" data-s="1" '+(i===frames.length-1?'disabled':'')+'>Next step</button><button class="btn secondary" data-reset>Reset</button></div></div>';el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{i=Math.max(0,Math.min(frames.length-1,i+Number(b.dataset.s)));draw()});el.querySelector('[data-reset]').onclick=()=>{i=0;draw()};}draw();
}
