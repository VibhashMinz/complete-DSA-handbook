window.LEARNING=window.LEARNING||{};
window.LEARNING[8]={
problems:[
['104','Maximum Depth of Binary Tree','Easy','maximum-depth-of-binary-tree','Define the height returned by a null subtree, then combine both child heights.'],
['98','Validate Binary Search Tree','Medium','validate-binary-search-tree','Pass ancestor bounds, not merely a parent comparison.'],
['236','Lowest Common Ancestor of a Binary Tree','Medium','lowest-common-ancestor-of-a-binary-tree','Think about how a subtree returns information about one or both target node references.'],
['124','Binary Tree Maximum Path Sum','Hard','binary-tree-maximum-path-sum','Separate a complete candidate joining two branches from the downward gain returned to the parent.'],
['297','Serialize and Deserialize Binary Tree','Hard','serialize-and-deserialize-binary-tree','Choose a traversal with explicit missing-child markers so the decoder knows where every subtree ends.']
],
qs:[
['What is the strict BST invariant?',['Immediate left child smaller only','Every left-subtree key smaller; every right-subtree key greater','Root always median','Tree must be complete'],1,'Ancestor ranges constrain entire subtrees.'],
['With height measured in nodes, height of null and leaf?',['-1 and 0','0 and 1','1 and 2','0 and 0'],1,'Null contributes no nodes.'],
['Which traversal emits left,node,right?',['Preorder','Postorder','Inorder','Level order'],2,'Inorder gives ascending order in a strict BST.'],
['Why freeze queue size at each BFS level?',['To sort values','To process current layer without mixing children','To lower memory to O(1)','To avoid null root'],1,'Enqueued children belong to next layer.'],
['Worst lookup in a skewed plain BST?',['O(log n)','O(n)','O(1)','O(n²)'],1,'Height can equal n.'],
['When general-tree LCA returns nonnull nodes from both children, what do you return?',['Right child only','Current node','Left child only','Null'],1,'Both targets are in separate branches below current.'],
['For maximum path sum, what should a child return to parent?',['Two-branch complete path','Best single downward branch beginning at child','All leaf values','Height'],1,'Returning both arms would create a fork.'],
['Why does preorder serialization need null markers?',['Values may be negative','Without markers shape can be ambiguous','To sort keys','To avoid recursion'],1,'A sole child could be left or right.'],
['With heights measured in nodes, diameter through current in edges?',['l+r+1','max(l,r)','l+r','l-r'],2,'One edge per node in each child branch including connection to current.'],
['Why undo prefix frequency after returning from tree DFS?',['Prefixes are sorted','Sibling paths must not see other branch prefixes','To remove root itself','To ensure negative values vanish'],1,'Map contains only prefixes on active ancestry.']
],
mastery:['Define height, depth, width and strict BST ordering','Implement all three recursive and iterative DFS traversals','Use frozen BFS layer size and understand queue space','Return correct bottom-up information and balance sentinel','Handle root-to-leaf and arbitrary downward path constraints','Use identity-based LCA and explain existence contract','Implement BST search, insert, delete and validate ancestor ranges','Use inorder for kth smallest and understand iterator costs','Reconstruct from unique traversals and reject inconsistent inputs','Serialize with null markers and distinguish path gain from answer','Derive diameter in one postorder traversal and solve practice ladder'],
cards:[
['DFS orders?','Pre: node-left-right; in: left-node-right; post: left-right-node.'],
['Height convention?','Null=0, leaf=1; diameter uses edges.'],
['BFS layer invariant?','Freeze queue size and process exactly that many nodes before next layer.'],
['Strict BST validation?','Carry optional exclusive lower/upper bounds from all ancestors.'],
['BST lookup complexity?','O(h), logarithmic only when height is logarithmic.'],
['LCA in general tree?','Return current when both branches return a target; propagate one otherwise. Both targets must exist.'],
['Kth smallest BST?','Inorder ascending; stop on kth pop.'],
['Reconstruct from preorder/inorder?','Preorder root, inorder split; map unique values to indices.'],
['Serialize without ambiguity?','Preorder plus an explicit token for every null child.'],
['Diameter return contract?','Return single downward height; update global best with left+right heights.']
],
lead:'Master recursive tree contracts, ordered BST pruning, traversal state and interview-grade ancestor/path/serialization patterns.',
challenge:'Diameter of Binary Tree',
challengeDesc:'Return the longest simple path length in edges. The path may lie fully below the root. TreeNode contains val, left and right; the runner builds a tree from compact level-order values with null missing children.',
dartDraft:"class TreeNode {\n  int val;\n  TreeNode? left, right;\n  TreeNode(this.val, [this.left, this.right]);\n}\n\nint diameterOfBinaryTree(TreeNode? root) {\n  // Compute height in a single postorder traversal.\n  return 0;\n}\n\nvoid main() {\n  final root = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3));\n  print(diameterOfBinaryTree(root));\n}",
jsDraft:"// TreeNode with val, left and right is provided by the runner.\nfunction diameterOfBinaryTree(root) {\n  // Compute height in a single postorder traversal.\n  return 0;\n}",
testCases:[[[],0],[[1],0],[[1,2],1],[[1,null,2,null,3],2],[[1,2,3,4,5],3],[[1,2,3,4,5,6,7],4],[[0,1,null,2,3,4,null,null,5],4],[[7,7,7],2],[[1,2,3,4,null,null,5,6],5],[[1,null,2],1]]
};
function vizChapter8(el,kind){
 const frames=[],f=(html,msg)=>frames.push({html,msg});
 const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 const row=(label,a,active=[])=>'<div class="array-scroll"><small>'+esc(label)+'</small><div class="array">'+(a.length?a.map((v,i)=>'<div class="cell '+(active.includes(i)?'active':'')+'"><span class="idx">'+i+'</span><b>'+esc(v)+'</b></div>').join(''):'<span class="muted">Empty</span>')+'</div></div>';
 const stats=(...pairs)=>'<div class="map-grid">'+pairs.map(([k,v])=>'<span>'+esc(k)+' = '+esc(v)+'</span>').join('')+'</div>';
 function sample(){return {v:8,l:{v:3,l:{v:1},r:{v:6,l:{v:4},r:{v:7}}},r:{v:10,r:{v:14,l:{v:13}}}}}
 function tree(root,active=[],done=[],labels=new Map()){
   if(!root)return '<p class="muted">Empty tree</p>';
   const entries=[],positions=new Map();let x=0,depth=0;
   function layout(n,d){if(!n)return;layout(n.l,d+1);positions.set(n,{x:32+x++*51,y:29+d*55});entries.push(n);depth=Math.max(depth,d);layout(n.r,d+1);}
   layout(root,0);
   let html='<div class="tree-scroll"><div class="tree-diagram" style="width:'+Math.max(160,x*51+15)+'px;height:'+(depth*55+70)+'px">';
   for(const n of entries){let p=positions.get(n);for(const child of [n.l,n.r])if(child){const q=positions.get(child),dx=q.x-p.x,dy=q.y-p.y,len=Math.hypot(dx,dy),angle=Math.atan2(dy,dx)*180/Math.PI;html+='<span class="tree-edge" style="left:'+p.x+'px;top:'+p.y+'px;width:'+len+'px;transform:rotate('+angle+'deg)"></span>';}}
   for(const n of entries){const p=positions.get(n);html+='<div class="tree-node '+(active.includes(n.v)?'tree-active':done.includes(n.v)?'tree-done':'')+'" style="left:'+p.x+'px;top:'+p.y+'px"><b>'+esc(n.v)+'</b>'+(labels.has(n.v)?'<small>'+esc(labels.get(n.v))+'</small>':'')+'</div>';}
   return html+'</div></div>';
 }
 let title='';
 if(kind==='dfs8'){
  title='Depth-first traversal · three orders';const root=sample();
  for(const order of ['pre','in','post']){const out=[];function emit(n){out.push(n.v);f(tree(root,[n.v],out)+row(order+'order output',out),'Emit '+n.v+' in '+order+'order.');}
   function walk(n){if(!n)return;if(order==='pre')emit(n);walk(n.l);if(order==='in')emit(n);walk(n.r);if(order==='post')emit(n);}
   walk(root);f(tree(root,[],out)+row(order+'order result',out),'Completed '+order+'order.');}
 }else if(kind==='bfs8'){
  title='Breadth-first · frozen level size';const root=sample(),q=[root],done=[];let head=0,level=0;
  while(head<q.length){const size=q.length-head,values=[];for(let i=0;i<size;i++){const n=q[head++];values.push(n.v);done.push(n.v);if(n.l)q.push(n.l);if(n.r)q.push(n.r);}
   f(tree(root,values,done)+row('Current level '+level++,values)+row('Queue for next level',q.slice(head).map(n=>n.v)),'Frozen size = '+size+'. Only this layer is emitted.');}
 }else if(kind==='height8'||kind==='diameter8'||kind==='maxpath8'){
  const isMax=kind==='maxpath8',isDiameter=kind==='diameter8';
  title=isMax?'Maximum path sum · downward gain':isDiameter?'Diameter · combine two child heights':'Height · postorder returns';
  const root=isMax?{v:-10,l:{v:9},r:{v:20,l:{v:15},r:{v:7}}}:isDiameter?{v:1,l:{v:2,l:{v:4},r:{v:5}},r:{v:3}}:sample();
  const vals=new Map(),done=[];let best=isMax?root.v:0;
  function height(n){if(!n)return 0;let l=height(n.l),r=height(n.r),ret;if(isMax){l=Math.max(0,l);r=Math.max(0,r);best=Math.max(best,n.v+l+r);ret=n.v+Math.max(l,r);}else{best=Math.max(best,l+r);ret=1+Math.max(l,r);}vals.set(n.v,ret);done.push(n.v);f(tree(root,[n.v],done,vals)+stats(['left',l],['right',r],['returns',ret],...(isMax||isDiameter?[['best',best]]:[])),isMax?'Through = '+n.v+' + '+l+' + '+r+'; return one branch.':isDiameter?'Through edges = '+l+' + '+r+'; return height '+ret+'.':'Height = 1 + max('+l+', '+r+').');return ret;}
  const result=height(root);f(tree(root,[],done,vals)+stats(['Result',isMax||isDiameter?best:result]),'All child results combined.');
 }else if(kind==='bst8'){
  title='BST search · target 7';const root=sample();let cur=root,done=[];
  while(cur){done.push(cur.v);const msg=cur.v===7?'Found target.':7<cur.v?'Target smaller: search left.':'Target larger: search right.';f(tree(root,[cur.v],done),msg);if(cur.v===7)break;cur=7<cur.v?cur.l:cur.r;}
 }else if(kind==='lca8'){
  title='LCA · find nodes 4 and 7';const root=sample(),done=[],labels=new Map();
  function dfs(n){if(!n)return null;if(n.v===4||n.v===7){f(tree(root,[n.v],done,labels),'Found target '+n.v+'. Return it.');return n.v;}const l=dfs(n.l),r=dfs(n.r),result=l!==null&&r!==null?n.v:l??r;labels.set(n.v,result??'null');done.push(n.v);f(tree(root,[n.v],done,labels)+stats(['left',l??'null'],['right',r??'null'],['return',result??'null']),'Return '+(result??'null')+' from node '+n.v+'.');return result;}
  const r=dfs(root);f(tree(root,[r],done,labels),'Lowest common ancestor = '+r+'.');
 }else if(kind==='delete8'){
  title='BST delete · two children';const root=sample();
  f(tree(root,[8]),'Target root 8 has two children.');
  f(tree(root,[8,10]),'Successor is minimum of right subtree: 10.');
  root.v=10;root.r=root.r.r;f(tree(root,[10]),'Copy successor payload and splice out the old successor, keeping its right child 14.');
  f(tree(root,[],[1,3,4,6,7,10,13,14])+row('Inorder',[1,3,4,6,7,10,13,14]),'BST order restored. Root reference remains, payload changes.');
 }else if(kind==='codec8'){
  title='Preorder codec · null markers';const root={v:2,l:{v:1},r:{v:3}},tokens=[];
  function walk(n){if(!n){tokens.push('#');f(tree(root)+row('Tokens',tokens),'Emit # for missing child.');return;}tokens.push(n.v);f(tree(root,[n.v])+row('Tokens',tokens),'Emit '+n.v+', then left and right.');walk(n.l);walk(n.r);}
  walk(root);f(tree(root)+row('Complete token stream',tokens),'Decoder reads one subtree at a time: value or #, then left, right.');
 }else if(kind==='kth8'){
  title='Kth smallest · k = 4';const root=sample(),stack=[],out=[];let cur=root,k=4;
  while(cur||stack.length){while(cur){stack.push(cur);f(tree(root,[cur.v],out)+row('Stack',stack.map(n=>n.v)),'Push '+cur.v+' and descend left.');cur=cur.l;}
   const node=stack.pop();out.push(node.v);k--;f(tree(root,[node.v],out)+row('Visited',out)+stats(['remaining k',k]),k===0?'Fourth value is '+node.v+'.':'Pop smallest pending value. Then descend right.');if(k===0)break;cur=node.r;}
 }else if(kind==='build8'){
  title='Reconstruct · preorder + inorder';const pre=[3,9,20,15,7],ino=[9,3,15,20,7],root={v:3};let p=0;
  function build(l,r){if(l>=r)return null;const v=pre[p++],m=ino.indexOf(v),n={v};f(row('Preorder',pre,[p-1])+row('Inorder active slice',ino,Array.from({length:r-l},(_,i)=>l+i))+stats(['root',v],['split',m]),'Consume root '+v+'. Build left ['+l+','+m+'), then right ['+(m+1)+','+r+').');n.l=build(l,m);n.r=build(m+1,r);return n;}
  const built=build(0,ino.length);f(tree(built),'All preorder roots consumed; reconstruction complete.');
 }
 let i=0;function draw(){const data=frames[i];if(!data)return;el.innerHTML='<div class="widget"><div class="section-head" style="margin:0"><h3>'+title+'</h3><small>Step '+(i+1)+' / '+frames.length+'</small></div>'+data.html+'<div class="widget-result">'+data.msg+'</div><div class="buttons"><button class="btn secondary" data-s="-1" '+(!i?'disabled':'')+'>Previous</button><button class="btn" data-s="1" '+(i===frames.length-1?'disabled':'')+'>Next step</button><button class="btn secondary" data-reset>Reset</button></div></div>';el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{i=Math.max(0,Math.min(frames.length-1,i+Number(b.dataset.s)));draw()});el.querySelector('[data-reset]').onclick=()=>{i=0;draw()};}
 draw();
}
