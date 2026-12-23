'use strict';
const CodeTools = (() => {
  const labels = {dart:'Dart',js:'JavaScript',py:'Python',java:'Java'};
  const names = Object.keys(labels);
  const keywords = new Set('abstract as assert async await break case catch class const continue def del do else elif enum except export extends false False final finally for from function if implements import in instanceof int interface is lambda let long native new None null pass private protected public raise return static super switch synchronized this throw throws true True try typedef var void while with yield boolean char double float String List Map Set Integer Long final dynamic required late factory get set of not and or'.split(' '));
  const builtin = new Set('Math Array Object Number String Boolean Map Set List HashMap HashSet ArrayList Arrays Collections Comparator Deque ArrayDeque Integer Long System print len range enumerate sorted max min sum set dict list tuple int str Counter deque console'.split(' '));
  const escape = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function highlight(code,lang) {
    const pattern = lang==='py'
      ? /#[^\n]*|"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|\b(?:0[xX][\da-fA-F]+|\d+(?:\.\d+)?)\b|[A-Za-z_$][\w$]*|[^\w\s]/g
      : /\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$)|`(?:\\.|[^`\\])*`?|"(?:(?:\\.)|[^"\\\n])*"?|'(?:(?:\\.)|[^'\\\n])*'?|\b(?:0[xX][\da-fA-F]+|\d+(?:\.\d+)?)[lL]?\b|[A-Za-z_$][\w$]*|[^\w\s]/g;
    let cursor=0, out='';
    for (const m of code.matchAll(pattern)) {
      const s=m[0]; out+=escape(code.slice(cursor,m.index)); cursor=m.index+s.length;
      let cls='';
      if (s.startsWith('//')||s.startsWith('/*')||(lang==='py'&&s.startsWith('#'))) cls='comment';
      else if (/^['"`]/.test(s)) cls='string';
      else if (/^\d/.test(s)) cls='number';
      else if (keywords.has(s)) cls='keyword';
      else if (builtin.has(s)) cls='type';
      else if (/^[\w$]+$/.test(s) && /^\s*\(/.test(code.slice(cursor))) cls='function';
      else if (/^[^\w\s]$/.test(s)) cls='operator';
      out+=cls?'<span class="syn-'+cls+'">'+escape(s)+'</span>':escape(s);
    }
    return out+escape(code.slice(cursor));
  }
  function numbered(code,lang) {
    return code.split('\n').map((line,i)=>'<span class="code-line"><span class="line-no" aria-hidden="true">'+(i+1)+'</span>'+highlight(line,lang)+'</span>').join('\n');
  }
  function getPref(){try{return names.includes(localStorage.getItem('dsa-code-language'))?localStorage.getItem('dsa-code-language'):'dart'}catch{return 'dart'}}
  function setPref(lang){try{localStorage.setItem('dsa-code-language',lang)}catch{}}
  function handbook(chapter) {
    const wraps=[...document.querySelectorAll('.article .code-wrap')];
    if(!wraps.length)return;
    const entries=wraps.map((wrap,i)=>{
      const original=wrap.querySelector('code').textContent;
      const variants={dart:original,...(window.MULTI_CODE[chapter+'.'+(i+1)]||{})};
      const pre=wrap.querySelector('pre'), code=pre.querySelector('code');
      const toolbar=document.createElement('div');toolbar.className='multi-toolbar';
      const tabs=document.createElement('div');tabs.className='language-tabs';tabs.setAttribute('aria-label','Code language');
      const buttons={};
      for(const lang of Object.keys(variants)){
        const b=document.createElement('button');b.type='button';b.textContent=labels[lang];b.className='language-tab';
        b.onclick=()=>render(lang);tabs.append(b);buttons[lang]=b;
      }
      const copyButton=document.createElement('button');copyButton.className='multi-copy';copyButton.type='button';copyButton.textContent='Copy';
      let active='dart';
      function render(lang){
        active=variants[lang]!==undefined?lang:'dart';
        for(const [key,b] of Object.entries(buttons)){b.classList.toggle('selected',key===active);b.setAttribute('aria-pressed',String(key===active))}
        code.innerHTML=numbered(variants[active],active);
        pre.setAttribute('aria-label',labels[active]+' code example');
      }
      copyButton.onclick=()=>copy(variants[active]);
      wrap.querySelector('.code-type')?.remove();wrap.querySelector('.copy')?.remove();
      toolbar.append(tabs,copyButton);wrap.prepend(toolbar);wrap.classList.add('multi-code');
      if(Object.keys(variants).length===1){const note=document.createElement('span');note.className='dart-only';note.textContent='Dart example';tabs.replaceChildren(note)}
      render(getPref());
      return {render,variants};
    });
    const control=document.createElement('div');control.className='language-control panel';
    control.innerHTML='<div><strong>Code language</strong><small>Switch equivalent templates across this chapter. Dart-only examples stay in Dart.</small></div><label><span class="sr-only">Preferred code language</span><select>'+names.map(k=>'<option value="'+k+'">'+labels[k]+'</option>').join('')+'</select></label>';
    const sel=control.querySelector('select');sel.value=getPref();sel.onchange=()=>{setPref(sel.value);entries.forEach(e=>e.render(sel.value))};
    document.querySelector('.article').prepend(control);
    const note=document.createElement('p');note.className='language-note muted';note.textContent='Java method snippets belong inside a class (add java.util.* where indicated). Python indexes Unicode code points; Dart, Java and JavaScript index UTF-16 units. For numeric algorithms observe Java long and JavaScript safe-integer limits.';
    control.after(note);
  }
  const drafts={
    1:{py:'def two_sum(numbers, target):\n    # Write your solution.\n    return []\n\nif __name__ == "__main__":\n    print(two_sum([2, 7, 11, 15], 9))',java:'import java.util.*;\n\npublic class Main {\n    static int[] twoSum(int[] numbers, int target) {\n        // Write your solution.\n        return new int[0];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));\n    }\n}'},
    2:{py:'def count_subarrays(a, k):\n    # Write your solution.\n    return 0\n\nif __name__ == "__main__":\n    print(count_subarrays([1, 2, 1, 2], 3))',java:'import java.util.*;\n\npublic class Main {\n    static long countSubarrays(int[] a, int k) {\n        // Write your solution.\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countSubarrays(new int[]{1, 2, 1, 2}, 3));\n    }\n}'},
    3:{py:'def longest_unique(s):\n    # Write your solution. Use ASCII for these tests.\n    return 0\n\nif __name__ == "__main__":\n    print(longest_unique("abcabcbb"))',java:'import java.util.*;\n\npublic class Main {\n    static int longestUnique(String s) {\n        // Write your solution.\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(longestUnique("abcabcbb"));\n    }\n}'},
    4:{"py": "def min_speed(piles, h):\n    # Find the first feasible speed.\n    return 0\n\nif __name__ == \"__main__\":\n    print(min_speed([3, 6, 7, 11], 8))", "java": "public class Main {\n    static int minSpeed(int[] piles, long h) {\n        // Find the first feasible speed.\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minSpeed(new int[]{3, 6, 7, 11}, 8));\n    }\n}"},
    5:{"py": "class ListNode:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n\ndef reverse_list(head):\n    # Reverse the existing nodes.\n    return head\n\nif __name__ == \"__main__\":\n    a = ListNode(1, ListNode(2, ListNode(3)))\n    print(reverse_list(a).val)", "java": "public class Main {\n    static class ListNode {\n        int val;\n        ListNode next;\n        ListNode(int val, ListNode next) {\n            this.val = val;\n            this.next = next;\n        }\n    }\n\n    static ListNode reverseList(ListNode head) {\n        // Reverse the existing nodes.\n        return head;\n    }\n\n    public static void main(String[] args) {\n        ListNode a = new ListNode(1, new ListNode(2, new ListNode(3, null)));\n        System.out.println(reverseList(a).val);\n    }\n}"},
    6:{"py": "def largest_rectangle_area(heights):\n    # Use an increasing stack of indices.\n    return 0\n\nif __name__ == \"__main__\":\n    print(largest_rectangle_area([2, 1, 5, 6, 2, 3]))", "java": "public class Main {\n    static long largestRectangleArea(int[] heights) {\n        // Use an increasing stack of indices.\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(largestRectangleArea(new int[]{2, 1, 5, 6, 2, 3}));\n    }\n}"},
    7:{"py": "def count_n_queens(n):\n    # Track columns and diagonal constraints.\n    return 0\n\nif __name__ == \"__main__\":\n    print(count_n_queens(4))", "java": "public class Main {\n    static int countNQueens(int n) {\n        // Track columns and diagonal constraints.\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countNQueens(4));\n    }\n}"},
    8:{"py": "class TreeNode:\n    def __init__(self, val, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef diameter_of_binary_tree(root):\n    # Compute height in a single postorder traversal.\n    return 0\n\nif __name__ == \"__main__\":\n    root = TreeNode(1, TreeNode(2), TreeNode(3))\n    print(diameter_of_binary_tree(root))", "java": "public class Main {\n    static class TreeNode {\n        int val;\n        TreeNode left, right;\n        TreeNode(int val) { this.val = val; }\n    }\n    static int diameterOfBinaryTree(TreeNode root) {\n        // Compute height in a single postorder traversal.\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        TreeNode root = new TreeNode(1);\n        root.left = new TreeNode(2);\n        root.right = new TreeNode(3);\n        System.out.println(diameterOfBinaryTree(root));\n    }\n}"},
    9:{"py": "import heapq\n\ndef kth_largest(a,k):\n    # Keep k largest values.\n    return 0\n\nif __name__ == \"__main__\":\n    print(kth_largest([3,2,1,5,6,4],2))", "java": "import java.util.*;\n\npublic class Main {\n    static int kthLargest(int[] a,int k) {\n        // Keep k largest values.\n        return 0;\n    }\n    public static void main(String[] args) {\n        System.out.println(kthLargest(new int[]{3,2,1,5,6,4},2));\n    }\n}"},
    10:{"py": "# Paste Trie and TrieNode from section 4.1 if using a trie.\ndef replace_words(roots,sentence):\n    # Replace each word with its shortest matching root.\n    return sentence\n\nif __name__ == \"__main__\":\n    print(replace_words([\"cat\",\"bat\",\"rat\"],\"the cattle was rattled by the battery\"))", "java": "import java.util.*;\n\npublic class Main {\n    // Paste Trie and TrieNode from section 4.1 here if needed.\n    static String replaceWords(String[] roots,String sentence) {\n        // Replace each word with its shortest matching root.\n        return sentence;\n    }\n    public static void main(String[] args) {\n        System.out.println(replaceWords(new String[]{\"cat\",\"bat\",\"rat\"},\"the cattle was rattled by the battery\"));\n    }\n}"},
    11:{"py": "from collections import deque\n\ndef can_finish(n, prerequisites):\n    # Track unfinished prerequisite counts.\n    return False\n\nif __name__ == \"__main__\":\n    print(can_finish(2, [[1,0]]))", "java": "import java.util.*;\n\npublic class Main {\n    static boolean canFinish(int n,int[][] prerequisites) {\n        // Track unfinished prerequisite counts.\n        return false;\n    }\n    public static void main(String[] args) {\n        System.out.println(canFinish(2,new int[][]{{1,0}}));\n    }\n}"},
    12:{"py": "# Reuse weighted_graph and dijkstra from section 4.\ndef network_delay(n,edges,source):\n    # Compute maximum shortest distance or -1.\n    return -1\n\nif __name__ == \"__main__\":\n    print(network_delay(3, [[0,1,2],[1,2,4]], 0))", "java": "import java.util.*;\n\npublic class Main {\n    // Reuse graph and Dijkstra helpers from section 4.\n    static long networkDelay(int n,int[][] edges,int source) {\n        // Compute maximum shortest distance or -1.\n        return -1;\n    }\n    public static void main(String[] args) {\n        System.out.println(networkDelay(3,new int[][]{{0,1,2},{1,2,4}},0));\n    }\n}"},
    13:{"py": "def erase_overlap_intervals(intervals):\n    # Maximize compatible intervals kept.\n    return 0\n\nif __name__ == \"__main__\":\n    print(erase_overlap_intervals([[1,2],[2,3],[1,3]]))", "java": "import java.util.*;\n\npublic class Main {\n    static int eraseOverlapIntervals(int[][] intervals) {\n        // Maximize compatible intervals kept.\n        return 0;\n    }\n    public static void main(String[] args) {\n        System.out.println(eraseOverlapIntervals(new int[][]{{1,2},{2,3},{1,3}}));\n    }\n}"},
    14:{"py": "def rob(nums):\n    # Maximum nonadjacent sum, empty selection allowed.\n    return 0\n\nif __name__ == \"__main__\":\n    print(rob([2,7,9,3,1]))", "java": "public class Main {\n    static long rob(int[] nums) {\n        // Maximum nonadjacent sum, empty selection allowed.\n        return 0;\n    }\n    public static void main(String[] args) {\n        System.out.println(rob(new int[]{2,7,9,3,1}));\n    }\n}"},
    15:{"py": "# Paste Fenwick from section 4.6 if using it.\ndef mutable_sum(nums,ops):\n    return []\n\nif __name__ == \"__main__\":\n    print(mutable_sum([2,1,5], [[1,0,3]]))", "java": "import java.util.*;\npublic class Main {\n    // Paste Fenwick from section 4.6 here.\n    static List<Long> mutableSum(long[] nums,int[][] ops){\n        return new ArrayList<>();\n    }\n    public static void main(String[] args){\n        System.out.println(mutableSum(new long[]{2,1,5}, new int[][]{{1,0,3}}));\n    }\n}"}
  };
  function editor(textarea,langGetter){
    const wrapper=document.createElement('div');wrapper.className='syntax-editor';
    const gutter=document.createElement('div');gutter.className='editor-gutter';gutter.setAttribute('aria-hidden','true');
    const view=document.createElement('div');view.className='editor-viewport';
    const pre=document.createElement('pre');pre.className='editor-highlight';pre.setAttribute('aria-hidden','true');
    textarea.parentNode.insertBefore(wrapper,textarea);wrapper.append(gutter,view);view.append(pre,textarea);
    textarea.wrap='off';textarea.spellcheck=false;
    function sync(){
      pre.scrollTop=textarea.scrollTop;pre.scrollLeft=textarea.scrollLeft;gutter.scrollTop=textarea.scrollTop;
    }
    function paint(){
      pre.innerHTML=highlight(textarea.value,langGetter())+'\n';
      gutter.textContent=Array.from({length:textarea.value.split('\n').length},(_,i)=>i+1).join('\n')+'\n';
      sync();
    }
    textarea.addEventListener('scroll',sync);
    textarea.addEventListener('input',paint);
    textarea.addEventListener('keydown',e=>{
      if(e.key!=='Tab'||e.ctrlKey||e.altKey||e.metaKey)return;
      // Escape then Tab leaves the editor, so keyboard navigation remains available.
      if(textarea.dataset.escapeTab==='true'){delete textarea.dataset.escapeTab;return}
      e.preventDefault();
      const width=['py','java'].includes(langGetter())?4:2;
      textarea.setRangeText(' '.repeat(width),textarea.selectionStart,textarea.selectionEnd,'end');
      textarea.dispatchEvent(new Event('input',{bubbles:true}));
    });
    textarea.addEventListener('keydown',e=>{if(e.key==='Escape')textarea.dataset.escapeTab='true';else if(e.key!=='Tab')delete textarea.dataset.escapeTab});
    textarea.addEventListener('blur',()=>delete textarea.dataset.escapeTab);
    paint();return paint;
  }
  return {labels,names,highlight,handbook,drafts,getPref,setPref,editor};
})();
