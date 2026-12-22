window.LEARNING=window.LEARNING||{};
window.LEARNING[10]={
problems:[
['14','Longest Common Prefix','Easy','longest-common-prefix','Continue along the sole child while the current node is not terminal.'],
['208','Implement Trie (Prefix Tree)','Medium','implement-trie-prefix-tree','Separate path existence from the terminal marker for exact words.'],
['211','Design Add and Search Words Data Structure','Medium','design-add-and-search-words-data-structure','Follow one edge for a literal and branch over existing children for a dot.'],
['212','Word Search II','Hard','word-search-ii','Carry the trie node through the board DFS and prune missing edges immediately.'],
['1707','Maximum XOR With an Element From Array','Hard','maximum-xor-with-an-element-from-array','Process queries by their upper limit while inserting newly eligible values into a bit trie.']
],
qs:[
['What does terminal mean?',['Node has no children','Path spells an inserted exact word','Every prefix is inserted','Node is root'],1,'Terminal may have children if longer words share the prefix.'],
['If only apple is inserted, search(app) vs startsWith(app)?',['true,true','false,false','false,true','true,false'],2,'The app path exists but is nonterminal.'],
['Expected map-based trie lookup time for length L?',['O(log L)','O(number of words)','O(L)','O(L²)'],2,'One transition per character.'],
['What is root pass count in counted trie?',['Distinct first letters','Total inserted occurrences','Longest word','Number of nodes'],1,'Every word occurrence visits root, including empty word.'],
['When can a counted child be safely pruned?',['Terminal false','Pass count zero','It has siblings','End count one'],1,'Zero pass means no stored occurrence needs that subtree.'],
['What does dot wildcard match in this chapter?',['Zero or more characters','Any single character','Any prefix','A literal period only'],1,'Branch across children for exactly one pattern position.'],
['Why is board visited state undone?',['To permit reuse on same path','Different paths may legitimately use the same cell','To restore trie order','To clear all terminal markers'],1,'Visited constrains only active simple path.'],
['For maximum XOR, which bit should be chosen first?',['Least significant','Random bit','Most significant, opposite if possible','Always zero'],2,'Higher bit outweighs all lower bits combined.'],
['Why sort offline XOR queries by limit?',['To alter answers','Eligible values only grow, so one sweep suffices','To sort the trie lexicographically','To avoid any insertions'],1,'Monotone limits let us retain previous eligible values.'],
['Why stop at first terminal in Replace Words?',['Terminal is always leaf','Shortest matching root appears first','Longer root is invalid','Trie stores sorted siblings'],1,'Walk follows increasing prefix length.']
],
mastery:['Define prefix, terminal, child transition and memory layout','Implement map and fixed-array tries with exact/prefix distinction','Maintain pass/end counts and safe duplicate erasure','Enumerate lexicographic suggestions and discuss ranked cache tradeoffs','Implement wildcard search and analyze branching','Solve common prefix, buildable word and prefix scores','Combine trie pruning with board DFS and restore state','Combine trie traversal with word-break DP','Implement fixed-width bit trie and prove greedy XOR','Process offline constrained XOR with original query indices','Explain compressed tries and multi-pattern automata basics','Solve shortest root progression and all practice tasks'],
cards:[
['Trie node invariant?','Root-to-node path uniquely spells a prefix; terminal indicates a stored exact word.'],
['Search versus startsWith?','Exact needs terminal; prefix needs path.'],
['Trie space in S characters?','At most S+1 nodes; array storage has alphabet-size multiplier.'],
['Counted pass/end?','Pass counts occurrences through node; end counts exact occurrences.'],
['Safe erase?','Verify complete word exists, decrement path counts, prune zero-pass children.'],
['Wildcard dot?','Try each existing child and advance pattern exactly one position.'],
['Autocomplete?','Find prefix, enumerate terminal descendants with chosen ordering and limit.'],
['Board DFS?','Carry trie state, prune missing edge, mark/unmark active cell.'],
['Binary XOR invariant?','Choose opposite bit from highest bit down if available.'],
['Shortest root vs longest prefix?','Shortest stops at first terminal; longest remembers last terminal.']
],
lead:'Master shared prefix structure, exact vs prefix contracts, counted deletion, branching search, board pruning, bit tries and shortest-root optimization.',
challenge:'Replace Words',
challengeDesc:'Replace each sentence word with the shortest nonempty dictionary root that prefixes it, or keep it unchanged. Input contains lowercase words separated by single spaces; empty sentence is allowed. JavaScript runner supplies Trie and TrieNode if not already defined.',
dartDraft:"// Paste Trie and TrieNode from section 4.1 to use a trie.\nString replaceWords(List<String> roots, String sentence) {\n  // Replace each word with its shortest matching root.\n  return sentence;\n}\n\nvoid main() {\n  print(replaceWords(['cat','bat','rat'], 'the cattle was rattled by the battery'));\n}",
jsDraft:"// Trie and TrieNode are provided by the runner.\nfunction replaceWords(roots, sentence) {\n  // Replace each word with its shortest matching root.\n  return sentence;\n}",
testCases:[
[['cat','bat','rat'],'the cattle was rattled by the battery','the cat was rat by the bat'],
[['a','ab','abc'],'abc abcd z','a a z'],
[['apple'],'app apple apples','app apple apple'],
[[],'keep words','keep words'],
[['x','x'],'x xx axe','x x axe'],
[['abc'],'',''],
[['','ab'],'abc ax ab','ab ax ab'],
[['aaa','aa'],'aaaa aaa a','aa aa a'],
[['go','gone'],'going gone ago','go go ago'],
[['b','ca','cat'],'cat cab bat','ca ca b']
]
};
function vizChapter10(el,kind){
 const frames=[],f=(html,msg)=>frames.push({html,msg});
 const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 const row=(label,a,active=[])=>'<div class="array-scroll"><small>'+esc(label)+'</small><div class="array">'+(a.length?a.map((v,i)=>'<div class="cell '+(active.includes(i)?'active':'')+'"><span class="idx">'+i+'</span><b>'+esc(v)+'</b></div>').join(''):'<span class="muted">empty</span>')+'</div></div>';
 const stats=(...pairs)=>'<div class="map-grid">'+pairs.map(([k,v])=>'<span>'+esc(k)+' = '+esc(v)+'</span>').join('')+'</div>';
 const node=(c='',p='')=>({c,p,children:new Map(),end:0,pass:0});
 function insert(root,w){let n=root;n.pass++;for(const c of w){if(!n.children.has(c))n.children.set(c,node(c,n.p+c));n=n.children.get(c);n.pass++;}n.end++;}
 function sample(words=['app','apple','bat','be']){const root=node();for(const w of words)insert(root,w);return root;}
 function tree(root,active=[],counts=false){
   const entries=[],positions=new Map();let leaf=0,depth=0;
   function layout(n,d){const children=[...n.children.values()].sort((a,b)=>a.c.localeCompare(b.c));let x;if(children.length){const xs=children.map(c=>layout(c,d+1));x=(xs[0]+xs.at(-1))/2;}else{x=45+leaf++*70;}
     positions.set(n,{x,y:30+d*68});entries.push(n);depth=Math.max(depth,d);return x;}
   layout(root,0);
   let html='<div class="tree-scroll"><div class="tree-diagram" style="width:'+Math.max(160,leaf*70+20)+'px;height:'+(depth*68+84)+'px">';
   for(const n of entries){let p=positions.get(n);for(const child of n.children.values()){const q=positions.get(child),dx=q.x-p.x,dy=q.y-p.y;html+='<span class="tree-edge" style="left:'+p.x+'px;top:'+p.y+'px;width:'+Math.hypot(dx,dy)+'px;transform:rotate('+Math.atan2(dy,dx)*180/Math.PI+'deg)"></span>';}}
   for(const n of entries){const p=positions.get(n);html+='<div class="tree-node '+(active.includes(n.p)?'tree-active':n.end?'tree-done':'')+'" style="left:'+p.x+'px;top:'+p.y+'px"><b>'+esc(n.c||'ε')+(n.end?'*':'')+'</b>'+(counts?'<small>'+n.pass+'/'+n.end+'</small>':'')+'</div>';}
   return html+'</div></div><small class="muted">ε = root · * = terminal'+(counts?' · label = pass/end':'')+'</small>';
 }
 function trace(root,w,mode){
   let n=root;f(tree(root,[''])+row('Query',Array.from(w)),'Start at root.');
   for(let i=0;i<w.length;i++){
     const c=w[i],next=n.children.get(c);
     if(!next){f(tree(root,[n.p])+row('Query',Array.from(w),[i]),'Edge '+c+' is missing; no longer match.');return;}
     n=next;f(tree(root,[n.p])+row('Query',Array.from(w),[i]),'Follow '+c+(n.end?' to a terminal.':' to a nonterminal.'));
   }
   f(tree(root,[n.p])+stats(['path exists','true'],['terminal',!!n.end]),mode+' result: '+(mode==='Prefix'||n.end?'true':'false')+'.');
 }
 let title='';
 if(kind==='insert10'){
  title='Insert words · shared edges';const root=node();f(tree(root),'Root starts empty.');
  for(const w of ['app','apple','bat','be']){let n=root;n.pass++;for(const c of w){const known=n.children.has(c);if(!known)n.children.set(c,node(c,n.p+c));n=n.children.get(c);n.pass++;f(tree(root,[n.p]),(known?'Reuse':'Create')+' edge '+c+' for '+w+'.');}n.end++;f(tree(root,[n.p]),'Mark '+w+' as terminal.');}
 }else if(kind==='search10'){
  title='Exact membership versus prefix';const root=sample();for(const [w,m] of [['app','Exact'],['appl','Exact'],['appl','Prefix'],['apt','Prefix']])trace(root,w,m);
 }else if(kind==='delete10'){
  title='Erase occurrences · pass/end counts';const root=sample(['app','app','apple','bat']);f(tree(root,[],true),'app occurs twice; apple once.');
  for(const w of ['app','app','apple']){const path=[root];for(const c of w)path.push(path.at(-1).children.get(c));path.at(-1).end--;for(const n of path)n.pass--;for(let i=w.length-1;i>=0;i--)if(path[i+1].pass===0)path[i].children.delete(w[i]);else break;f(tree(root,[w],true),'Erase '+w+' once. Keep shared prefixes while pass > 0.');}
 }else if(kind==='auto10'){
  title='Autocomplete · prefix ap, limit 3';const root=sample(['app','apple','apply','ape','apex','bat']);let n=root.children.get('a').children.get('p'),out=[];f(tree(root,['ap']),'Find prefix node ap.');
  function dfs(n){if(out.length>=3)return;f(tree(root,[n.p])+row('Suggestions',out),'Visit '+n.p+'.');if(n.end){out.push(n.p);f(tree(root,[n.p])+row('Suggestions',out),'Emit terminal '+n.p+'.');}for(const c of [...n.children.keys()].sort()){if(out.length>=3)break;dfs(n.children.get(c));}}
  dfs(n);f(row('First three',out),'Stop after 3 lexicographic results.');
 }else if(kind==='wild10'){
  title='Wildcard · a..';const root=sample(['ape','app','apple','bat']),p='a..';
  function dfs(n,i){f(tree(root,[n.p])+row('Pattern',Array.from(p),i<p.length?[i]:[]),'At '+(n.p||'root')+', pattern index '+i+'.');if(i===p.length){f(tree(root,[n.p]),n.end?'Terminal: match found.':'Not terminal.');return !!n.end;}
    const c=p[i];if(c==='.'){for(const child of n.children.values())if(dfs(child,i+1))return true;return false;}const next=n.children.get(c);return !!next&&dfs(next,i+1);}
  const ok=dfs(root,0);f(stats(['match',ok]),'One dot consumes exactly one character.');
 }else if(kind==='board10'){
  title='Board search · prune and backtrack';const root=sample(['cat','can','dog']),board=[['c','a','t'],['r','n','e'],['d','o','g']],path=[],used=new Set(),out=[];
  const show=(n)=>board.map((r,i)=>row('Row '+i,r,r.map((_,j)=>used.has(i*3+j)?j:-1).filter(j=>j>=0))).join('')+tree(root,n?[n.p]:[])+row('Found',out);
  f(show(root),'Start at any cell.');
  function dfs(r,c,n){if(r<0||r>=3||c<0||c>=3||used.has(r*3+c))return;const ch=board[r][c],child=n.children.get(ch);if(!child){if(path.length)f(show(n),'Prune '+n.p+ch+': no edge.');return;}
    used.add(r*3+c);path.push(ch);f(show(child),'Visit '+child.p+'; mark cell.');if(child.end){out.push(child.p);child.end=0;f(show(child),'Found '+child.p+'.');}
    dfs(r-1,c,child);dfs(r+1,c,child);dfs(r,c-1,child);dfs(r,c+1,child);path.pop();used.delete(r*3+c);f(show(n),'Backtrack; unmark cell.');}
  for(let r=0;r<3;r++)for(let c=0;c<3;c++)dfs(r,c,root);f(show(root),'Found all matching words without reusing a cell on one path.');
 }else if(kind==='xor10'){
  title='Binary trie · maximize XOR with 5';const bits=x=>x.toString(2).padStart(5,'0'),values=[2,8,25],root=sample(values.map(bits)),query=bits(5);let n=root,score=0;f(tree(root,[''])+row('Query bits',Array.from(query)),'Start at most significant bit.');
  for(let i=0;i<query.length;i++){const bit=query[i],opp=bit==='0'?'1':'0',chosen=n.children.has(opp)?opp:bit;if(chosen!==bit)score|=1<<(4-i);n=n.children.get(chosen);f(tree(root,[n.p])+row('Query bits',Array.from(query),[i])+stats(['chosen bits',n.p],['XOR so far',bits(score)]),'Choose '+chosen+(chosen!==bit?' (opposite bit).':' (only available bit).'));}
  f(tree(root,[n.p])+stats(['partner',parseInt(n.p,2)],['max XOR',score]),'Greedy result: 5 XOR 25 = 28.');
 }else if(kind==='replace10'){
  title='Replace words · first terminal wins';const root=sample(['cat','bat','rat']),words=['the','cattle','was','rattled','by','the','battery'],out=[];
  f(tree(root)+row('Sentence',words),'Build dictionary trie.');
  for(let j=0;j<words.length;j++){const w=words[j];let n=root,best=w;for(let i=0;i<w.length;i++){const child=n.children.get(w[i]);if(!child){f(tree(root,[n.p])+row('Sentence',words,[j])+row('Output',out),'Missing edge; keep '+w+'.');break;}n=child;f(tree(root,[n.p])+row('Sentence',words,[j]),'Read '+n.p+(n.end?' (terminal).':'.'));if(n.end){best=n.p;break;}}out.push(best);f(row('Output',out),'Append '+best+'.');}
  f(row('Result',out),'Shortest-root replacement complete.');
 }
 let i=0;function draw(){const data=frames[i];if(!data)return;el.innerHTML='<div class="widget"><div class="section-head" style="margin:0"><h3>'+title+'</h3><small>Step '+(i+1)+' / '+frames.length+'</small></div>'+data.html+'<div class="widget-result">'+esc(data.msg)+'</div><div class="buttons"><button class="btn secondary" data-s="-1" '+(!i?'disabled':'')+'>Previous</button><button class="btn" data-s="1" '+(i===frames.length-1?'disabled':'')+'>Next step</button><button class="btn secondary" data-reset>Reset</button></div></div>';el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{i=Math.max(0,Math.min(frames.length-1,i+Number(b.dataset.s)));draw()});el.querySelector('[data-reset]').onclick=()=>{i=0;draw()};}
 draw();
}
