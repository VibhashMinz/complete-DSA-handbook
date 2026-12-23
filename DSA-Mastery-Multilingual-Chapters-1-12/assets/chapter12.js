window.LEARNING=window.LEARNING||{};
window.LEARNING[12]={
problems:[
['1971','Find if Path Exists in Graph (DSU revisit)','Easy','find-if-path-exists-in-graph','Revisit the previous traversal problem by merging endpoints, then compare representatives.'],
['787','Cheapest Flights Within K Stops','Medium','cheapest-flights-within-k-stops','Convert stops to an edge budget and avoid using same-round updates.'],
['1584','Min Cost to Connect All Points','Medium','min-cost-to-connect-all-points','Model point distances as undirected edge weights; consider dense Prim without materializing all edges.'],
['778','Swim in Rising Water','Hard','swim-in-rising-water','Optimize the maximum required elevation rather than total travel cost.'],
['1697','Checking Existence of Edge Length Limited Paths','Hard','checking-existence-of-edge-length-limited-paths','Sort edges and queries by threshold; maintain connectivity monotonically.']
],
qs:[
['Which shortest path algorithm fits nonnegative unequal weights?',['Plain BFS','Dijkstra','DSU','Kruskal'],1,'Dijkstra finalizes the smallest tentative distance with nonnegative edges.'],
['Why skip a heap record when its distance differs from dist[u]?',['It is a stale candidate','It is too small to matter','Every repeated vertex is a negative cycle','Heap is sorted'],0,'Newer relaxation has improved the recorded distance.'],
['When does 0–1 BFS use the front of deque?',['Weight one','Weight zero','Every edge','Only source'],1,'Zero-cost transitions remain at the same distance layer.'],
['What does Bellman-Ford round k with snapshots represent?',['Exactly k vertices','Best walks with at most k edges','All-pairs distances','Minimum spanning tree'],1,'Current round uses only previous-round distances.'],
['A reachable negative cycle affects which vertices?',['All graph vertices','Only vertices on cycle','Vertices reachable from that cycle','Only source'],2,'A walk can loop then travel from cycle to those vertices.'],
['Floyd-Warshall outer loop?',['Destination j','Source i','Intermediate k','Edge weight'],2,'Each phase adds one allowed intermediate vertex.'],
['DSU size consulted at which node?',['Any vertex','Representative root','Leaf only','Largest index'],1,'Non-root size may be stale.'],
['Kruskal accepts an edge when?',['Endpoints already connected','Edge points away from source','Endpoints have distinct DSU roots','Weight positive only'],2,'It joins two different components without a cycle.'],
['Prim priority key?',['Cumulative source distance','Lightest edge crossing current cut','Vertex id','Number of hops'],1,'MST is not source shortest path tree.'],
['A disconnected undirected graph yields?',['An MST containing all nodes','A minimum spanning forest','A directed cycle','No valid edges'],1,'MST exists only when nonempty graph connected.']
],
mastery:['Explain relaxation, reachability and infinity sentinel','Choose BFS, Dijkstra, Bellman-Ford, Floyd or DAG shortest paths from constraints','Implement Dijkstra with stale entries and path recovery','Use deque for weights 0/1','Detect and propagate reachable negative-cycle effects','Implement Floyd-Warshall and negative-cycle pair detection','Handle bounded-edge shortest paths and minimax costs','Implement DSU path compression and union by size','Use DSU for incremental components and redundant edges','Prove cut property and implement Kruskal/Prim minimum spanning forest','Derive Network Delay progression and solve practice ladder'],
cards:[
['Relaxation?','If finite d[u]+w<d[v], improve d[v] and optional parent.'],
['Dijkstra precondition?','Nonnegative weights; valid min extraction finalizes distance.'],
['Lazy priority queue?','Push every strict improvement; skip popped entries whose key differs from latest distance.'],
['0–1 BFS deque?','Weight 0 to front, weight 1 to back.'],
['Bellman-Ford?','V-1 edge-budget passes; further improvement implies reachable negative cycle.'],
['Floyd-Warshall?','Intermediate k outermost; negative diagonal identifies negative cycle.'],
['DSU invariant?','Roots represent disjoint components; size at root only.'],
['Kruskal?','Process sorted edges, union distinct components.'],
['Prim?','Min frontier edge to outside current tree; skip stale internal edges.'],
['MST vs shortest paths?','Minimize total spanning edge cost versus individual route cost.']
],
lead:'Master weighted relaxation, shortest-path selection, negative cycles, connectivity with DSU and minimum spanning forests.',
challenge:'Network Delay Time',
challengeDesc:'Return maximum shortest distance from source to all vertices, or -1 if any unreachable. Edges are [u,v,w] with zero-based endpoints and nonnegative weights. n>=1. JavaScript runner supplies Heap, INF, weightedGraph and dijkstra unless already defined.',
dartDraft:"// Reuse Heap from Chapter 9 and weightedGraph/dijkstra from section 4.\nint networkDelay(int n,List<List<int>> edges,int source) {\n  // Compute max distance or -1.\n  return -1;\n}\n\nvoid main() { print(networkDelay(3, [[0,1,2],[1,2,4]], 0)); }",
jsDraft:"// Runner provides dijkstra, weightedGraph, Heap and INF.\nfunction networkDelay(n, edges, source) {\n  // Compute max shortest distance or -1.\n  return -1;\n}",
testCases:[
[4,[[0,1,10],[0,2,2],[2,1,3],[1,3,1],[2,3,9]],0,6],
[3,[[0,1,1]],0,-1],[1,[],0,0],[3,[[0,1,0],[1,2,0]],0,0],
[2,[[0,1,10],[0,1,2]],0,2],[3,[[1,0,4],[1,2,1]],1,4],
[3,[[0,1,2],[1,0,0],[1,2,7],[0,2,10]],0,9],
[4,[[3,2,3],[2,1,4],[1,0,5]],3,12],[2,[[0,0,0]],0,-1],
[4,[[0,1,1000000000],[1,2,1000000000],[2,3,1000000000]],0,3000000000]
]
};
function vizChapter12(el,kind){
 const frames=[],f=(html,msg)=>frames.push({html,msg});
 const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 const fmt=x=>x===Infinity?'∞':x===-Infinity?'−∞':String(x);
 const row=(label,a,active=[])=>'<div class="array-scroll"><small>'+esc(label)+'</small><div class="array">'+(a.length?a.map((v,i)=>'<div class="cell '+(active.includes(i)?'active':'')+'"><span class="idx">'+i+'</span><b>'+esc(fmt(v))+'</b></div>').join(''):'<span class="muted">empty</span>')+'</div></div>';
 const stats=(...pairs)=>'<div class="map-grid">'+pairs.map(([k,v])=>'<span>'+esc(k)+' = '+esc(fmt(v))+'</span>').join('')+'</div>';
 const pos=[[45,40],[185,35],[45,150],[290,150]],sample=[[0,1,10],[0,2,2],[2,1,3],[1,3,1],[2,3,9]];
 function graph(points,edges,directed=true,active=[],done=[],labels=[],selected=[]){
  let h='<div class="tree-scroll"><div class="tree-diagram graph-diagram" style="width:'+Math.max(340,...points.map(p=>p[0]+49))+'px;height:'+Math.max(210,...points.map(p=>p[1]+55))+'px">';
  edges.forEach(([u,v,w],i)=>{const [x,y]=points[u],[xx,yy]=points[v],dx=xx-x,dy=yy-y,len=Math.hypot(dx,dy);if(!len)return;const trim=directed?19:0,sel=selected.includes(i);
   h+='<span class="tree-edge '+(directed?'graph-arrow':'')+' '+(sel?'weighted-selected':'')+'" style="left:'+(x+dx/len*trim)+'px;top:'+(y+dy/len*trim)+'px;width:'+(len-2*trim)+'px;transform:rotate('+Math.atan2(dy,dx)*180/Math.PI+'deg)"></span>';
   h+='<span class="edge-weight" style="left:'+((x+xx)/2-dy/len*12)+'px;top:'+((y+yy)/2+dx/len*12)+'px">'+esc(w)+'</span>';
  });
  points.forEach(([x,y],i)=>h+='<div class="tree-node '+(active.includes(i)?'tree-active':done.includes(i)?'tree-done':'')+'" style="left:'+x+'px;top:'+y+'px"><b>'+i+'</b>'+(labels[i]!==undefined?'<small>'+esc(fmt(labels[i]))+'</small>':'')+'</div>');
  return h+'</div></div>';
 }
 const adjacency=(n,es,undirected=false)=>{const g=Array.from({length:n},()=>[]);es.forEach(([u,v,w],i)=>{g[u].push([v,w,i]);if(undirected)g[v].push([u,w,i]);});return g;};
 let title='';
 if(kind==='relax12'){
  title='Relaxation · update only when cheaper';const e=[[0,1,10],[0,2,2],[2,1,3]],p=pos.slice(0,3),d=[0,10,2];
  f(graph(p,e,true,[0],[],d),'Tentative d[1]=10 and d[2]=2.');
  f(graph(p,e,true,[2,1],[],d,[2])+stats(['candidate',5],['old distance',10]),'Relax 2→1: 2+3 < 10.');
  d[1]=5;f(graph(p,e,true,[1],[],d,[2]),'Improve d[1] to 5; parent is 2.');
 }else if(kind==='dijkstra12'||kind==='delay12'){
  title=kind==='delay12'?'Network delay · maximum shortest distance':'Dijkstra · min-priority relaxation';
  const g=adjacency(4,sample),d=[0,Infinity,Infinity,Infinity],h=[[0,0]],done=[];
  const view=(active=[],selected=[])=>graph(pos,sample,true,active,done,d,selected)+row('Queue candidates (distance, vertex)',h.slice().sort((a,b)=>a[0]-b[0]).map(e=>e.join(':')));
  f(view([0]),'Source distance 0; others are ∞.');
  while(h.length){h.sort((a,b)=>a[0]-b[0]);const [du,u]=h.shift();
    if(du!==d[u]){f(view([u]),'Skip stale record '+du+' for '+u+'. Current distance '+d[u]+'.');continue;}
    done.push(u);f(view([u]),'Extract valid minimum '+u+' at '+du+'.');
    for(const [v,w,i] of g[u])if(du+w<d[v]){d[v]=du+w;h.push([d[v],v]);f(view([u,v],[i]),'Relax '+u+'→'+v+' to '+d[v]+'.');}
  }
  f(view()+stats(['maximum',Math.max(...d)]),'Shortest distances finalized; network delay 6.');
 }else if(kind==='zero12'){
  title='0–1 BFS · two distance layers';const e=[[0,1,1],[0,2,0],[2,1,0],[1,3,1],[2,3,1]],g=adjacency(4,e),d=[0,Infinity,Infinity,Infinity],q=[[0,0]];
  const show=(a=[])=>graph(pos,e,true,a,[],d)+row('Deque distance:vertex',q.map(x=>x.join(':')));
  f(show([0]),'Seed source at zero.');while(q.length){const [du,u]=q.shift();if(du!==d[u]){f(show([u]),'Skip stale record.');continue;}for(const [v,w] of g[u])if(du+w<d[v]){d[v]=du+w;if(w===0)q.unshift([d[v],v]);else q.push([d[v],v]);f(show([u,v]),'Weight '+w+': push '+v+(w===0?' to FRONT.':' to BACK.'));}}
  f(show(),'Final distances: [0,0,0,1].');
 }else if(kind==='minimax12'){
  title='Minimax path · smallest bottleneck';const e=[[0,1,8],[0,2,4],[2,1,4],[1,3,4],[2,3,9]],g=adjacency(4,e),d=[0,Infinity,Infinity,Infinity],q=[[0,0]],done=[];
  const show=(a=[])=>graph(pos,e,true,a,done,d)+row('Heap cost:vertex',q.slice().sort((a,b)=>a[0]-b[0]).map(x=>x.join(':')));
  f(show([0]),'Start at source with bottleneck 0.');
  while(q.length){q.sort((a,b)=>a[0]-b[0]);const [du,u]=q.shift();if(du!==d[u])continue;done.push(u);if(u===3){f(show([3]),'Minimum bottleneck to 3 is '+du+'.');break;}
    for(const [v,w] of g[u]){const cand=Math.max(du,w);if(cand<d[v]){d[v]=cand;q.push([cand,v]);f(show([u,v]),'Relax with max('+du+','+w+') = '+cand+'.');}}
  }
 }else if(kind==='bellman12'||kind==='bound12'){
  const bounded=kind==='bound12';title=bounded?'Bounded flights · snapshots':'Bellman-Ford · negative-cycle impact';
  const e=bounded?[[0,1,1],[1,3,1],[0,3,5]]:[[0,1,1],[1,2,-3],[2,1,1],[2,3,2]],d0=[0,Infinity,Infinity,Infinity];let d=d0;
  f(graph(pos,e,true,[0],[],d),'Round 0: source only.');
  const rounds=bounded?2:3;
  for(let k=1;k<=rounds;k++){const next=d.slice();for(const [u,v,w] of e)if(d[u]!==Infinity&&d[u]+w<next[v])next[v]=d[u]+w;d=next;f(graph(pos,e,true,[],[],d)+row('distances',d),'Round '+k+': at most '+k+' edges.');}
  if(bounded)f(graph(pos,e,true,[3],[],d),'One edge costs 5; two edges cost 2. Do not chain within a pass.');
  else{const q=[],bad=new Set();for(const [u,v,w] of e)if(d[u]!==Infinity&&d[u]+w<d[v]&&!bad.has(v)){bad.add(v);q.push(v);}f(graph(pos,e,true,q,[],d),'Further improvement after n−1 passes: negative cycle impact.');
   for(let h=0;h<q.length;h++)for(const [u,v] of e)if(u===q[h]&&!bad.has(v)){bad.add(v);q.push(v);}for(const v of bad)d[v]=-Infinity;f(graph(pos,e,true,[...bad],[],d),'Propagate unbounded cost to all reachable vertices.');}
 }else if(kind==='floyd12'){
  title='Floyd-Warshall · intermediate k';const n=3,e=[[0,1,7],[0,2,2],[2,1,1],[1,0,4]],d=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:Infinity));
  for(const [u,v,w] of e)d[u][v]=Math.min(d[u][v],w);
  const show=()=>d.map((r,i)=>row('From '+i,r)).join('');
  f(show(),'Direct-edge matrix.');for(let k=0;k<n;k++){for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(d[i][k]+d[k][j]<d[i][j])d[i][j]=d[i][k]+d[k][j];f(show(),'Allow vertex '+k+' as intermediate.');}
  f(show(),'Shortest pair distances; e.g. 0→1 improves from 7 to 3.');
 }else if(kind==='dsu12'){
  title='Union-Find · size and compression';const p=[0,1,2,3,4,5],size=Array(6).fill(1);let components=6;
  const find=x=>{let r=x;while(p[r]!==r)r=p[r];while(p[x]!==x){const a=p[x];p[x]=r;x=a;}return r;};
  const view=()=>row('parent',p)+row('size (root entries valid)',size)+stats(['components',components]);
  f(view(),'Each vertex is its own representative.');for(const [a,b] of [[0,1],[2,3],[0,2],[4,5]]){let x=find(a),y=find(b);if(size[x]<size[y])[x,y]=[y,x];p[y]=x;size[x]+=size[y];components--;f(view(),'Union '+a+', '+b+': attach smaller root '+y+' under '+x+'.');}
  const root=find(3);f(view(),'find(3) compresses the path to root '+root+'.');f(view(),'union(1,3) would be rejected: same root.');
 }else if(kind==='kruskal12'||kind==='prim12'){
  const kr=kind==='kruskal12';title=kr?'Kruskal · smallest safe edge':'Prim · cheapest crossing edge';
  const e=[[0,1,4],[0,2,1],[1,2,2],[1,3,3],[2,3,5]],chosen=[],seen=[];let cost=0;
  const view=(a=[])=>graph(pos,e,false,a,seen,[],chosen)+stats(['cost',cost])+row('Accepted edges',chosen.map(i=>e[i].join(':')));
  f(view(),'Start with no selected edges.');
  if(kr){const p=[0,1,2,3],find=x=>{while(p[x]!==x)x=p[x];return x;};const ids=e.map((_,i)=>i).sort((a,b)=>e[a][2]-e[b][2]);
    for(const i of ids){const [u,v,w]=e[i];if(find(u)===find(v)){f(view([u,v]),'Reject '+u+'–'+v+': cycle.');continue;}p[find(v)]=find(u);chosen.push(i);cost+=w;f(view([u,v]),'Accept weight '+w+' between distinct components.');}}
  else{seen.push(0);f(view([0]),'Start tree at 0.');while(seen.length<4){const choices=e.map((_,i)=>i).filter(i=>seen.includes(e[i][0])!==seen.includes(e[i][1])).sort((a,b)=>e[a][2]-e[b][2]);const i=choices[0],[u,v,w]=e[i];seen.push(seen.includes(u)?v:u);chosen.push(i);cost+=w;f(view([u,v]),'Choose cheapest crossing edge of weight '+w+'.');}}
  f(view(),'Three accepted edges connect four vertices; total cost 6.');
 }
 let i=0;function draw(){const data=frames[i];if(!data)return;el.innerHTML='<div class="widget"><div class="section-head" style="margin:0"><h3>'+title+'</h3><small>Step '+(i+1)+' / '+frames.length+'</small></div>'+data.html+'<div class="widget-result">'+esc(data.msg)+'</div><div class="buttons"><button class="btn secondary" data-s="-1" '+(!i?'disabled':'')+'>Previous</button><button class="btn" data-s="1" '+(i===frames.length-1?'disabled':'')+'>Next step</button><button class="btn secondary" data-reset>Reset</button></div></div>';el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{i=Math.max(0,Math.min(frames.length-1,i+Number(b.dataset.s)));draw()});el.querySelector('[data-reset]').onclick=()=>{i=0;draw()};}
 draw();
}
