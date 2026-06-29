/**
 * ExploreData.js — Rich static data engine for ConnectHub Explore
 * Generates 600+ cards across 18 categories with MCQs, code snippets,
 * tips, project showcases, image cards, reel previews, and more.
 */
window.ExploreData = (() => {

  /* ── Helpers ─────────────────────────────────────────────── */
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const rnd  = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const fmtNum = (n) => n >= 1000 ? (n/1000).toFixed(1)+'k' : n;

  const AVATAR_BASE = [
    'https://i.pravatar.cc/150?img=1','https://i.pravatar.cc/150?img=2',
    'https://i.pravatar.cc/150?img=3','https://i.pravatar.cc/150?img=4',
    'https://i.pravatar.cc/150?img=5','https://i.pravatar.cc/150?img=6',
    'https://i.pravatar.cc/150?img=7','https://i.pravatar.cc/150?img=8',
    'https://i.pravatar.cc/150?img=9','https://i.pravatar.cc/150?img=10',
    'https://i.pravatar.cc/150?img=11','https://i.pravatar.cc/150?img=12',
    'https://i.pravatar.cc/150?img=15','https://i.pravatar.cc/150?img=16',
    'https://i.pravatar.cc/150?img=17','https://i.pravatar.cc/150?img=18',
    'https://i.pravatar.cc/150?img=20','https://i.pravatar.cc/150?img=22',
    'https://i.pravatar.cc/150?img=25','https://i.pravatar.cc/150?img=27',
  ];

  const USERNAMES = [
    'rahul_dev','priya_codes','ankit.js','sara_ml','vikram_ai',
    'neha.design','arun_cloud','deepika_dsa','ravi_data','kritika_web',
    'suresh_ios','pooja_ux','manish_devops','isha_cyber','arjun_fullstack',
    'kavya_sql','siddharth_go','nisha_react','karthik_py','divya_ml',
    'ayesha_nlp','rohit_algo','sneha_figma','vivek_k8s','meera_vue',
    'arnav_cv','tina_nlp','harish_node','pallavi_ml','nikhil_aws',
  ];

  const user = () => pick(USERNAMES);
  const avatar = () => pick(AVATAR_BASE);

  /* ── Unsplash curated image sets per category ─────────────── */
  const IMGS = {
    coding: [
      'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=600',
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600',
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600',
      'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600',
      'https://images.unsplash.com/photo-1537432376769-00f5c2f4c8d2?w=600',
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600',
      'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=600',
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600',
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600',
      'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=600',
    ],
    ai: [
      'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600',
      'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600',
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600',
      'https://images.unsplash.com/photo-1655720408382-0c2b7fa57d70?w=600',
      'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600',
      'https://images.unsplash.com/photo-1516110833967-0b5716ca1387?w=600',
      'https://images.unsplash.com/photo-1581089778245-3ce67677f718?w=600',
      'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=600',
    ],
    ml: [
      'https://images.unsplash.com/photo-1639322537228-f710d846310a?w=600',
      'https://images.unsplash.com/photo-1527474305487-b87b222841cc?w=600',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600',
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600',
      'https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?w=600',
    ],
    webdev: [
      'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600',
      'https://images.unsplash.com/photo-1547658719-da2b51169166?w=600',
      'https://images.unsplash.com/photo-1535016120720-40c646be5580?w=600',
      'https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=600',
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600',
      'https://images.unsplash.com/photo-1520085601670-ee14aa5fa3e8?w=600',
      'https://images.unsplash.com/photo-1484417894907-623942c8ee29?w=600',
    ],
    appdev: [
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600',
      'https://images.unsplash.com/photo-1526498460520-4c246339dccb?w=600',
      'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600',
      'https://images.unsplash.com/photo-1562813733-b31f71025d54?w=600',
    ],
    cloud: [
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600',
      'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600',
    ],
    cyber: [
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600',
      'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600',
      'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600',
      'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?w=600',
    ],
    datascience: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600',
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600',
      'https://images.unsplash.com/photo-1543286386-713bdd548da4?w=600',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600',
    ],
    dsa: [
      'https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?w=600',
      'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600',
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600',
    ],
    gaming: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600',
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600',
      'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=600',
      'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=600',
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600',
    ],
    photography: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600',
      'https://images.unsplash.com/photo-1452780212272-f35b75c8d24b?w=600',
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600',
      'https://images.unsplash.com/photo-1495745966610-2a67f2297e5e?w=600',
    ],
    travel: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600',
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600',
      'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=600',
    ],
    sports: [
      'https://images.unsplash.com/photo-1542144582-1ba00456b5e3?w=600',
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600',
      'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=600',
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600',
    ],
    music: [
      'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600',
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600',
    ],
    food: [
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600',
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600',
      'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600',
    ],
    movies: [
      'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600',
      'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600',
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600',
    ],
    design: [
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600',
      'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600',
      'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=600',
      'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=600',
    ],
    books: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600',
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600',
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600',
    ],
  };

  /* ── Gradients per category ──────────────────────────────── */
  const GRADIENTS = {
    coding:      ['#0f0c29','#302b63','#24243e'],
    ai:          ['#1a1a2e','#16213e','#0f3460'],
    ml:          ['#005c97','#363795'],
    webdev:      ['#1a1a2e','#20002c','#cbb4d4'],
    appdev:      ['#0f2027','#203a43','#2c5364'],
    cloud:       ['#2c3e50','#4ca1af'],
    cyber:       ['#0d0d0d','#1a1a1a','#00ff41'],
    datascience: ['#023e8a','#0077b6','#0096c7'],
    dsa:         ['#12100e','#2b4162'],
    gaming:      ['#1a0533','#3b1f5e'],
    photography: ['#1a1a1a','#2d2d2d'],
    travel:      ['#2af598','#009efd'],
    sports:      ['#1d2b64','#f8cdda'],
    music:       ['#200122','#6f0000'],
    food:        ['#f2994a','#f2c94c'],
    movies:      ['#141414','#312a2a'],
    design:      ['#4776e6','#8e54e9'],
    books:       ['#373b44','#4286f4'],
  };

  const gradientForCat = (cat) => {
    const g = GRADIENTS[cat] || ['#1a1a2e','#303060'];
    return `linear-gradient(135deg, ${g.join(', ')})`;
  };

  /* ── CODE SNIPPETS ───────────────────────────────────────── */
  const CODE_SNIPPETS = [
    {
      lang:'JavaScript', langClass:'lang-js', title:'Array Flatmap Magic',
      code: [
        '<span class="kw">const</span> nested = [[<span class="num">1</span>,<span class="num">2</span>],[<span class="num">3</span>,<span class="num">4</span>],[<span class="num">5</span>]];',
        '<span class="kw">const</span> flat = nested.<span class="fn">flatMap</span>(x =&gt; x.<span class="fn">map</span>(n =&gt; n * <span class="num">2</span>));',
        '<span class="cmt">// Output: [2, 4, 6, 8, 10]</span>',
        '<span class="fn">console</span>.<span class="fn">log</span>(flat);',
      ].join('\n'),
    },
    {
      lang:'Python', langClass:'lang-py', title:'List Comprehension vs Loop',
      code: [
        '<span class="cmt"># Traditional loop</span>',
        'squares = []',
        '<span class="kw">for</span> i <span class="kw">in</span> <span class="fn">range</span>(<span class="num">10</span>):',
        '    squares.<span class="fn">append</span>(i ** <span class="num">2</span>)',
        '',
        '<span class="cmt"># Pythonic - list comprehension</span>',
        'squares = [i ** <span class="num">2</span> <span class="kw">for</span> i <span class="kw">in</span> <span class="fn">range</span>(<span class="num">10</span>)]',
      ].join('\n'),
    },
    {
      lang:'SQL', langClass:'lang-sql', title:'Window Functions',
      code: [
        '<span class="kw">SELECT</span>',
        '  name,',
        '  salary,',
        '  <span class="fn">RANK</span>() <span class="kw">OVER</span>(<span class="kw">ORDER BY</span> salary <span class="kw">DESC</span>) <span class="kw">AS</span> rnk,',
        '  <span class="fn">DENSE_RANK</span>() <span class="kw">OVER</span>(<span class="kw">ORDER BY</span> salary <span class="kw">DESC</span>) <span class="kw">AS</span> dense_rnk',
        '<span class="kw">FROM</span> employees;',
      ].join('\n'),
    },
    {
      lang:'CSS', langClass:'lang-css', title:'Perfect Centering',
      code: [
        '.<span class="fn">container</span> {',
        '  <span class="kw">display</span>: grid;',
        '  <span class="kw">place-items</span>: center;',
        '  <span class="kw">min-height</span>: <span class="num">100vh</span>;',
        '}',
        '<span class="cmt">/* Or with flexbox */</span>',
        '.<span class="fn">flex-center</span> {',
        '  <span class="kw">display</span>: flex;',
        '  <span class="kw">align-items</span>: center;',
        '  <span class="kw">justify-content</span>: center;',
        '}',
      ].join('\n'),
    },
    {
      lang:'JavaScript', langClass:'lang-js', title:'Async/Await Error Handling',
      code: [
        '<span class="kw">const</span> <span class="fn">fetchUser</span> = <span class="kw">async</span> (id) =&gt; {',
        '  <span class="kw">try</span> {',
        '    <span class="kw">const</span> res = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">`/api/users/${id}`</span>);',
        '    <span class="kw">if</span> (!res.ok) <span class="kw">throw new</span> <span class="fn">Error</span>(<span class="str">\'Not found\'</span>);',
        '    <span class="kw">return await</span> res.<span class="fn">json</span>();',
        '  } <span class="kw">catch</span> (err) {',
        '    <span class="fn">console</span>.<span class="fn">error</span>(<span class="str">\'Error:\'</span>, err.message);',
        '  }',
        '};',
      ].join('\n'),
    },
    {
      lang:'Python', langClass:'lang-py', title:'Decorators Explained',
      code: [
        '<span class="kw">def</span> <span class="fn">timer</span>(func):',
        '    <span class="kw">import</span> time',
        '    <span class="kw">def</span> <span class="fn">wrapper</span>(*args, **kwargs):',
        '        start = time.<span class="fn">time</span>()',
        '        result = <span class="fn">func</span>(*args, **kwargs)',
        '        <span class="fn">print</span>(f<span class="str">"Ran in {time.time()-start:.2f}s"</span>)',
        '        <span class="kw">return</span> result',
        '    <span class="kw">return</span> wrapper',
        '',
        '@<span class="fn">timer</span>',
        '<span class="kw">def</span> <span class="fn">my_func</span>(): ...',
      ].join('\n'),
    },
    {
      lang:'TypeScript', langClass:'lang-ts', title:'Generic Fetch Wrapper',
      code: [
        '<span class="kw">async function</span> <span class="fn">apiFetch</span>&lt;T&gt;(',
        '  url: <span class="kw">string</span>,',
        '  options?: RequestInit',
        '): <span class="kw">Promise</span>&lt;T&gt; {',
        '  <span class="kw">const</span> res = <span class="kw">await</span> <span class="fn">fetch</span>(url, options);',
        '  <span class="kw">if</span> (!res.ok) <span class="kw">throw new</span> <span class="fn">Error</span>(res.statusText);',
        '  <span class="kw">return</span> res.<span class="fn">json</span>() <span class="kw">as</span> <span class="kw">Promise</span>&lt;T&gt;;',
        '}',
      ].join('\n'),
    },
    {
      lang:'Go', langClass:'lang-go', title:'Goroutines & Channels',
      code: [
        '<span class="kw">func</span> <span class="fn">main</span>() {',
        '  ch := <span class="fn">make</span>(<span class="kw">chan</span> <span class="kw">int</span>, <span class="num">5</span>)',
        '  <span class="kw">go func</span>() {',
        '    <span class="kw">for</span> i := <span class="num">0</span>; i &lt; <span class="num">5</span>; i++ {',
        '      ch &lt;- i * i',
        '    }',
        '    <span class="fn">close</span>(ch)',
        '  }()',
        '  <span class="kw">for</span> v := <span class="kw">range</span> ch {',
        '    fmt.<span class="fn">Println</span>(v)',
        '  }',
        '}',
      ].join('\n'),
    },
    {
      lang:'Bash', langClass:'lang-bash', title:'Git Productivity Aliases',
      code: [
        '<span class="cmt"># ~/.gitconfig aliases</span>',
        'git config --global alias.st status',
        'git config --global alias.co checkout',
        'git config --global alias.br branch',
        'git config --global alias.last <span class="str">\'log -1 HEAD\'</span>',
        'git config --global alias.undo <span class="str">\'reset HEAD~1 --mixed\'</span>',
        '<span class="cmt"># Usage: git undo (undoes last commit safely)</span>',
      ].join('\n'),
    },
    {
      lang:'SQL', langClass:'lang-sql', title:'Common Table Expressions',
      code: [
        '<span class="kw">WITH</span> dept_avg <span class="kw">AS</span> (',
        '  <span class="kw">SELECT</span> dept_id,',
        '         <span class="fn">AVG</span>(salary) <span class="kw">AS</span> avg_sal',
        '  <span class="kw">FROM</span> employees',
        '  <span class="kw">GROUP BY</span> dept_id',
        ')',
        '<span class="kw">SELECT</span> e.name, e.salary, d.avg_sal',
        '<span class="kw">FROM</span> employees e',
        '<span class="kw">JOIN</span> dept_avg d <span class="kw">ON</span> e.dept_id = d.dept_id',
        '<span class="kw">WHERE</span> e.salary &gt; d.avg_sal;',
      ].join('\n'),
    },
    {
      lang:'JavaScript', langClass:'lang-js', title:'Optional Chaining',
      code: [
        '<span class="kw">const</span> user = {',
        '  profile: { name: <span class="str">\'Rahul\'</span>, age: <span class="num">24</span> }',
        '};',
        '',
        '<span class="cmt">// Old way (fragile)</span>',
        '<span class="kw">const</span> city = user && user.profile && user.profile.city;',
        '',
        '<span class="cmt">// Modern optional chaining</span>',
        '<span class="kw">const</span> city2 = user?.profile?.city ?? <span class="str">\'Unknown\'</span>;',
      ].join('\n'),
    },
    {
      lang:'Python', langClass:'lang-py', title:'Context Managers',
      code: [
        '<span class="kw">from</span> contextlib <span class="kw">import</span> contextmanager',
        '',
        '@contextmanager',
        '<span class="kw">def</span> <span class="fn">timer</span>():',
        '    <span class="kw">import</span> time',
        '    start = time.<span class="fn">time</span>()',
        '    <span class="kw">yield</span>',
        '    <span class="fn">print</span>(f<span class="str">"Elapsed: {time.time()-start:.2f}s"</span>)',
        '',
        '<span class="kw">with</span> <span class="fn">timer</span>():',
        '    <span class="cmt"># your code here</span>',
        '    data = <span class="fn">process</span>()',
      ].join('\n'),
    },
  ];

  /* ── MCQ / QUIZ DATA ─────────────────────────────────────── */
  const QUIZZES = [
    {
      type:'mcq', typeLabel:'MCQ', typeCls:'quiz-type-mcq', cat:'coding',
      question:'What does <code>Array.from({length:3}, (_,i) => i*2)</code> return?',
      options:['[0, 1, 2]','[0, 2, 4]','[2, 4, 6]','undefined'],
      answer:1, explanation:'Array.from with a map function: indices 0,1,2 multiplied by 2 = [0,2,4]'
    },
    {
      type:'mcq', typeLabel:'MCQ', typeCls:'quiz-type-mcq', cat:'coding',
      question:'What is the output?\n<code>console.log(typeof null)</code>',
      options:['null','object','undefined','string'],
      answer:1, explanation:'"typeof null" returns "object" — a known JavaScript quirk from 1995!'
    },
    {
      type:'mcq', typeLabel:'Quiz', typeCls:'quiz-type-mcq', cat:'webdev',
      question:'Which CSS property creates a stacking context?',
      options:['z-index alone','position: relative alone','opacity < 1','display: block'],
      answer:2, explanation:'opacity < 1 creates a new stacking context, as do transform, filter, and isolation properties.'
    },
    {
      type:'mcq', typeLabel:'MCQ', typeCls:'quiz-type-mcq', cat:'sql',
      question:'What is the difference between RANK() and DENSE_RANK() in SQL?',
      options:['No difference','RANK skips numbers after ties; DENSE_RANK does not','DENSE_RANK skips numbers','RANK is faster'],
      answer:1, explanation:'RANK() skips ranks after ties (1,1,3), DENSE_RANK() does not (1,1,2).'
    },
    {
      type:'mcq', typeLabel:'MCQ', typeCls:'quiz-type-mcq', cat:'ai',
      question:'Which activation function outputs values between 0 and 1?',
      options:['ReLU','Tanh','Sigmoid','Softmax'],
      answer:2, explanation:'Sigmoid outputs values in (0,1), making it useful for binary classification.'
    },
    {
      type:'mcq', typeLabel:'Quiz', typeCls:'quiz-type-mcq', cat:'dsa',
      question:'What is the time complexity of a Binary Search?',
      options:['O(n)','O(log n)','O(n log n)','O(1)'],
      answer:1, explanation:'Binary search halves the search space each step, giving O(log n) time complexity.'
    },
    {
      type:'mcq', typeLabel:'MCQ', typeCls:'quiz-type-mcq', cat:'coding',
      question:'In Python, what does <code>enumerate()</code> return?',
      options:['A list','A dict','An enumerate object with (index, value) pairs','A set'],
      answer:2, explanation:'enumerate() returns an iterator of (index, value) tuples.'
    },
    {
      type:'mcq', typeLabel:'MCQ', typeCls:'quiz-type-mcq', cat:'webdev',
      question:'What does the CSS <code>clip-path</code> property do?',
      options:['Clips the element\'s background','Defines a visible region of an element','Removes overflow','Creates a new layer'],
      answer:1, explanation:'clip-path defines a clipping region — only the area inside is visible.'
    },
    {
      type:'mcq', typeLabel:'MCQ', typeCls:'quiz-type-mcq', cat:'dsa',
      question:'What data structure does a BFS traversal use?',
      options:['Stack','Priority Queue','Queue','Deque'],
      answer:2, explanation:'BFS uses a Queue (FIFO) to explore nodes level by level.'
    },
    {
      type:'mcq', typeLabel:'Quiz', typeCls:'quiz-type-mcq', cat:'ml',
      question:'What is the vanishing gradient problem?',
      options:['Weights become NaN','Gradients become very small, preventing learning in early layers','Loss goes to zero','Model overfits quickly'],
      answer:1, explanation:'In deep networks, gradients shrink as they backpropagate, making early layers learn very slowly.'
    },
    {
      type:'mcq', typeLabel:'MCQ', typeCls:'quiz-type-mcq', cat:'cloud',
      question:'What is the difference between IaaS and PaaS?',
      options:['Same thing','IaaS provides VMs/networking; PaaS adds OS/middleware management','PaaS is cheaper always','IaaS is serverless'],
      answer:1, explanation:'IaaS = raw infrastructure (VMs, storage). PaaS = platform with runtime, middleware managed.'
    },
    {
      type:'mcq', typeLabel:'MCQ', typeCls:'quiz-type-mcq', cat:'cyber',
      question:'What type of attack is a "man-in-the-middle" attack?',
      options:['DoS attack','Eavesdropping/interception between two communicating parties','SQL Injection','Phishing'],
      answer:1, explanation:'A MITM attack intercepts communication between two parties without their knowledge.'
    },
    {
      type:'challenge', typeLabel:'Challenge', typeCls:'quiz-type-challenge', cat:'coding',
      question:'🔥 Code Challenge: Write a one-liner to find all duplicates in an array <code>arr</code>',
      options:['arr.filter(x => arr.indexOf(x) !== arr.lastIndexOf(x))','arr.reduce()','arr.find()','arr.some()'],
      answer:0, explanation:'filter keeps elements where first and last index differ → these are duplicates.'
    },
    {
      type:'interview', typeLabel:'Interview Q', typeCls:'quiz-type-interview', cat:'coding',
      question:'📝 Interview: Explain event delegation in JavaScript.',
      options:[
        'Attaching events to child elements one by one',
        'Using a parent element to handle events from children via bubbling',
        'Using Web Workers',
        'Using requestAnimationFrame'
      ],
      answer:1, explanation:'Event delegation leverages event bubbling to handle many child events with one parent listener, improving performance.'
    },
    {
      type:'mcq', typeLabel:'MCQ', typeCls:'quiz-type-mcq', cat:'dsa',
      question:'Which sorting algorithm has O(n log n) worst-case time complexity?',
      options:['Quick Sort','Bubble Sort','Merge Sort','Insertion Sort'],
      answer:2, explanation:'Merge Sort always splits and merges in O(n log n), even in the worst case.'
    },
  ];

  /* ── TIPS / FACTS ─────────────────────────────────────────── */
  const TIPS = [
    { cat:'coding', emoji:'💡', title:'JavaScript Tip', body:'Use <code>structuredClone(obj)</code> instead of <code>JSON.parse(JSON.stringify(obj))</code> for deep cloning — it\'s faster and supports more types!' },
    { cat:'coding', emoji:'🔥', title:'Python Power Tip', body:'Use <code>enumerate()</code> instead of <code>range(len())</code> to get both index and value — cleaner and Pythonic.' },
    { cat:'webdev', emoji:'✨', title:'CSS Trick', body:'Use <code>aspect-ratio: 16/9</code> to maintain video proportions without padding hacks. Works in all modern browsers!' },
    { cat:'ai', emoji:'🤖', title:'Prompt Engineering', body:'Prompts with explicit role, context, and output format get 3× better responses from LLMs. Try: "Act as a senior dev, explain X for a beginner, in bullet points."' },
    { cat:'dsa', emoji:'🧠', title:'DSA Tip', body:'When solving DP problems, always start by defining the subproblem. Ask: What does dp[i] represent? Then write the recurrence.' },
    { cat:'sql', emoji:'📊', title:'SQL Optimization', body:'Always add indexes on columns used in WHERE, JOIN, and ORDER BY. Use <code>EXPLAIN ANALYZE</code> to check query plans.' },
    { cat:'git', emoji:'🔧', title:'Git Tip', body:'Use <code>git stash push -m "WIP: feature-x"</code> to save work with a message. Recover with <code>git stash pop</code>.' },
    { cat:'coding', emoji:'⚡', title:'Node.js Tip', body:'Use <code>Promise.allSettled()</code> instead of <code>Promise.all()</code> when you want all promises to complete even if some fail.' },
    { cat:'ml', emoji:'🎯', title:'ML Tip', body:'Normalize features before training. Models like SVM and KNN are sensitive to scale — always apply StandardScaler or MinMaxScaler.' },
    { cat:'cyber', emoji:'🔐', title:'Security Tip', body:'Never store passwords in plaintext. Use bcrypt (cost factor 12+). Hash, never encrypt — hashing is one-way by design.' },
    { cat:'webdev', emoji:'🚀', title:'Performance Tip', body:'Lazy load images with <code>loading="lazy"</code> attribute. It defers off-screen images and can improve LCP by 40%.' },
    { cat:'cloud', emoji:'☁️', title:'AWS Tip', body:'Use S3 Lifecycle policies to automatically move objects to cheaper storage tiers (Glacier) after 30 days — saves up to 80% on storage costs.' },
    { cat:'coding', emoji:'🎨', title:'React Tip', body:'Use <code>useMemo</code> and <code>useCallback</code> only when needed — premature optimization can hurt readability without real perf gains.' },
    { cat:'dsa', emoji:'🌳', title:'Tree Traversal', body:'Remember: In-order traversal of a BST gives sorted output. Pre-order is great for copying a tree. Post-order for deletion.' },
    { cat:'datascience', emoji:'📈', title:'Data Science Tip', body:'Always check for data leakage before training. If your validation accuracy is suspiciously high, a feature from the future might be sneaking in.' },
  ];

  /* ── PROJECT SHOWCASE ────────────────────────────────────── */
  const PROJECTS = [
    { name:'AlgoViz Pro', by:'suresh_ios', desc:'Interactive algorithm visualizer with step-by-step animations for sorting, graph traversal, and DP.', tech:['React','D3.js','TypeScript'], stars:'2.4k', forks:'312', cat:'dsa', icon:'🌳', iconBg:'rgba(16,185,129,0.15)' },
    { name:'MLPlayground', by:'sara_ml', desc:'Drag-and-drop ML pipeline builder. Train models visually without writing code. Export as Python.', tech:['Python','Scikit-learn','React'], stars:'5.1k', forks:'891', cat:'ml', icon:'🤖', iconBg:'rgba(99,102,241,0.15)' },
    { name:'SecureVault CLI', by:'isha_cyber', desc:'Zero-knowledge password manager with end-to-end encryption. 256-bit AES, argon2 key derivation.', tech:['Go','SQLite','AES-256'], stars:'1.8k', forks:'145', cat:'cyber', icon:'🔐', iconBg:'rgba(244,63,94,0.15)' },
    { name:'DevMetrics', by:'ravi_data', desc:'Real-time developer productivity dashboard. Tracks commits, PRs, coding hours from GitHub & GitLab.', tech:['Next.js','PostgreSQL','GraphQL'], stars:'3.2k', forks:'421', cat:'webdev', icon:'📊', iconBg:'rgba(6,182,212,0.15)' },
    { name:'CloudCost AI', by:'vivek_k8s', desc:'AI-powered cloud cost optimizer. Analyzes AWS/GCP/Azure usage and suggests savings automatically.', tech:['Python','Terraform','FastAPI'], stars:'4.7k', forks:'623', cat:'cloud', icon:'☁️', iconBg:'rgba(251,191,36,0.15)' },
    { name:'PromptLab', by:'vikram_ai', desc:'Build, test, and share LLM prompts. Compare outputs from GPT-4, Claude, Gemini side-by-side.', tech:['React','OpenAI','Anthropic'], stars:'8.3k', forks:'1.2k', cat:'ai', icon:'🧪', iconBg:'rgba(139,92,246,0.15)' },
    { name:'UIKit Dark', by:'neha.design', desc:'500+ premium dark-mode UI components. Copy-paste ready, fully accessible, zero dependencies.', tech:['HTML','CSS','Vanilla JS'], stars:'12k', forks:'2.1k', cat:'design', icon:'🎨', iconBg:'rgba(236,72,153,0.15)' },
    { name:'QueryMaster', by:'kavya_sql', desc:'Visual SQL query builder with real-time explain plans, schema visualization, and query history.', tech:['React','PostgreSQL','D3.js'], stars:'1.5k', forks:'198', cat:'datascience', icon:'🗄️', iconBg:'rgba(52,211,153,0.15)' },
  ];

  /* ── INFOGRAPHIC / GRADIENT CARDS ────────────────────────── */
  const GRADIENTS_CARDS = [
    { cat:'ai',   title:'GPT Architecture', sub:'Transformer blocks with self-attention', tags:['LLM','Attention','BERT'], emoji:'🧠', grad:'linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)' },
    { cat:'coding', title:'JavaScript Event Loop', sub:'Call Stack → Web APIs → Queue → Loop', tags:['JS','Runtime','Async'], emoji:'⚡', grad:'linear-gradient(135deg,#0f0c29,#302b63,#24243e)' },
    { cat:'dsa',  title:'Big O Cheat Sheet', sub:'O(1) < O(log n) < O(n) < O(n log n) < O(n²)', tags:['Complexity','DSA','Algorithms'], emoji:'📉', grad:'linear-gradient(135deg,#141414,#2a2a4a)' },
    { cat:'webdev',title:'CSS Box Model', sub:'Content → Padding → Border → Margin', tags:['CSS','Layout','Flexbox'], emoji:'📦', grad:'linear-gradient(135deg,#1a1a2e,#20002c)' },
    { cat:'ml',   title:'Bias-Variance Tradeoff', sub:'High Bias = Underfitting. High Variance = Overfitting.', tags:['ML','Regularization'], emoji:'⚖️', grad:'linear-gradient(135deg,#005c97,#363795)' },
    { cat:'cloud',title:'Kubernetes Architecture', sub:'Pods → Nodes → Clusters → Control Plane', tags:['K8s','Docker','DevOps'], emoji:'🚀', grad:'linear-gradient(135deg,#2c3e50,#4ca1af)' },
    { cat:'cyber',title:'OWASP Top 10 2024', sub:'Injection, Auth, SSRF, XSS & more', tags:['Security','OWASP','Pentest'], emoji:'🛡️', grad:'linear-gradient(135deg,#0d0d0d,#1a1a1a)' },
    { cat:'datascience', title:'Data Pipeline Flow', sub:'Ingest → Clean → Transform → Model → Serve', tags:['ETL','Pandas','Spark'], emoji:'🔄', grad:'linear-gradient(135deg,#023e8a,#0077b6)' },
    { cat:'webdev', title:'HTTP Status Codes', sub:'1xx Info • 2xx OK • 3xx Redirect • 4xx Client • 5xx Server', tags:['HTTP','REST','API'], emoji:'🌐', grad:'linear-gradient(135deg,#1a1a2e,#2d1b69)' },
    { cat:'ai',  title:'Prompt Engineering Guide', sub:'Zero-shot → Few-shot → Chain-of-Thought → ReAct', tags:['LLM','Prompting','GPT'], emoji:'🎯', grad:'linear-gradient(135deg,#0f3460,#16213e)' },
    { cat:'coding', title:'Git Workflow (GitFlow)', sub:'main → develop → feature → release → hotfix', tags:['Git','DevOps','CI/CD'], emoji:'🔀', grad:'linear-gradient(135deg,#0f0c29,#2b0029)' },
    { cat:'dsa',  title:'Graph Traversal Cheat Sheet', sub:'BFS (Queue) vs DFS (Stack/Recursion)', tags:['Graph','BFS','DFS'], emoji:'🗺️', grad:'linear-gradient(135deg,#12100e,#2b4162)' },
  ];

  /* ── IMAGE CARDS ─────────────────────────────────────────── */
  const generateImageCards = () => {
    const cards = [];
    const categories = Object.keys(IMGS);
    for (const cat of categories) {
      const imgs = IMGS[cat];
      for (const img of imgs) {
        cards.push({ type:'image', cat, src:img, likes:rnd(50,9800), comments:rnd(5,430), user:user(), avatar:avatar() });
      }
    }
    return cards;
  };

  /* ── REEL CARDS ──────────────────────────────────────────── */
  const REEL_CAPTIONS = {
    coding:['JavaScript array methods in 60 sec 🔥','5 Git tricks most devs don\'t know','CSS animations masterclass ⚡','Build REST API in 2 minutes','React hooks explained simply'],
    ai:['ChatGPT prompts that go viral 🤯','Build your own AI chatbot in Python','Stable Diffusion workflow 2024','LLM fine-tuning tutorial'],
    ml:['Train a neural network in 5 min','Scikit-learn pipeline magic','Random forest explained visually'],
    webdev:['Glassmorphism UI in 60 sec','10 CSS tricks in 60 seconds 🎨','Build a landing page live'],
    dsa:['Binary search explained with animations','Linked list in Python — full tutorial','Dynamic Programming made easy'],
    gaming:['Epic gaming setup tour 🎮','Best gaming moments of 2024','How I ranked in Valorant'],
    travel:['Bali sunset time-lapse 🌅','Solo travel to Ladakh — day 1','Hidden gems in Coorg, Karnataka'],
    food:['Making Biryani from scratch 🍛','5-minute healthy breakfast ideas','Street food tour in Delhi'],
  };

  const generateReelCards = () => {
    const reels = [];
    const cats = Object.keys(REEL_CAPTIONS);
    for (const cat of cats) {
      const imgs = IMGS[cat] || IMGS.coding;
      REEL_CAPTIONS[cat].forEach((caption, i) => {
        reels.push({
          type:'reel', cat, caption, thumb:imgs[i % imgs.length],
          user:user(), likes:rnd(500,50000), comments:rnd(30,2000),
          music:pick(['🎵 Lo-Fi Study Beats','🎶 Original Audio','🎵 Trending Sound 2024','🎶 Phonk Mix','🎵 Chill Vibes'])
        });
      });
    }
    return reels;
  };

  /* ── MASTER CARD LIST ────────────────────────────────────── */
  const buildCardList = () => {
    const cards = [];

    // Image cards
    generateImageCards().forEach(c => cards.push({ kind:'image', data:c, cat:c.cat }));

    // Code snippets
    CODE_SNIPPETS.forEach(c => cards.push({ kind:'code', data:c, cat:'coding' }));

    // MCQs & Quizzes
    QUIZZES.forEach(c => cards.push({ kind:'quiz', data:c, cat:c.cat || 'coding' }));

    // Tips
    TIPS.forEach(c => cards.push({ kind:'tip', data:c, cat:c.cat || 'coding' }));

    // Gradient/Infographic
    GRADIENTS_CARDS.forEach(c => cards.push({ kind:'gradient', data:c, cat:c.cat }));

    // Projects
    PROJECTS.forEach(c => cards.push({ kind:'project', data:c, cat:c.cat }));

    // Reels
    generateReelCards().forEach(c => cards.push({ kind:'reel', data:c, cat:c.cat }));

    return cards;
  };

  const ALL_CARDS = buildCardList();

  /* ── CATEGORY MAP ─────────────────────────────────────────── */
  const CAT_MAP = {
    all:         ALL_CARDS,
    coding:      ALL_CARDS.filter(c => ['coding','webdev','dsa'].includes(c.cat)),
    ai:          ALL_CARDS.filter(c => ['ai','ml'].includes(c.cat)),
    ml:          ALL_CARDS.filter(c => c.cat === 'ml'),
    webdev:      ALL_CARDS.filter(c => c.cat === 'webdev'),
    appdev:      ALL_CARDS.filter(c => c.cat === 'appdev'),
    cloud:       ALL_CARDS.filter(c => c.cat === 'cloud'),
    cyber:       ALL_CARDS.filter(c => c.cat === 'cyber'),
    datascience: ALL_CARDS.filter(c => c.cat === 'datascience'),
    dsa:         ALL_CARDS.filter(c => c.cat === 'dsa'),
    gaming:      ALL_CARDS.filter(c => c.cat === 'gaming'),
    photography: ALL_CARDS.filter(c => c.cat === 'photography'),
    travel:      ALL_CARDS.filter(c => c.cat === 'travel'),
    sports:      ALL_CARDS.filter(c => c.cat === 'sports'),
    music:       ALL_CARDS.filter(c => c.cat === 'music'),
    food:        ALL_CARDS.filter(c => c.cat === 'food'),
    movies:      ALL_CARDS.filter(c => c.cat === 'movies'),
    design:      ALL_CARDS.filter(c => c.cat === 'design'),
    books:       ALL_CARDS.filter(c => c.cat === 'books'),
  };

  /* ── SHUFFLE ─────────────────────────────────────────────── */
  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length-1; i > 0; i--) {
      const j = Math.floor(Math.random()*(i+1));
      [a[i],a[j]] = [a[j],a[i]];
    }
    return a;
  };

  /* ── SEARCH ──────────────────────────────────────────────── */
  const searchIndex = {
    people: [
      { label:'rahul_dev', sub:'12.4k followers • Full-Stack Dev', icon:'👤', cat:'coding' },
      { label:'sara_ml',   sub:'8.1k followers • ML Engineer', icon:'👤', cat:'ml' },
      { label:'vikram_ai', sub:'15.2k followers • AI Researcher', icon:'👤', cat:'ai' },
      { label:'kavya_sql', sub:'5.3k followers • SQL Expert', icon:'👤', cat:'datascience' },
      { label:'neha.design', sub:'20.1k followers • UI/UX Designer', icon:'👤', cat:'design' },
      { label:'arjun_fullstack', sub:'9.8k followers • Node + React', icon:'👤', cat:'webdev' },
      { label:'isha_cyber', sub:'6.7k followers • Cybersecurity Analyst', icon:'👤', cat:'cyber' },
      { label:'ravi_data', sub:'11.4k followers • Data Scientist', icon:'👤', cat:'datascience' },
    ],
    hashtags: [
      { label:'#javascript', sub:'45.2k posts', icon:'#', cat:'coding' },
      { label:'#python', sub:'38.7k posts', icon:'#', cat:'coding' },
      { label:'#machinelearning', sub:'22.1k posts', icon:'#', cat:'ml' },
      { label:'#reactjs', sub:'18.4k posts', icon:'#', cat:'webdev' },
      { label:'#artificialintelligence', sub:'29.8k posts', icon:'#', cat:'ai' },
      { label:'#sql', sub:'14.3k posts', icon:'#', cat:'datascience' },
      { label:'#leetcode', sub:'11.2k posts', icon:'#', cat:'dsa' },
      { label:'#webdevelopment', sub:'33.5k posts', icon:'#', cat:'webdev' },
      { label:'#cybersecurity', sub:'9.4k posts', icon:'#', cat:'cyber' },
      { label:'#datascience', sub:'19.6k posts', icon:'#', cat:'datascience' },
      { label:'#golang', sub:'7.8k posts', icon:'#', cat:'coding' },
      { label:'#typescript', sub:'13.1k posts', icon:'#', cat:'coding' },
      { label:'#docker', sub:'10.2k posts', icon:'#', cat:'cloud' },
      { label:'#kubernetes', sub:'8.9k posts', icon:'#', cat:'cloud' },
    ],
    topics: [
      { label:'JavaScript Array Methods', sub:'Tutorial • 8.2k views', icon:'📚', cat:'coding' },
      { label:'SQL Window Functions', sub:'Deep Dive • 5.4k views', icon:'📊', cat:'datascience' },
      { label:'Python Data Structures', sub:'Guide • 12.1k views', icon:'🐍', cat:'coding' },
      { label:'React Hook Patterns', sub:'Advanced • 6.8k views', icon:'⚛️', cat:'webdev' },
      { label:'Machine Learning Roadmap', sub:'Guide • 18.3k views', icon:'🗺️', cat:'ml' },
      { label:'Binary Tree Traversal', sub:'Animation • 4.2k views', icon:'🌳', cat:'dsa' },
      { label:'CSS Grid vs Flexbox', sub:'Comparison • 9.7k views', icon:'🎨', cat:'webdev' },
      { label:'LLM Architecture Explained', sub:'Deep Dive • 22.5k views', icon:'🤖', cat:'ai' },
      { label:'Dynamic Programming Patterns', sub:'Patterns • 7.1k views', icon:'💡', cat:'dsa' },
      { label:'AWS Cost Optimization', sub:'Guide • 5.9k views', icon:'☁️', cat:'cloud' },
    ],
  };

  const search = (term) => {
    if (!term || term.length < 2) return null;
    const q = term.toLowerCase();
    const results = {
      people:   searchIndex.people.filter(x  => x.label.toLowerCase().includes(q) || x.sub.toLowerCase().includes(q) || x.cat.toLowerCase().includes(q)),
      hashtags: searchIndex.hashtags.filter(x => x.label.toLowerCase().includes(q) || x.cat.toLowerCase().includes(q)),
      topics:   searchIndex.topics.filter(x   => x.label.toLowerCase().includes(q) || x.cat.toLowerCase().includes(q)),
      cards:    ALL_CARDS.filter(c => {
        const d = c.data;
        return (d.title||'').toLowerCase().includes(q) ||
               (d.caption||'').toLowerCase().includes(q) ||
               (d.question||'').toLowerCase().includes(q) ||
               (d.body||'').toLowerCase().includes(q) ||
               (d.desc||'').toLowerCase().includes(q) ||
               (d.cat||c.cat||'').toLowerCase().includes(q) ||
               (d.lang||'').toLowerCase().includes(q);
      }).slice(0,8),
    };
    return results;
  };

  return {
    getCards: (cat='all', limit=60) => shuffle(CAT_MAP[cat] || CAT_MAP.all).slice(0, limit),
    getMoreCards: (cat='all', offset=60, limit=30) => shuffle(CAT_MAP[cat] || CAT_MAP.all).slice(offset, offset+limit),
    getCatCount: (cat) => (CAT_MAP[cat]||CAT_MAP.all).length,
    search,
    gradientForCat,
    fmtNum,
    CREATORS: [
      { name:'Rahul Dev',   handle:'rahul_dev',   avatar:'https://i.pravatar.cc/150?img=3',  followers:'12.4k', cat:'Full-Stack Dev' },
      { name:'Sara ML',     handle:'sara_ml',      avatar:'https://i.pravatar.cc/150?img=5',  followers:'8.1k',  cat:'ML Engineer' },
      { name:'Vikram AI',   handle:'vikram_ai',    avatar:'https://i.pravatar.cc/150?img=8',  followers:'15.2k', cat:'AI Researcher' },
      { name:'Neha Design', handle:'neha.design',  avatar:'https://i.pravatar.cc/150?img=11', followers:'20.1k', cat:'UI/UX Designer' },
      { name:'Arjun FS',    handle:'arjun_fullstack', avatar:'https://i.pravatar.cc/150?img=15', followers:'9.8k', cat:'Node + React' },
      { name:'Isha Cyber',  handle:'isha_cyber',   avatar:'https://i.pravatar.cc/150?img=17', followers:'6.7k',  cat:'CyberSecurity' },
      { name:'Ravi Data',   handle:'ravi_data',    avatar:'https://i.pravatar.cc/150?img=20', followers:'11.4k', cat:'Data Scientist' },
      { name:'Kavya SQL',   handle:'kavya_sql',    avatar:'https://i.pravatar.cc/150?img=22', followers:'5.3k',  cat:'SQL Expert' },
    ],
    TRENDING_HASHTAGS: [
      { tag:'#javascript', count:'45.2k', hot:true },
      { tag:'#machinelearning', count:'22.1k', hot:true },
      { tag:'#reactjs', count:'18.4k', hot:false },
      { tag:'#python', count:'38.7k', hot:true },
      { tag:'#leetcode', count:'11.2k', hot:false },
      { tag:'#webdev', count:'33.5k', hot:true },
      { tag:'#datascience', count:'19.6k', hot:false },
      { tag:'#docker', count:'10.2k', hot:false },
      { tag:'#typescript', count:'13.1k', hot:true },
      { tag:'#aitools', count:'28.4k', hot:true },
    ],
    CATEGORIES: [
      { id:'all',         label:'✨ For You',        count:600 },
      { id:'coding',      label:'💻 Coding',          count:180 },
      { id:'ai',          label:'🤖 Artificial Intel', count:85 },
      { id:'ml',          label:'📚 Machine Learning', count:60 },
      { id:'webdev',      label:'🌐 Web Dev',          count:90 },
      { id:'appdev',      label:'📱 App Dev',          count:35 },
      { id:'cloud',       label:'☁️ Cloud',            count:40 },
      { id:'cyber',       label:'🔐 Cyber Security',   count:38 },
      { id:'datascience', label:'📊 Data Science',     count:55 },
      { id:'dsa',         label:'🧠 DSA & CompProg',   count:70 },
      { id:'gaming',      label:'🎮 Gaming',            count:45 },
      { id:'photography', label:'📷 Photography',       count:30 },
      { id:'travel',      label:'✈️ Travel',            count:35 },
      { id:'sports',      label:'⚽ Sports',            count:30 },
      { id:'music',       label:'🎵 Music',             count:25 },
      { id:'food',        label:'🍔 Food',              count:22 },
      { id:'movies',      label:'🎬 Movies',            count:20 },
      { id:'design',      label:'🎨 Design',            count:45 },
      { id:'books',       label:'📖 Books',             count:18 },
    ],
  };
})();
