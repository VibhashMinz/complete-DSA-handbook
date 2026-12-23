window.LEARNING=window.LEARNING||{};
window.LEARNING[14]={
problems:[
['746','Min Cost Climbing Stairs','Easy','min-cost-climbing-stairs','Define the minimum cost of reaching each position rather than the cost of the current step.'],
['416','Partition Equal Subset Sum','Medium','partition-equal-subset-sum','Reduce to exact subset feasibility after checking total parity.'],
['309','Best Time to Buy and Sell Stock with Cooldown','Medium','best-time-to-buy-and-sell-stock-with-cooldown','Separate holding, just-sold and rest states; buying has a cooldown constraint.'],
['115','Distinct Subsequences','Hard','distinct-subsequences','Compare prefixes and count disjoint ways to match the final target character or skip a source character.'],
['1547','Minimum Cost to Cut a Stick','Hard','minimum-cost-to-cut-a-stick','Include boundary positions and choose which cut splits an interval first.']
],
qs:[
['What is a sufficient DP state?',['All historical decisions always','Minimum information determining future possibilities','Only the current array value','Only input length'],1,'Histories reaching same state must have equivalent future choices.'],
['Memoization reduces repeated work by?',['Sorting','Caching answers by state','Using greedy local choice','Deleting recursion bases'],1,'Compute each reachable state once.'],
['Exact subset sum dp[0] feasibility?',['false','true','INF','Unknown'],1,'Empty subset sums to zero.'],
['0/1 knapsack compressed capacity direction?',['Ascending','Descending','Random','No iteration'],1,'Descending prevents using current item twice.'],
['Unbounded coin combinations loop order?',['Amount outer, coin inner','Coin outer, amount ascending','Coin descending, amount descending','Always recursive'],1,'Canonical denomination order avoids permutations.'],
['Edit distance empty string to length j?',['0','j','INF','j²'],1,'Insert j characters.'],
['LIS tails array means?',['Always one valid LIS','Minimum achievable tail for each length','Sorted input only','All selected indices'],1,'Replacing tails may not preserve one actual witness.'],
['Why choose last balloon in interval DP?',['It is largest value','Its neighbors are fixed boundaries','Always cheaper','No overlap ever'],1,'This separates subproblems.'],
['Tree robbery take node transition?',['Take both children','Take node + skip child states','Skip all grandchildren','Maximum child only'],1,'Adjacent nodes cannot both be selected.'],
['TSP DP state must include?',['Only mask','Mask and final vertex','Only distance','Only vertex'],1,'Next edge depends on last vertex.']
],
mastery:['Define precise state, base, transition and answer','Compare recursion, memoization, tabulation and rolling storage','Analyze state count, transition costs and numeric sentinels','Implement 1D counting and adjacency-constrained choices','Distinguish 0/1 vs unbounded knapsack and counting loops','Use grid DP and sequence prefix tables','Reconstruct an LCS and distinguish LIS tails from witness','Model stock transitions, weighted scheduling and interval DP','Use tree choose/skip summaries and understand rerooting','Use mask assignment, TSP and digit tight states','Derive House Robber progression and test all practice problems'],
cards:[
['State definition?','All and only information needed for future choices.'],
['Memo vs tabulation?','Top-down on demand vs bottom-up dependency order.'],
['Impossible min/max state?','INF/NEG; guard before arithmetic.'],
['0/1 vs unbounded compression?','0/1 capacity descending; unbounded ascending.'],
['Coin combinations vs permutations?','Coin outer vs amount outer.'],
['LCS recurrence?','Match diagonal+1, otherwise max(top,left).'],
['Edit distance recurrence?','Match diagonal, otherwise 1+min(delete,insert,replace).'],
['Interval DP order?','Increasing interval length or equivalent dependency order.'],
['Tree take/skip?','Take parent adds child skip; skip parent adds child max.'],
['Bitmask state count?','2^n subsets, optional last vertex factor n.']
],
lead:'Derive DP states and transitions systematically, optimize memory, reconstruct witnesses and master 1D, grid, sequence, knapsack, interval, tree and bitmask patterns.',
challenge:'House Robber',
challengeDesc:'Return maximum sum of nonadjacent elements. May select none, so empty and all-negative arrays return 0. Assume integer sums within safe bounds. Try the rolling two-state solution after deriving the recurrence.',
dartDraft:"int rob(List<int> nums) {\n  // Max sum of nonadjacent values; selection may be empty.\n  return 0;\n}\n\nvoid main() { print(rob([2,7,9,3,1])); }",
jsDraft:"function rob(nums) {\n  // Max sum of nonadjacent values; selection may be empty.\n  return 0;\n}",
testCases:[
[[],0],[[5],5],[[-5,-1],0],[[2,3,2],4],[[2,7,9,3,1],12],[[1,2,3,1],4],
[[0,0,0],0],[[9,1,1,9],18],[[-1,5,-2,6,-4],11],[[1000000000,0,1000000000,0,1000000000],3000000000]
]
};
function vizChapter14(el,kind){
 const frames=[],f=(html,msg)=>frames.push({html,msg});
 const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 const fmt=x=>x===Infinity?'∞':x===-Infinity?'−∞':x==null?'·':String(x);
 const row=(label,a,active=[])=>'<div class="array-scroll"><small>'+esc(label)+'</small><div class="array">'+(a.length?a.map((v,i)=>'<div class="cell '+(active.includes(i)?'active':'')+'"><span class="idx">'+i+'</span><b>'+esc(fmt(v))+'</b></div>').join(''):'<span class="muted">empty</span>')+'</div></div>';
 const stats=(...pairs)=>'<div class="map-grid">'+pairs.map(([k,v])=>'<span>'+esc(k)+' = '+esc(fmt(v))+'</span>').join('')+'</div>';
 function matrix(a,active=[],deps=[],col=null,labels=null){
  const cols=col||Array.from({length:a[0]?.length||0},(_,i)=>i),rs=labels||a.map((_,i)=>i);
  let h='<div class="dp-scroll"><table class="dp-matrix"><thead><tr><th></th>'+cols.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>';
  a.forEach((r,i)=>{h+='<tr><th>'+esc(rs[i])+'</th>'+r.map((v,j)=>'<td class="'+(active.some(x=>x[0]===i&&x[1]===j)?'dp-active':deps.some(x=>x[0]===i&&x[1]===j)?'dp-dep':'')+'">'+esc(fmt(v))+'</td>').join('')+'</tr>';});return h+'</tbody></table></div>';
 }
 let title='';
 if(kind==='memo14'){
   title='Memoization · stairs(5)';const memo=Array(6).fill(null),calls=[];
   const show=(i)=>row('Cache',memo,[i])+row('Active calls',calls);
   function dfs(i){calls.push(i);f(show(i),'Request ways('+i+').');if(memo[i]!==null){f(show(i),'Cache hit: reuse '+memo[i]+'.');calls.pop();return memo[i];}
    memo[i]=i<=1?1:dfs(i-1)+dfs(i-2);f(show(i),'Store ways('+i+') = '+memo[i]+'.');calls.pop();return memo[i];}
   f(row('Cache',memo),'Uncomputed states start empty.');const ans=dfs(5);f(row('Cache',memo)+stats(['answer',ans]),'Each distinct state solved once.');
 }else if(kind==='rob14'||kind==='rolling14'){
   const rolling=kind==='rolling14';title=rolling?'House Robber · rolling state':'House Robber · prefix table';const a=[2,7,9,3,1],dp=[0,...Array(a.length).fill(null)];let p=0,q=0;
   f(row('Houses',a)+(rolling?stats(['p',p],['q',q]):row('dp',dp,[0])),'Empty selection has value 0.');
   for(let i=1;i<=a.length;i++){const take=p+a[i-1],skip=q,next=Math.max(take,skip);dp[i]=next;
    f(row('Houses',a,[i-1])+(rolling?stats(['old p',p],['old q',q],['take',take],['skip',skip],['next',next]):row('dp prefix length',dp,[i])+stats(['take',take],['skip',skip])),'Compare take versus skip at prefix '+i+'.');p=q;q=next;if(rolling)f(stats(['new p',p],['new q',q]),'Update both rolling values only after calculating next.');}
   f(row('Optimal prefix values',dp)+stats(['answer',q]),'Answer 12; rolling needs only two scalars.');
 }else if(kind==='knap14'){
   title='0/1 knapsack · descend capacity';const items=[[2,3],[3,4],[4,5]],cap=5,dp=Array(cap+1).fill(0);
   f(row('dp by capacity',dp),'Empty set gives value 0 at every capacity.');
   for(const [w,v] of items){for(let c=cap;c>=w;c--){const old=dp[c],candidate=dp[c-w]+v;dp[c]=Math.max(old,candidate);f(row('dp',dp,[c,c-w])+stats(['item weight',w],['value',v],['skip',old],['take',candidate]),'Descending order: dp['+(c-w)+'] still from previous item.');}}
   f(row('dp',dp)+stats(['capacity 5',dp[5]]),'Best value is 7.');
 }else if(kind==='coin14'){
   title='Coin combinations · ascending amount';const coins=[1,2,5],A=5,dp=[1,...Array(A).fill(0)];
   f(row('dp amount',dp),'dp[0]=1: empty combination.');
   for(const coin of coins)for(let x=coin;x<=A;x++){dp[x]+=dp[x-coin];f(row('dp amount',dp,[x,x-coin])+stats(['coin',coin]),'Add combinations ending with one more coin '+coin+'.');}
   f(row('dp',dp)+stats(['ways for 5',dp[5]]),'Canonical denomination order counts 4 combinations.');
 }else if(kind==='grid14'){
   title='Grid paths · top and left';const a=[[0,0,0],[0,1,0],[0,0,0]],dp=a.map(r=>r.map(()=>null));
   f(matrix(a)+matrix(dp),'1 means blocked; open start initialized to one.');
   for(let i=0;i<a.length;i++)for(let j=0;j<a[0].length;j++){dp[i][j]=a[i][j]?0:i===0&&j===0?1:(i?dp[i-1][j]:0)+(j?dp[i][j-1]:0);const deps=[];if(i)deps.push([i-1,j]);if(j)deps.push([i,j-1]);f(matrix(dp,[[i,j]],deps),'Cell '+i+','+j+(a[i][j]?' blocked, reset to zero.':': sum top and left.'));}
   f(matrix(dp)+stats(['paths',dp[2][2]]),'Bottom-right has two paths.');
 }else if(kind==='lcs14'||kind==='edit14'){
   const edit=kind==='edit14',a=edit?'cat':'abcde',b=edit?'cut':'ace',dp=Array.from({length:a.length+1},(_,i)=>Array.from({length:b.length+1},(_,j)=>i===0?(edit?j:0):j===0?(edit?i:0):null));
   title=edit?'Edit distance · prefix grid':'LCS · two-prefix grid';
   const show=(act=[],deps=[])=>matrix(dp,act,deps,['ε',...b],['ε',...a]);
   f(show(),'Initialize empty-prefix base row and column.');
   for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){const same=a[i-1]===b[j-1];if(edit)dp[i][j]=same?dp[i-1][j-1]:1+Math.min(dp[i-1][j-1],dp[i-1][j],dp[i][j-1]);else dp[i][j]=same?1+dp[i-1][j-1]:Math.max(dp[i-1][j],dp[i][j-1]);f(show([[i,j]],same?[[i-1,j-1]]:[[i-1,j],[i,j-1],...(edit?[[i-1,j-1]]:[])]),same?'Characters match: use diagonal.':edit?'Mismatch: min insert, delete, replace plus one.':'Mismatch: skip one final character.');}
   f(show()+stats(['answer',dp[a.length][b.length]]),edit?'One replacement transforms cat into cut.':'LCS ace has length 3.');
 }else if(kind==='lis14'){
   title='LIS · minimum possible tails';const a=[10,9,2,5,3,7,101,18],tails=[];
   f(row('Input',a),'Each position in tails means a subsequence length, not necessarily one common witness.');
   for(let i=0;i<a.length;i++){const x=a[i];let j=tails.findIndex(y=>y>=x);if(j<0)j=tails.length;const append=j===tails.length;tails[j]=x;f(row('Input',a,[i])+row('tails',tails,[j]),append?'Append: longer subsequence now possible.':'Replace first tail ≥ '+x+'; smaller tail leaves flexibility.');}
   f(row('tails',tails)+stats(['LIS length',tails.length]),'Length 4; tails array need not be actual subsequence.');
 }else if(kind==='interval14'){
   title='Burst Balloons · choose final pop';const a=[1,3,1,5,1],n=a.length,dp=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j<=i+1?0:null));
   f(row('Padded values',a)+matrix(dp),'Adjacent boundaries have no balloons between them.');
   for(let gap=2;gap<n;gap++)for(let l=0;l+gap<n;l++){const r=l+gap;let best=0;for(let k=l+1;k<r;k++){const v=dp[l][k]+dp[k][r]+a[l]*a[k]*a[r];best=Math.max(best,v);dp[l][r]=best;f(row('Last pop',a,[l,k,r])+matrix(dp,[[l,r]],[[l,k],[k,r]])+stats(['candidate',v]),'Try last balloon '+k+' while boundaries '+l+', '+r+' remain.');}}
   f(matrix(dp)+stats(['answer',dp[0][n-1]]),'Full interval optimum.');
 }else if(kind==='tree14'){
   title='Tree robbery · postorder states';const nodes=[3,2,3,3,1],children=[[1,2],[3],[4],[],[]],take=Array(5).fill(null),skip=Array(5).fill(null);
   const points=[[145,30],[70,95],[220,95],[100,160],[250,160]];
   const show=(active=[])=>'<div class="tree-scroll"><div class="tree-diagram" style="width:310px;height:210px">'+children.map((cs,i)=>cs.map(j=>{const [x,y]=points[i],[xx,yy]=points[j];return '<span class="tree-edge" style="left:'+x+'px;top:'+y+'px;width:'+Math.hypot(xx-x,yy-y)+'px;transform:rotate('+Math.atan2(yy-y,xx-x)*180/Math.PI+'deg)"></span>';}).join('')).join('')+points.map(([x,y],i)=>'<div class="tree-node '+(active.includes(i)?'tree-active':take[i]!==null?'tree-done':'')+'" style="left:'+x+'px;top:'+y+'px"><b>'+nodes[i]+'</b>'+(take[i]!==null?'<small>'+skip[i]+'/'+take[i]+'</small>':'')+'</div>').join('')+'</div></div><small>Node label: skip / take</small>';
   f(show(),'Postorder: leaves before parent.');
   function dfs(i){children[i].forEach(dfs);skip[i]=children[i].reduce((s,j)=>s+Math.max(skip[j],take[j]),0);take[i]=nodes[i]+children[i].reduce((s,j)=>s+skip[j],0);f(show([i])+stats(['skip',skip[i]],['take',take[i]]),'Take node excludes child; skip allows each child best.');}
   dfs(0);f(show([0])+stats(['answer',Math.max(skip[0],take[0])]),'Choose larger root state.');
 }else if(kind==='mask14'){
   title='Assignment · subset mask states';const cost=[[4,2,7],[3,5,1],[6,4,3]],n=3,dp=Array(1<<n).fill(Infinity);dp[0]=0;const show=(act=[])=>matrix(cost)+row('DP mask 0..7',dp,act);
   f(show(),'Mask 000: no assigned jobs.');
   for(let mask=0;mask<7;mask++){if(dp[mask]===Infinity)continue;const i=mask.toString(2).replace(/0/g,'').length;for(let j=0;j<n;j++)if(!(mask&(1<<j))){const next=mask|(1<<j),v=dp[mask]+cost[i][j];dp[next]=Math.min(dp[next],v);f(show([mask,next])+stats(['mask',mask.toString(2).padStart(3,'0')],['worker',i],['job',j]),'Assign unused job '+j+', transition to mask '+next.toString(2).padStart(3,'0')+'.');}}
   f(show([7])+stats(['answer',dp[7]]),'Mask 111: all jobs assigned.');
 }else if(kind==='stock14'){
   title='Stock state machine · fee example';const prices=[1,3,2,8,4,9],fee=2;let cash=0,hold=-Infinity;
   f(row('Sample prices',prices)+stats(['cash',cash],['hold',hold]),'Before any day, holding is impossible.');
   for(let i=0;i<prices.length;i++){const p=prices[i],nc=Math.max(cash,hold+p-fee),nh=Math.max(hold,cash-p);f(row('Sample prices',prices,[i])+stats(['prev cash',cash],['prev hold',hold],['next cash',nc],['next hold',nh]),'Compare idle and transaction from previous states.');cash=nc;hold=nh;}
   f(stats(['max completed profit',cash]),'Answer comes from non-holding state.');
 }
 let i=0;function draw(){const data=frames[i];if(!data)return;el.innerHTML='<div class="widget"><div class="section-head" style="margin:0"><h3>'+title+'</h3><small>Step '+(i+1)+' / '+frames.length+'</small></div>'+data.html+'<div class="widget-result">'+esc(data.msg)+'</div><div class="buttons"><button class="btn secondary" data-s="-1" '+(!i?'disabled':'')+'>Previous</button><button class="btn" data-s="1" '+(i===frames.length-1?'disabled':'')+'>Next step</button><button class="btn secondary" data-reset>Reset</button></div></div>';el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{i=Math.max(0,Math.min(frames.length-1,i+Number(b.dataset.s)));draw()});el.querySelector('[data-reset]').onclick=()=>{i=0;draw()};}
 draw();
}
