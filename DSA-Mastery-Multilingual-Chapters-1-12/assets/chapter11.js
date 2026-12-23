window.LEARNING=window.LEARNING||{};
window.LEARNING[11]={
problems:[
['1971','Find if Path Exists in Graph','Easy','find-if-path-exists-in-graph','Mark vertices when discovered and explore all reachable neighbors from the source.'],
['210','Course Schedule II','Medium','course-schedule-ii','Track unfinished prerequisites and build a valid processing order.'],
['785','Is Graph Bipartite?','Medium','is-graph-bipartite','Propagate opposite colors across edges in every connected component.'],
['127','Word Ladder','Hard','word-ladder','Treat a one-letter transformation as an edge and generate neighbors only when needed.'],
['1293','Shortest Path in a Grid with Obstacles Elimination','Hard','shortest-path-in-a-grid-with-obstacles-elimination','A state includes not only position but also obstacle-removal budget.']
],
qs:[
['Which representation fits V=100,000 and E=200,000?',['Adjacency matrix','Adjacency list','All-pairs path table','Complete tree'],1,'Sparse graph lists need O(V+E), not O(V²).'],
['When should BFS mark a vertex visited?',['After all neighbors finish','When enqueued','Only when target found','Never'],1,'First discovery is final shortest distance in an unweighted graph.'],
['What does DFS guarantee in general?',['Shortest edge-count path','Reachability from source','Sorted vertices','Acyclic graph'],1,'DFS can reach target via a longer path.'],
['How handle disconnected components?',['Start only at 0','Sort edges','Start a traversal at every unseen vertex','Use recursion only'],2,'One traversal cannot see unrelated components.'],
['Simple undirected cycle condition?',['Any seen neighbor','Seen neighbor other than parent','Vertex has degree one','Two neighbors unvisited'],1,'Reverse discovery edge to parent is not a cycle.'],
['Directed cycle in DFS?',['Edge to gray active ancestor','Edge to any black vertex','Edge to white vertex','Indegree zero'],0,'Gray means currently on DFS call path.'],
['Kahn indegree invariant?',['Original outdegree','Edges from unprocessed vertices','Number of visited neighbors','Distance from root'],1,'Ready iff no remaining incoming edges.'],
['Kahn processes fewer than V vertices. Meaning?',['Graph necessarily bipartite','Directed cycle remains','All vertices isolated','Order always valid'],1,'Remaining graph has no zero-indegree vertex.'],
['Bipartite graph contradiction?',['Edge between opposite colors','Same-color edge','Even cycle','Isolated node'],1,'An odd cycle prevents two-coloring.'],
['Multi-source BFS starts with?',['Only first source','All sources at distance zero','Sources at distance one in random order','Every vertex as visited'],1,'Queue seeds before exploration produce nearest-source distance.']
],
mastery:['Distinguish directed/undirected, weighted/unweighted, paths and components','Build edge list, adjacency matrix and adjacency list','Implement BFS shortest path and parent reconstruction','Implement recursive and iterative DFS frames','Label components and flood fill a grid','Derive multi-source BFS and implicit state identity','Detect undirected cycles with parent and directed cycles with colors','Produce valid topological orders using DFS and Kahn','Check bipartite coloring across all components','Explain SCC condensation, graph clone identity and bridge preview','Solve Course Schedule progression and all five practice tasks'],
cards:[
['Adjacency list complexity?','O(V+E) storage and O(degree) neighbor enumeration.'],
['BFS invariant?','First discovery gives shortest distance; mark on enqueue.'],
['DFS frame?','Store vertex and next neighbor index to reproduce recursive entry/exit.'],
['Components?','Start at each unseen vertex, mark its reachable undirected component.'],
['Undirected cycle?','Seen nonparent edge in simple graph.'],
['Directed cycle?','Edge to active gray node; black is complete.'],
['Kahn ordering?','Enqueue all zero-indegree, decrement outgoing edges, success iff V processed.'],
['Bipartite?','Two colors with opposite endpoints; equivalent to no odd cycle.'],
['Multi-source BFS?','Initialize all sources at zero; first discovery minimizes distance to any.'],
['SCC?','Maximal mutually reachable directed vertices; condensation is a DAG.']
],
lead:'Understand graph representation, traverse explicit and implicit graphs, detect cycles, order dependencies, color components and reason about graph correctness.',
challenge:'Course Schedule',
challengeDesc:'Given n courses and prerequisites [course, prerequisite], return true iff every course can be completed. Assume valid zero-based endpoints. Self-loops and duplicate prerequisite edges may occur. An empty course list is possible.',
dartDraft:"bool canFinish(int n, List<List<int>> prerequisites) {\n  // Track unfinished prerequisite counts.\n  return false;\n}\n\nvoid main() { print(canFinish(2, [[1,0]])); }",
jsDraft:"function canFinish(n, prerequisites) {\n  // Edge prerequisite -> course. Return a boolean.\n  return false;\n}",
testCases:[
[2,[[1,0]],true],[2,[[1,0],[0,1]],false],[4,[[1,0],[2,0],[3,1],[3,2]],true],
[5,[[1,0],[3,2],[2,3]],false],[1,[[0,0]],false],[3,[[1,0],[1,0]],true],[0,[],true],
[5,[],true],[6,[[1,0],[2,1],[3,2],[4,3],[5,4]],true],[4,[[1,0],[2,1],[1,2],[3,2]],false]
]
};
function vizChapter11(el,kind){
 const frames=[],f=(html,msg)=>frames.push({html,msg});
 const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 const row=(label,a,active=[])=>'<div class="array-scroll"><small>'+esc(label)+'</small><div class="array">'+(a.length?a.map((v,i)=>'<div class="cell '+(active.includes(i)?'active':'')+'"><span class="idx">'+i+'</span><b>'+esc(v)+'</b></div>').join(''):'<span class="muted">empty</span>')+'</div></div>';
 const stats=(...pairs)=>'<div class="map-grid">'+pairs.map(([k,v])=>'<span>'+esc(k)+' = '+esc(v)+'</span>').join('')+'</div>';
 const edges=[[0,1],[0,2],[1,3],[2,3],[3,4]],pos=[[45,35],[155,35],[45,130],[155,130],[265,130],[265,35]];
 const dag=[[0,1],[0,2],[1,3],[2,3]],dagPos=[[45,80],[145,35],[145,130],[250,80]];
 function adjacency(n,e,directed=false){const g=Array.from({length:n},()=>[]);for(const [u,v] of e){g[u].push(v);if(!directed)g[v].push(u);}return g;}
 function graph(points,e,directed=false,active=[],done=[],labels=[],colors=[]){
  let h='<div class="tree-scroll"><div class="tree-diagram graph-diagram" style="width:'+Math.max(310,...points.map(p=>p[0]+48))+'px;height:'+Math.max(190,...points.map(p=>p[1]+55))+'px">';
  for(const [u,v] of e){const [x,y]=points[u],[xx,yy]=points[v],dx=xx-x,dy=yy-y,len=Math.hypot(dx,dy);if(!len)continue;const trim=directed?19:0;h+='<span class="tree-edge '+(directed?'graph-arrow':'')+'" style="left:'+(x+dx/len*trim)+'px;top:'+(y+dy/len*trim)+'px;width:'+(len-2*trim)+'px;transform:rotate('+Math.atan2(dy,dx)*180/Math.PI+'deg)"></span>';}
  points.forEach(([x,y],i)=>{const c=colors[i]===0?'graph-zero':colors[i]===1?'graph-one':'';h+='<div class="tree-node '+c+' '+(active.includes(i)?'tree-active':done.includes(i)?'tree-done':'')+'" style="left:'+x+'px;top:'+y+'px"><b>'+i+'</b>'+(labels[i]!==undefined?'<small>'+esc(labels[i])+'</small>':'')+'</div>';});
  return h+'</div></div>';
 }
 let title='';
 if(kind==='repr11'){
  title='One graph · three representations';const g=adjacency(6,edges);
  f(graph(pos,edges)+row('Edges',edges.map(e=>e.join('–'))),'Edge list stores one entry per undirected edge.');
  for(let i=0;i<g.length;i++)f(graph(pos,edges,false,[i,...g[i]])+row('Neighbors of '+i,g[i]),'Adjacency list stores the neighbors of vertex '+i+'.');
  f(graph(pos,edges)+g.map((ns,i)=>row('Matrix row '+i,Array.from({length:g.length},(_,j)=>Number(ns.includes(j))))).join(''),'Matrix stores every possible pair, including zeros.');
 }else if(kind==='bfs11'||kind==='multi11'){
  const multi=kind==='multi11';title=multi?'Multi-source BFS · sources 0 and 4':'BFS · shortest distance from 0';
  const g=adjacency(6,edges),dist=Array(6).fill(-1),q=multi?[0,4]:[0],done=[];q.forEach(i=>dist[i]=0);
  const show=(active=[],head=0)=>graph(pos,edges,false,active,done,dist.map(d=>d<0?'∞':'d='+d))+row('Queue',q.slice(head));
  f(show(q),'Seed all sources before traversal.');for(let head=0;head<q.length;head++){const u=q[head];done.push(u);for(const v of g[u])if(dist[v]<0){dist[v]=dist[u]+1;q.push(v);}f(show([u],head+1),'Expand '+u+'; newly discovered neighbors get distance '+(dist[u]+1)+'.');}
  f(show([],q.length)+row('Distances',dist),'Vertex 5 is unreachable (-1).');
 }else if(kind==='dfs11'){
  title='DFS · enter and finish frames';const g=adjacency(6,edges),seen=new Set([0]),done=[],st=[[0,0]],order=[0];
  const show=()=>graph(pos,edges,false,st.map(f=>f[0]),done)+row('Call stack',st.map(f=>f[0]))+row('Entry order',order);
  f(show(),'Enter 0.');while(st.length){const frame=st.at(-1),u=frame[0];if(frame[1]===g[u].length){st.pop();done.push(u);f(show(),'Finish '+u+'; return.');continue;}const v=g[u][frame[1]++];if(!seen.has(v)){seen.add(v);order.push(v);st.push([v,0]);f(show(),'Discover '+v+' and descend.');}}
  f(show(),'DFS from 0 cannot reach isolated vertex 5.');
 }else if(kind==='components11'){
  title='Connected components';const g=adjacency(6,edges),ids=Array(6).fill(-1);let c=0;
  f(graph(pos,edges,false,[],[],ids),'Find the first unassigned vertex.');
  for(let s=0;s<6;s++){if(ids[s]!==-1)continue;const q=[s];ids[s]=c;f(graph(pos,edges,false,[s],[],ids),'Start component '+c+'.');for(let h=0;h<q.length;h++){let u=q[h];for(const v of g[u])if(ids[v]===-1){ids[v]=c;q.push(v);}f(graph(pos,edges,false,[u],[],ids)+row('Frontier',q.slice(h+1)),'Expand component '+c+' from '+u+'.');}c++;}
  f(graph(pos,edges,false,[],[],ids)+stats(['components',c]),'Every vertex has a component ID.');
 }else if(kind==='cycle11'){
  title='Directed cycles · gray versus black';const cases=[dag,[...dag,[3,0]]];
  for(let k=0;k<cases.length;k++){const e=cases[k],g=adjacency(4,e,true),color=Array(4).fill(0),st=[[0,0]];color[0]=1;
   const show=()=>graph(dagPos,e,true,color.map((v,i)=>v===1?i:-1).filter(i=>i>=0),color.map((v,i)=>v===2?i:-1).filter(i=>i>=0),color.map(v=>['white','gray','black'][v]))+row('Active frames',st.map(f=>f[0]));
   f(show(),k?'Add edge 3→0, creating a cycle.':'Diamond DAG: reach finished vertices safely.');let cycle=false;
   while(st.length){const frame=st.at(-1),u=frame[0];if(frame[1]===g[u].length){color[u]=2;st.pop();f(show(),'Finish '+u+' (black).');continue;}const v=g[u][frame[1]++];if(color[v]===1){f(show(),'Edge '+u+'→'+v+' points to gray ancestor: cycle.');cycle=true;break;}if(!color[v]){color[v]=1;st.push([v,0]);f(show(),'Enter '+v+' (gray).');}else f(show(),'Edge to black '+v+' is safe.');}f(show()+stats(['cycle',cycle]),cycle?'Directed cycle exists.':'No directed cycle.');
  }
 }else if(kind==='topo11'||kind==='course11'){
  const course=kind==='course11';title=course?'Course Schedule · Kahn progression':'Topological sort · Kahn';
  const cases=course?[dag,[...dag,[3,0]]]:[dag];for(let k=0;k<cases.length;k++){const e=cases[k],g=adjacency(4,e,true),ind=Array(4).fill(0),out=[],q=[];
    for(const [u,v] of e)ind[v]++;ind.forEach((d,i)=>{if(!d)q.push(i);});
    const show=(head=0,active=[])=>graph(dagPos,e,true,active,out,ind.map(d=>'in='+d))+row('Ready queue',q.slice(head))+row('Processed order',out);
    f(show(),k?'Cycle added; all courses blocked.':'Ready queue starts with zero-indegree vertices.');
    for(let head=0;head<q.length;head++){const u=q[head];out.push(u);for(const v of g[u])if(--ind[v]===0)q.push(v);f(show(head+1,[u]),'Complete '+u+'; decrement each outgoing dependency.');}
    f(show(q.length)+stats(['processed',out.length],['possible',out.length===4]),out.length===4?'All courses processed.':'Queue empty before all vertices processed.');
  }
 }else if(kind==='color11'){
  title='Bipartite coloring · even and odd cycles';
  const p=[[45,35],[155,35],[155,130],[45,130]],cases=[[[0,1],[1,2],[2,3],[3,0]],[[0,1],[1,2],[2,0],[2,3]]];
  for(const e of cases){const g=adjacency(4,e),color=Array(4).fill(-1),q=[0];color[0]=0;let ok=true;const show=(a=[])=>graph(p,e,false,a,[],color.map(x=>x<0?'uncolored':'color '+x),color);
    f(show([0]),'Seed vertex 0 with color 0.');outer:for(let h=0;h<q.length;h++){const u=q[h];for(const v of g[u]){if(color[v]===-1){color[v]=1-color[u];q.push(v);f(show([u,v]),'Assign opposite color to '+v+'.');}else if(color[v]===color[u]){ok=false;f(show([u,v]),'Adjacent vertices have the same color: contradiction.');break outer;}}}f(show()+stats(['bipartite',ok]),ok?'Every edge joins opposite colors.':'Odd cycle prevents a two-coloring.');
  }
 }
 let i=0;function draw(){const data=frames[i];if(!data)return;el.innerHTML='<div class="widget"><div class="section-head" style="margin:0"><h3>'+title+'</h3><small>Step '+(i+1)+' / '+frames.length+'</small></div>'+data.html+'<div class="widget-result">'+esc(data.msg)+'</div><div class="buttons"><button class="btn secondary" data-s="-1" '+(!i?'disabled':'')+'>Previous</button><button class="btn" data-s="1" '+(i===frames.length-1?'disabled':'')+'>Next step</button><button class="btn secondary" data-reset>Reset</button></div></div>';el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{i=Math.max(0,Math.min(frames.length-1,i+Number(b.dataset.s)));draw()});el.querySelector('[data-reset]').onclick=()=>{i=0;draw()};}
 draw();
}
