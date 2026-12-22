window.LEARNING=window.LEARNING||{};
window.LEARNING[2]={
problems:[
['724','Find Pivot Index','Easy','find-pivot-index','Compare the sum strictly to the left of each candidate against the sum strictly to its right.'],
['523','Continuous Subarray Sum','Medium','continuous-subarray-sum','Consider congruent prefix remainders and remember the minimum required subarray length.'],
['525','Contiguous Array','Medium','contiguous-array','Represent zeros and ones as opposite contributions, then reason about equal cumulative states.'],
['327','Count of Range Sum','Hard','count-of-range-sum','Express each valid subarray as a difference of two prefixes, then think about counting values in an interval.'],
['1074','Number of Submatrices That Sum to Target','Hard','number-of-submatrices-that-sum-to-target','Fix two boundaries and reduce the other dimension to a familiar exact-sum subarray problem.']
],
qs:[
['For a conventional n+1 prefix array, what is inclusive sum [l,r]?',['p[r]-p[l]','p[r+1]-p[l]','p[r+1]-p[l+1]','p[r]+p[l]'],1,'Using a leading zero, p[i] counts elements before i.'],
['When a hash table puts two different keys in the same bucket, what next?',['Treat them as equal','Discard the second','Resolve collision and compare keys for equality','Always replace the first'],2,'Equal hashes do not imply equal keys.'],
['Which map value is needed to count all exact-sum subarrays?',['Latest index','Boolean membership','Frequency of earlier prefix sums','Sorted array position'],2,'Repeated prefixes correspond to distinct starting boundaries.'],
['Why initialize prefix frequency with {0:1}?',['Count an empty result as a solution','Include subarrays beginning at index zero','Prevent integer overflow','Sort the keys'],1,'The zero-length prefix represents a valid starting boundary.'],
['Why can a simple positive-sum sliding window fail with negatives?',['Negative keys cannot be hashed','Sum is not monotonic as pointers move','Arrays disallow negative values','Prefix sums are always negative'],1,'Expansion may reduce the sum and shrinking may increase it.'],
['For longest exact-sum subarray, which prefix position should be retained?',['Earliest','Latest','Average','Any random index'],0,'The earliest valid start maximizes length for a current endpoint.'],
['What is the purpose of subtracting v at diff[r+1]?',['Remove the first update','Cancel the range effect after r','Sort the diff array','Make every prefix positive'],1,'The cumulative effect must stop after the inclusive right endpoint.'],
['Kadane on [-5,-2,-9] for a nonempty subarray returns?',['0','-16','-5','-2'],3,'Initialize from the first element to exclude empty subarrays.'],
['Why is 2D prefix sum overlap added back in a rectangle query?',['It was subtracted twice','It is always zero','To double the rectangle','To create a new row'],0,'The outside top and left strips overlap.'],
['Why is first-missing-positive placement linear despite an inner while?',['The loop never executes','Each successful swap fixes at least one final slot','Sorting is constant time','All values are different'],1,'Useful swaps are globally bounded by n; guard duplicates.']
],
mastery:['Explain array access versus insertion costs','Explain collisions and equality/hashCode','Choose Set, Map or counting array','Derive inclusive and half-open prefix queries','Build prefix/suffix accumulation','Count exact-sum subarrays with repeated prefixes','Use earliest prefix positions for longest ranges','Explain modular prefix and XOR complements','Prove Kadane invariant and handle all-negative arrays','Apply offline difference updates and 2D prefixes','Analyze in-place placement and solve practice ladder'],
cards:[
['When use a Set rather than Map?','When membership alone is needed; use a map for frequencies, indices or groups.'],
['What does p[i] represent?','The sum of the first i input values (exclusive of index i).'],
['Inclusive range sum [l,r]?','p[r+1] − p[l].'],
['Why seed prefix frequencies with zero?','To represent the empty prefix, allowing nonempty subarrays that start at index 0.'],
['Count vs. longest exact-sum subarray?','Count: prefix frequency. Longest: earliest prefix position.'],
['Why query before inserting current prefix?','It prevents a zero-length subarray from being counted, especially when k=0.'],
['What is Kadane’s invariant?','ending = best nonempty sum ending here; best = best ending sum over all processed positions.'],
['How apply an offline range increment?','diff[l] += v; diff[r+1] -= v; accumulate deltas.'],
['What is a collision?','Two unequal keys may share a hash or bucket. Key equality distinguishes them.'],
['When choose a count array?','If the value domain is small enough to allocate and initialize direct-index storage.']
],
dartDraft:"int countSubarrays(List<int> a, int k) {\n  // Write your solution.\n  return 0;\n}\n\nvoid main() {\n  print(countSubarrays([1, 2, 1, 2], 3));\n}",
jsDraft:"function countSubarrays(a, k) {\n  // Write your solution.\n  return 0;\n}",
testCases:[[[1,2,1,2],3,3],[[0,0,0],0,6],[[1,-1,1],1,3],[[],0,0],[[3],3,1],[[2,2],5,0],[[-1,-1,1],-1,3]],
lead:'Learn to avoid repeated scans using indexed storage, hash-based lookups and cumulative state.',
challenge:'Subarray Sum Equals K',
challengeDesc:'Count nonempty contiguous subarrays whose sum equals k. Values may be negative, zero or positive.'
};
function vizChapter2(el,kind){
 const array=(a,active=[],done=[],label='')=>'<div class="array-scroll"><small>'+label+'</small><div class="array">'+a.map((v,i)=>'<div class="cell '+(active.includes(i)?'active':done.includes(i)?'done':'')+'"><span class="idx">'+i+'</span><b>'+v+'</b></div>').join('')+'</div></div>';
 const map=(m)=>'<div class="map-grid">'+(Object.keys(m).length?Object.entries(m).map(([k,v])=>'<span>'+k+' → '+v+'</span>').join(''):'<span>Empty</span>')+'</div>';
 const cases={hash2:'Hash table · collision resolution',freq2:'Frequency map · count as you scan',prefix2:'Prefix sum · build and query',diff2:'Difference array · offline updates',kadane2:'Kadane · maximum subarray',subarray2:'Exact sum · prefix frequency'};
 let step=0; const max={hash2:4,freq2:5,prefix2:6,diff2:3,kadane2:8,subarray2:4}[kind];
 function draw(){
  let html='',msg='';
  if(kind==='hash2'){
   const a=[12,7,4,17],b=Array.from({length:5},()=>[]);
   a.slice(0,step).forEach(x=>b[x%5].push(x));
   html=array(a,step>0?[step-1]:[],[],'Inserted keys');
   html+='<div class="hash-buckets">'+b.map((x,i)=>'<div><strong>Bucket '+i+'</strong><span>'+ (x.length?x.join(' → '):'empty')+'</span></div>').join('')+'</div>';
   msg=step===0?'Begin with an empty table. Hash h(x)=x mod 5.':'Insert '+a[step-1]+': bucket '+a[step-1]%5+'. '+(b[a[step-1]%5].length>1?'Collision: retain distinct keys and resolve by equality.':'No collision.');
  }
  if(kind==='freq2'){
   const a=[4,2,4,3,2],m={};a.slice(0,step).forEach(x=>m[x]=(m[x]||0)+1);
   html=array(a,step?[step-1]:[],Array.from({length:Math.max(0,step-1)},(_,i)=>i),'Input')+map(m);
   msg=step?'Read '+a[step-1]+', count becomes '+m[a[step-1]]+'.':'Start with an empty map.';
  }
  if(kind==='prefix2'){
   const a=[2,-1,4,3,-2],p=[0];a.forEach(x=>p.push(p.at(-1)+x));const built=Math.min(step,5);
   html=array(a,built&&step<6?[built-1]:step===6?[1,2,3]:[],[],'Array a')+array(p.map((x,i)=>i<=built?x:'—'),step===6?[1,4]:[built],[],'Prefix P (leading zero)');
   msg=step===0?'P[0] = 0.':step===6?'Inclusive query [1,3]: P[4] − P[1] = 8 − 2 = 6.':'P['+built+'] = '+p[built-1]+' + '+a[built-1]+' = '+p[built]+'.';
  }
  if(kind==='diff2'){
   const d=[0,0,0,0,0,0];if(step>=1){d[1]+=3;d[4]-=3}if(step>=2){d[2]+=2;d[5]-=2}
   html=array(d,step===1?[1,4]:step===2?[2,5]:[],[],'Difference array');
   if(step===3){let s=0;html+=array(d.slice(0,5).map(v=>s+=v),[],[0,1,2,3,4],'Accumulated final changes')}
   msg=['Start with zeros.','Add 3 to [1,3]: diff[1] += 3; diff[4] -= 3.','Add 2 to [2,4]: diff[2] += 2; diff[5] -= 2.','Accumulate from left to right: [0,3,5,5,2].'][step];
  }
  if(kind==='kadane2'){
   const a=[-2,1,-3,4,-1,2,1,-5,4];let end=a[0],best=a[0],start=0,bs=0,be=0;
   for(let i=1;i<=step;i++){if(a[i]>end+a[i]){end=a[i];start=i}else end+=a[i];if(end>best){best=end;bs=start;be=i}}
   html=array(a,[step],Array.from({length:be-bs+1},(_,i)=>bs+i),'Array · green marks best saved range');
   msg='Current ending = '+end+'; best so far = '+best+'. Best range ['+bs+','+be+'].';
  }
  if(kind==='subarray2'){
   const a=[1,2,1,2],m={0:1};let sum=0,ans=0,added=0,need=0,before={...m};
   for(let i=0;i<step;i++){sum+=a[i];need=sum-3;before={...m};added=m[need]||0;ans+=added;m[sum]=(m[sum]||0)+1}
   html=array(a,step?[step-1]:[],[],'Input · target 3')+'<small>Earlier prefix frequencies before current lookup</small>'+map(before);
   msg=step?'Prefix '+sum+'; need '+need+'; add '+added+' valid starts. Total = '+ans+'.':'Seed empty prefix 0 → 1.';
  }
  el.innerHTML='<div class="widget"><div class="section-head" style="margin:0"><h3>'+cases[kind]+'</h3><small>Step '+(step+1)+' / '+(max+1)+'</small></div>'+html+'<div class="widget-result">'+msg+'</div><div class="buttons"><button class="btn secondary" data-s="-1" '+(!step?'disabled':'')+'>Previous</button><button class="btn" data-s="1" '+(step===max?'disabled':'')+'>Next step</button><button class="btn secondary" data-reset>Reset</button></div></div>';
  el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{step=Math.max(0,Math.min(max,step+Number(b.dataset.s)));draw()});el.querySelector('[data-reset]').onclick=()=>{step=0;draw()};
 }draw();
}
