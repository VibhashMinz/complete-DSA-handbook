window.LEARNING=window.LEARNING||{};
window.LEARNING[4]={
problems:[
['704','Binary Search','Easy','binary-search','Write the closed-interval invariant and eliminate the tested middle on a mismatch.'],
['34','Find First and Last Position of Element in Sorted Array','Medium','find-first-and-last-position-of-element-in-sorted-array','Think of two transitions in a run of equal elements, not an arbitrary match.'],
['1011','Capacity To Ship Packages Within D Days','Medium','capacity-to-ship-packages-within-d-days','Ask how many days a proposed capacity requires if each day is filled greedily.'],
['410','Split Array Largest Sum','Hard','split-array-largest-sum','Decide whether a proposed maximum group sum permits at most k contiguous groups.'],
['154','Find Minimum in Rotated Sorted Array II','Hard','find-minimum-in-rotated-sorted-array-ii','Consider what can safely be discarded when the midpoint and right endpoint are equal.']
],
qs:[
['For exact search on a closed interval [lo,hi], which update discards a middle value strictly below target?',['hi=mid','lo=mid','lo=mid+1','hi=mid-1'],2,'The middle and every smaller element cannot be the target.'],
['What does lowerBound([1,2,2,2,4], 2) return?',['0','1','3','4'],1,'Lower bound is the first index whose value is at least target.'],
['What is upperBound([1,2,2,2,4], 2)?',['1','2','3','4'],3,'Upper bound is the first index whose value is strictly greater.'],
['What is lowerBound([1,4,7], 10)?',['-1','2','3','0'],2,'The list length is a valid insertion sentinel.'],
['For last-true search that uses lo=mid when feasible, which midpoint avoids stagnation?',['floor((lo+hi)/2)','ceil((lo+hi)/2)','lo','hi-1'],1,'Rounding upward makes lo advance when two candidates remain.'],
['Why does a capacity predicate permit binary search?',['The input is always sorted','Feasible capacities remain feasible when increased','It is a constant-time check','The capacity must be a power of two'],1,'The truth values form a false prefix and true suffix.'],
['What is worst-case rotated-minimum search with arbitrary duplicates?',['O(1)','O(log n)','O(n)','O(n²)'],2,'Equal endpoints can force one-by-one trimming.'],
['If a predicate is O(n) and the answer range has M integers, complexity?',['O(log n)','O(n+M)','O(n log M) plus bounds','O(M log n)'],2,'Each halving invokes a linear feasibility check.'],
['Which comparison avoids overflow when checking m*m <= n for positive m?',['m <= n/m using integer division','m*n <= n','m < n','m*m < 0'],0,'Division keeps intermediate values bounded.'],
['For a valid median partition, what must hold?',['Aleft >= Bright','Every cut must be equal','Aleft <= Bright and Bleft <= Aright','A and B must have the same size'],2,'Cross-boundary ordering ensures every left item is no larger than every right item.']
],
mastery:['Prove safe elimination before coding','Implement exact match with a closed interval','Derive lower and upper bounds using a half-open interval','Handle insertion point n and duplicate ranges','Prove first-true and last-true predicates and termination','Search rotated arrays and explain duplicate degradation','Find a peak with the adjacent-slope proof','Handle matrix mapping and integer square-root overflow','Derive minimum-capacity and maximum-gap feasibility checks','Explain median partition and its cross comparisons','Solve the practice ladder in at least two languages'],
cards:[
['Binary search invariant?','The sought candidate or boundary remains in the unresolved interval after each elimination.'],
['Exact-search loop contract?','Closed [lo,hi], lo<=hi, move mid+1 or mid-1, return -1 on exhaustion.'],
['Lower bound vs upper bound?','First index >= target vs first index > target.'],
['Count occurrences in a sorted array?','upperBound(target) - lowerBound(target).'],
['First feasible answer condition?','False prefix then true suffix; keep feasible mid with hi=mid.'],
['Last feasible answer midpoint?','Use the upper midpoint so lo=mid cannot stall.'],
['Rotated search with distinct values?','At least one side is sorted; use endpoint range checks to decide.'],
['Why does binary search on answer cost O(n log M)?','A linear feasibility check runs for each of O(log M) candidate halvings.'],
['How do you avoid overflow in sqrt search?','For positive mid, compare mid <= n / mid with integer division.'],
['Median partition invariant?','Cuts preserve required left size; each left boundary must be <= opposite right boundary.']
],
lead:'Master safe elimination, duplicate boundaries and monotone answer spaces: from index lookup to senior-level optimization.',
challenge:'Minimum Processing Speed',
challengeDesc:'Given nonempty positive piles and an integer h at least the number of piles, return the smallest positive integer speed that processes all piles within h hours. Each hour works on a single pile; excess capacity is lost.',
dartDraft:"int minSpeed(List<int> piles, int h) {\n  // Find the first feasible speed.\n  return 0;\n}\n\nvoid main() {\n  print(minSpeed([3, 6, 7, 11], 8));\n}",
jsDraft:"function minSpeed(piles, h) {\n  // Find the first feasible speed.\n  return 0;\n}",
testCases:[[[3,6,7,11],8,4],[[30,11,23,4,20],5,30],[[30,11,23,4,20],6,23],[[1],1,1],[[9],3,3],[[1,1,1],9,1],[[1000000000,1000000000],2,1000000000],[[5,5,5],6,3],[[2,3],5,1]]
};
function vizChapter4(el,kind){
 const frames=[];
 const f=(html,msg)=>frames.push({html,msg});
 const row=(a,lo,hi,m=-1,extra=[])=>'<div class="array-scroll"><div class="array">'+a.map((v,i)=>'<div class="cell '+(i===m?'active':i>=lo&&i<=hi?'done':'')+'"><span class="idx">'+(extra[i]??i)+'</span><b>'+v+'</b></div>').join('')+'</div></div>';
 const bounds=(lo,hi,m)=>'<div class="map-grid"><span>lo = '+lo+'</span><span>hi = '+hi+'</span><span>mid = '+m+'</span></div>';
 let title='';
 if(kind==='exact4'||kind==='rotated4'){
  const rotated=kind==='rotated4',a=rotated?[4,5,6,7,0,1,2]:[2,5,8,12,16,23,38,56,72],target=rotated?0:23;
  title=rotated?'Rotated array · target 0':'Exact binary search · target 23';
  let lo=0,hi=a.length-1;
  while(lo<=hi){
   const m=lo+Math.floor((hi-lo)/2);let msg;
   if(a[m]===target){f(row(a,lo,hi,m)+bounds(lo,hi,m),'Found target at index '+m+'.');break}
   let nl=lo,nh=hi;
   if(!rotated){if(a[m]<target){nl=m+1;msg='Mid value is too small; discard through mid.'}else{nh=m-1;msg='Mid value is too large; discard mid and the right side.'}}
   else if(a[lo]<=a[m]){if(a[lo]<=target&&target<a[m]){nh=m-1;msg='Left half sorted; target belongs there.'}else{nl=m+1;msg='Left half sorted; target outside its range.'}}
   else{if(a[m]<target&&target<=a[hi]){nl=m+1;msg='Right half sorted; target belongs there.'}else{nh=m-1;msg='Right half sorted; target outside its range.'}}
   f(row(a,lo,hi,m)+bounds(lo,hi,m),msg+' Next interval ['+nl+', '+nh+'].');lo=nl;hi=nh;
  }
 }else if(kind==='lower4'){
  title='Lower bound · first value ≥ 2';const a=[1,2,2,2,4,6];let lo=0,hi=a.length;
  while(lo<hi){const m=lo+Math.floor((hi-lo)/2),ok=a[m]>=2;f(row(a,lo,hi-1,m)+bounds(lo,hi,m),a[m]+' ≥ 2 is '+ok+'. '+(ok?'Keep mid as possible boundary; hi = mid.':'Eliminate mid; lo = mid + 1.')+' hi is exclusive.');if(ok)hi=m;else lo=m+1}
  f(row(a,lo,lo,lo)+bounds(lo,hi,'—'),'First matching index = '+lo+'.');
 }else if(kind==='answer4'||kind==='speed4'){
  title=kind==='answer4'?'Feasibility boundary · deadline 8':'Minimum feasible speed · complete dry run';
  const piles=[3,6,7,11],h=8,a=Array.from({length:11},(_,i)=>i+1),labels=a.map(k=>piles.reduce((s,p)=>s+Math.ceil(p/k),0)<=h?'T':'F');
  let lo=1,hi=11;
  if(kind==='answer4')f(row(a,0,10,-1,labels),'Each speed above shows T if the total hours fit the deadline, otherwise F. Find the first T.');
  while(lo<hi){const m=lo+Math.floor((hi-lo)/2),hours=piles.map(p=>Math.ceil(p/m)),total=hours.reduce((a,b)=>a+b,0),ok=total<=h;
   f(row(a,lo-1,hi-1,m-1,labels)+bounds(lo,hi,m)+'<div class="map-grid">'+piles.map((p,i)=>'<span>'+p+' ÷ '+m+' → '+hours[i]+'h</span>').join('')+'</div>','Total '+total+'h: '+(ok?'feasible; keep mid and move hi.':'infeasible; move lo to mid+1.'));
   if(ok)hi=m;else lo=m+1;
  }
  f(row(a,lo-1,lo-1,lo-1,labels)+bounds(lo,hi,'—'),'Minimum feasible speed = '+lo+'.');
 }else if(kind==='last4'){
  title='Maximize minimum gap · place 3 devices';const positions=[1,2,4,8,9],a=Array.from({length:9},(_,i)=>i);
  function placements(d){const chosen=[positions[0]];for(const p of positions.slice(1))if(p-chosen.at(-1)>=d)chosen.push(p);return chosen}
  const labels=a.map(d=>placements(d).length>=3?'T':'F');let lo=0,hi=8;
  while(lo<hi){const m=lo+Math.ceil((hi-lo)/2),chosen=placements(m),ok=chosen.length>=3;f(row(a,lo,hi,m,labels)+bounds(lo,hi,m)+'<div class="map-grid">'+chosen.map(p=>'<span>Place at '+p+'</span>').join('')+'</div>','Gap '+m+' allows '+chosen.length+' placements. '+(ok?'Feasible; retain mid and search larger.':'Infeasible; search smaller.'));if(ok)lo=m;else hi=m-1}
  f(row(a,lo,lo,lo,labels)+bounds(lo,hi,'—'),'Maximum feasible gap = '+lo+'.');
 }
 let i=0;
 function draw(){const data=frames[i];if(!data)return;el.innerHTML='<div class="widget"><div class="section-head" style="margin:0"><h3>'+title+'</h3><small>Step '+(i+1)+' / '+frames.length+'</small></div>'+data.html+'<div class="widget-result">'+data.msg+'</div><div class="buttons"><button class="btn secondary" data-s="-1" '+(!i?'disabled':'')+'>Previous</button><button class="btn" data-s="1" '+(i===frames.length-1?'disabled':'')+'>Next step</button><button class="btn secondary" data-reset>Reset</button></div></div>';el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{i=Math.max(0,Math.min(frames.length-1,i+Number(b.dataset.s)));draw()});el.querySelector('[data-reset]').onclick=()=>{i=0;draw()};}
 draw();
}
