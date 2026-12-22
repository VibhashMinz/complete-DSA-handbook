window.LEARNING=window.LEARNING||{};
window.LEARNING[5]={
problems:[
['160','Intersection of Two Linked Lists','Easy','intersection-of-two-linked-lists','Reason about equalizing the distances traveled by pointers, and compare node identity.'],
['142','Linked List Cycle II','Medium','linked-list-cycle-ii','After the runners meet, relate the meeting distance to the cycle length and the prefix.'],
['143','Reorder List','Medium','reorder-list','Decide where to split the chain, then think about weaving two shorter chains.'],
['25','Reverse Nodes in k-Group','Hard','reverse-nodes-in-k-group','Confirm a whole group exists before changing any links; retain its next boundary.'],
['23','Merge k Sorted Lists','Hard','merge-k-sorted-lists','Avoid scanning all k heads for every output node; consider a balanced merge hierarchy.']
],
qs:[
['What is random access to the ith element of a singly linked list?',['O(1)','O(log n)','O(i)','O(i²)'],2,'There is no direct index lookup; follow i links.'],
['When reversing one node, what must be preserved before writing cur.next?',['The node value','The original next reference','The entire list length','The previous value'],1,'Without the reference the unprocessed suffix can be lost.'],
['What does the dummy node provide?',['An additional data value','A predecessor for head','A way to index by value','A sorted order'],1,'It unifies head changes and interior link changes.'],
['With both runners starting at head, the standard middle loop returns which middle for even n?',['First','Second','Neither','Always head'],1,'Fast moves two steps while slow moves one.'],
['A cycle is detected when slow.val equals fast.val. Correct?',['Yes for all lists','Only if values are sorted','No, compare node identity after advancing','Only for even length'],2,'Different nodes can have equal payloads.'],
['What is the auxiliary space of recursive reversal?',['O(1)','O(log n)','O(n)','O(n²)'],2,'One call frame per node can remain active.'],
['When merging two lists in place, which assumption matters?',['Their lengths are equal','They have disjoint nodes','All values are unique','Both are circular'],1,'Shared nodes can be relinked twice and form cycles.'],
['Why restore the second half after an in-place palindrome check?',['To make values sorted','To preserve the caller’s input structure','To lower complexity to O(log n)','To avoid dummy nodes'],1,'The check should not unexpectedly mutate the list.'],
['What should happen to a final group shorter than k in standard reverse-k-group?',['Reverse it anyway','Discard it','Leave unchanged','Add a dummy as data'],2,'Only complete groups are reversed.'],
['What pairs with a doubly linked list for expected O(1) LRU operations?',['A sorted array','A hash map','A recursive stack','A binary search tree'],1,'Map lookup gets a known node that can be unlinked in constant time.']
],
mastery:['Distinguish node identity from payload and array index','Build and traverse null-terminated lists','Use dummy predecessors to handle head mutation','Find first or second middle deliberately','Explain Floyd collision and cycle entrance proof','Maintain a fixed gap for nth-from-end removal','Merge disjoint chains and detect intersections by reference','Perform full and partial reversal without losing nodes','Restore a palindrome input and weave reordered halves','Reverse complete k-groups while preserving the short suffix','Deep-copy random pointers and explain LRU sentinel invariants'],
cards:[
['Linked-list indexing cost?','O(i) to follow i references, with no random-access guarantee.'],
['Reversal invariant?','prev is the reversed prefix; cur is the untouched suffix; together they contain every original node.'],
['Why save next before redirecting?','It is the only link to the original unprocessed suffix.'],
['Why a dummy node?','It provides a predecessor even when the real head changes.'],
['Even-length middle convention?','Both runners at head with standard loop returns second middle.'],
['Floyd cycle entrance?','After collision, advance one pointer from head and one from collision at equal speed.'],
['How do you detect shared tail intersection?','Switch each pointer to the other head at null, compare reference identity.'],
['When to reverse a k-group?','Only after confirming exactly k reachable nodes; preserve groupNext.'],
['Deep copy with random pointers?','Allocate one clone per original and then map both next and random links.'],
['LRU invariant?','Each mapped node is attached once; head.next is most recent, tail.prev least recent.']
],
lead:'Build confidence with node identity, safe link rewiring, fast/slow runner proofs, and interview-grade linked-list manipulation.',
challenge:'Reverse Linked List',
challengeDesc:'Reverse a finite singly linked chain in place. Return its new head and retain every original node object and value. The tests compare identity, validate null termination, and check duplicate payloads.',
dartDraft:"class ListNode {\n  int val;\n  ListNode? next;\n  ListNode(this.val, [this.next]);\n}\n\nListNode? reverseList(ListNode? head) {\n  // Reverse the existing nodes.\n  return head;\n}\n\nvoid main() {\n  final a = ListNode(1, ListNode(2, ListNode(3)));\n  print(reverseList(a)?.val);\n}",
jsDraft:"// ListNode is provided by the test runner.\n// Node shape: { val, next } with next ending at null.\nfunction reverseList(head) {\n  // Reverse the existing nodes.\n  return head;\n}",
testCases:[[[],[]],[[1],[1]],[[1,2],[2,1]],[[1,2,3,4],[4,3,2,1]],[[7,7,3],[3,7,7]],[[-2,0,9],[9,0,-2]],[[0,0,0],[0,0,0]],[[9,8,7,6,5],[5,6,7,8,9]],[[1,-1,1,-1],[-1,1,-1,1]]]
};
function vizChapter5(el,kind){
 const frames=[],f=(html,msg)=>frames.push({html,msg});
 function chain(label,a,marks={}){
   return '<div class="ll-chain"><small>'+label+'</small><div class="ll-track">'+(a.length?a.map(v=>'<div class="ll-node '+(marks[v]?'ll-active':'')+'"><strong>'+v+'</strong><small>'+ (marks[v]||'next')+'</small></div><span class="ll-arrow">→</span>').join(''):'')+'<span class="ll-null">null</span></div></div>';
 }
 const tags=(a,b,an='slow',bn='fast')=>{const t={};if(a!=null)t[a]=an;if(b!=null)t[b]=(t[b]?t[b]+' / ':'')+bn;return t};
 let title='';
 if(kind==='reverse5'||kind==='optimal5'){
  title='Reverse four nodes · preserve the next link';
  const a=['A','B','C','D'];
  for(let i=0;i<=a.length;i++){
   const left=a.slice(0,i).reverse(),right=a.slice(i),marks={};
   if(left.length)marks[left[0]]='prev';
   if(right.length)marks[right[0]]='cur';
   f(chain('Reversed prefix',left,marks)+chain('Unprocessed suffix',right,marks),
      i===a.length?'cur is null. Return prev = D. All original nodes remain.':'Save next = '+(right[1]??'null')+', set '+right[0]+'.next = '+(left[0]??'null')+', advance prev and cur.');
  }
 }else if(kind==='dummy5'){
  title='A dummy predecessor handles head removal';
  f(chain('Before',['dummy','A:3','B:4','C:5'],{'dummy':'prev','A:3':'remove'}),'The first data node is A. dummy.next points to it.');
  f(chain('After',['dummy','B:4','C:5'],{'dummy':'prev'})+chain('Removed node (not in result)',['A:3','B:4','C:5'],{'A:3':'old reference'}),'Set dummy.next = A.next. A still points to B if a caller holds A; it is no longer reachable from dummy.');
  f(chain('Return dummy.next',['B:4','C:5'],{'B:4':'head'}),'Return B, not the temporary dummy.');
 }else if(kind==='middle5'){
  title='Middle · fast advances twice as far';
  const a=['1','2','3','4','5'];for(let i=0;i<=2;i++)f(chain('List',a,tags(a[i],a[2*i])),i===2?'fast.next is null. Return slow at 3.':'Advance slow one and fast two.');
 }else if(kind==='cycle5'){
  title='Floyd · collision then cycle entrance';
  function cyc(m){return '<div class="ll-chain"><small>A → B → cycle</small><div class="ll-track">'+['A','B','C','D','E'].map((v,i)=>'<div class="ll-node '+(m[v]?'ll-active':'')+'"><strong>'+v+'</strong><small>'+(m[v]||'next')+'</small></div><span class="ll-arrow">'+(i===4?'↶ C':'→')+'</span>').join('')+'</div><small>E.next = C; there is no null terminator.</small></div>'}
  [['A','A'],['B','C'],['C','E'],['D','D']].forEach(([s,t],i)=>f(cyc(tags(s,t)),i===3?'Collision at D. Reset one runner to head.':'Round '+i+': advance slow 1, fast 2.'));
  [['A','D'],['B','E'],['C','C']].forEach(([s,t],i)=>f(cyc(tags(s,t,'entry','meeting')),i===2?'Both reach C: cycle entrance.':'Phase 2: advance both one link.'));
 }else if(kind==='gap5'){
  title='Remove second node from end · two-link gap';
  const a=['dummy','1','2','3','4','5'];
  for(let i=0;i<=3;i++)f(chain('List',a,tags(a[i],a[i+2])),i===3?'fast.next is null. slow = 3; target = slow.next = 4.':'Move both one link; the gap remains two.');
  f(chain('After bypass',['1','2','3','5'],{'3':'prev','5':'successor'}),'Assign 3.next = 5 and return dummy.next.');
 }else if(kind==='merge5'){
  title='Merge sorted disjoint chains';
  let a=[1,3,5],b=[2,4,6],out=[];
  while(a.length&&b.length){f(chain('Selected output prefix (logical view)',out.map(String))+chain('A',a.map(String),{[a[0]]:'candidate'})+chain('B',b.map(String),{[b[0]]:'candidate'}),'Append smaller head '+Math.min(a[0],b[0])+' and move that input forward.');out.push(a[0]<=b[0]?a.shift():b.shift());}
  f(chain('Merged result',out.concat(a,b).map(String)),'One chain is empty. Attach the remainder without copying nodes.');
 }else if(kind==='group5'){
  title='Reverse k-group · k = 2';
  const a=['1','2','3','4','5'];
  f(chain('Before',a,{'1':'start','2':'kth','3':'groupNext'}),'Find 2 reachable nodes before reversing the first group.');
  f(chain('After group 1',['2','1','3','4','5'],{'1':'groupPrev','3':'start','4':'kth','5':'groupNext'}),'Reconnect groupPrev = old group head, then examine the next group.');
  f(chain('After group 2',['2','1','4','3','5'],{'3':'groupPrev','5':'short suffix'}),'Only node 5 remains. No full group; leave it unchanged.');
  f(chain('Result',['2','1','4','3','5'],{'2':'head'}),'Return dummy.next. Every original node remains, ending at null.');
 }
 let i=0;
 function draw(){const data=frames[i];if(!data)return;el.innerHTML='<div class="widget"><div class="section-head" style="margin:0"><h3>'+title+'</h3><small>Step '+(i+1)+' / '+frames.length+'</small></div>'+data.html+'<div class="widget-result">'+data.msg+'</div><div class="buttons"><button class="btn secondary" data-s="-1" '+(!i?'disabled':'')+'>Previous</button><button class="btn" data-s="1" '+(i===frames.length-1?'disabled':'')+'>Next step</button><button class="btn secondary" data-reset>Reset</button></div></div>';el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{i=Math.max(0,Math.min(frames.length-1,i+Number(b.dataset.s)));draw()});el.querySelector('[data-reset]').onclick=()=>{i=0;draw()};}
 draw();
}
