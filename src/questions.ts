export const VOCAB = [
  {
    w: 'analyze',
    p: '/ˈænəlaɪz/',
    c: '分析；解析',
    e: 'We need to analyze the data before drawing conclusions.',
  },
  {
    w: 'approach',
    p: '/əˈprəʊtʃ/',
    c: '方法；接近',
    e: 'A systematic approach yields better results.',
  },
  {
    w: 'benefit',
    p: '/ˈbenɪfɪt/',
    c: '益处；受益',
    e: 'Regular exercise benefits both body and mind.',
  },
  { w: 'concept', p: '/ˈkɒnsept/', c: '概念', e: 'The concept of freedom varies across cultures.' },
  {
    w: 'consequence',
    p: '/ˈkɒnsɪkwəns/',
    c: '后果',
    e: 'Pollution has serious environmental consequences.',
  },
  { w: 'derive', p: '/dɪˈraɪv/', c: '获得；源自', e: 'Many English words derive from Latin.' },
  {
    w: 'emphasize',
    p: '/ˈemfəsaɪz/',
    c: '强调',
    e: 'Teachers often emphasize the importance of practice.',
  },
  { w: 'establish', p: '/ɪˈstæblɪʃ/', c: '建立；确立', e: 'The school was established in 1950.' },
  { w: 'factor', p: '/ˈfæktə/', c: '因素', e: 'Cost is a major factor in consumer choices.' },
  {
    w: 'function',
    p: '/ˈfʌŋkʃn/',
    c: '功能；运行',
    e: 'The brain functions like a complex computer.',
  },
  {
    w: 'identify',
    p: '/aɪˈdentɪfaɪ/',
    c: '识别',
    e: 'Scientists identified a new species of frog.',
  },
  { w: 'impact', p: '/ˈɪmpækt/', c: '影响', e: 'Technology has a profound impact on society.' },
  { w: 'imply', p: '/ɪmˈplaɪ/', c: '暗示', e: 'His silence implied agreement.' },
  {
    w: 'indicate',
    p: '/ˈɪndɪkeɪt/',
    c: '表明；指示',
    e: 'The data indicates a clear upward trend.',
  },
  {
    w: 'interpret',
    p: '/ɪnˈtɜːprɪt/',
    c: '解释；口译',
    e: 'Different people interpret the poem differently.',
  },
  { w: 'involve', p: '/ɪnˈvɒlv/', c: '涉及；包含', e: 'The job involves a lot of travel.' },
  { w: 'method', p: '/ˈmeθəd/', c: '方法', e: 'This teaching method is highly effective.' },
  { w: 'occur', p: '/əˈkɜː/', c: '发生', e: 'Earthquakes occur frequently in this region.' },
  { w: 'percent', p: '/pəˈsent/', c: '百分比', e: 'Over 70 percent of students passed.' },
  {
    w: 'period',
    p: '/ˈpɪəriəd/',
    c: '时期',
    e: 'The Renaissance was a period of great creativity.',
  },
  { w: 'principle', p: '/ˈprɪnsəpl/', c: '原则', e: 'She sticks to her principles.' },
  { w: 'process', p: '/ˈprəʊses/', c: '过程；加工', e: 'Learning is a gradual process.' },
  { w: 'require', p: '/rɪˈkwaɪə/', c: '要求', e: 'This task requires patience.' },
  { w: 'research', p: '/rɪˈsɜːtʃ/', c: '研究', e: 'Recent research supports this theory.' },
  {
    w: 'respond',
    p: '/rɪˈspɒnd/',
    c: '回应',
    e: 'The government responded quickly to the crisis.',
  },
  { w: 'source', p: '/sɔːs/', c: '来源', e: 'Cite your sources in academic writing.' },
  { w: 'specific', p: '/spəˈsɪfɪk/', c: '具体的；特定的', e: 'Could you be more specific?' },
  { w: 'structure', p: '/ˈstrʌktʃə/', c: '结构', e: 'The essay needs a clearer structure.' },
  { w: 'theory', p: '/ˈθɪəri/', c: '理论', e: "Darwin's theory revolutionised biology." },
  { w: 'vary', p: '/ˈveəri/', c: '变化', e: 'Temperatures vary greatly by season.' },
]

export const READING_Q = [
  {
    q: '1. According to paragraph 1, prospect theory was developed by:',
    opts: ['Kahneman & Tversky', 'Modern economists', 'Football referees', 'Healthcare officials'],
    a: 0,
    exp: '第一段直接指出 Kahneman and Tversky 的 prospect theory。',
  },
  {
    q: "2. 'Loss aversion' means people:",
    opts: [
      'love winning money more than losing it',
      'feel losing $100 more strongly than gaining $100',
      'make fully rational decisions',
      'ignore financial risks',
    ],
    a: 1,
    exp: 'loss aversion = losses loom larger than equivalent gains。',
  },
  {
    q: '3. The football match experiment is mentioned to illustrate:',
    opts: ['referee bias', 'confirmation bias', 'loss aversion', 'rational decisions'],
    a: 1,
    exp: '球迷各执一词 = 倾向于寻找支持自己立场的信息，即 confirmation bias。',
  },
  {
    q: "4. The writer's main purpose is to:",
    opts: [
      'criticize economists',
      'show human thinking deviates from pure logic',
      'promote rationality',
      'describe football culture',
    ],
    a: 1,
    exp: '全文围绕人类系统性偏离逻辑展开。',
  },
]

export const CUES = [
  {
    t: 'Describe a book that had a strong influence on you.',
    p: [
      'what the book was',
      'when and where you read it',
      'what it was about',
      'and explain why it influenced you.',
    ],
  },
  {
    t: 'Describe a time you helped someone.',
    p: ['who you helped', 'what you did', 'how they reacted', 'and explain how you felt.'],
  },
  {
    t: 'Describe a place where you like to study.',
    p: ['where it is', 'how often you go', 'what it looks like', 'and explain why you like it.'],
  },
  {
    t: 'Describe a skill you want to learn in the future.',
    p: [
      'what skill it is',
      'why you want it',
      'how you would learn it',
      'and explain how it would change your life.',
    ],
  },
  {
    t: 'Describe a memorable trip.',
    p: ['where you went', 'who you went with', 'what you did', 'and explain why it was memorable.'],
  },
  {
    t: 'Describe an important goal you set for yourself.',
    p: [
      'what the goal was',
      'why you set it',
      'how you planned to achieve it',
      'and explain whether you succeeded.',
    ],
  },
]
export const DIAG_Q = [
  {
    q: "The company's profits ____ sharply last quarter.",
    opts: ['rose', 'risen', 'raise', 'rising'],
    a: 0,
  },
  {
    q: '____ the rain, the match continued.',
    opts: ['Although', 'Despite', 'However', 'Because'],
    a: 1,
  },
  { q: 'She suggested ____ a meeting.', opts: ['to hold', 'holding', 'hold', 'held'], a: 1 },
  {
    q: 'By 2030, scientists ____ a cure for the disease.',
    opts: ['will find', 'will have found', 'are finding', 'find'],
    a: 1,
  },
  {
    q: 'Neither the students nor the teacher ____ ready.',
    opts: ['are', 'is', 'were', 'be'],
    a: 1,
  },
  { q: 'If I ____ you, I would accept the offer.', opts: ['am', 'was', 'were', 'be'], a: 2 },
  {
    q: 'The report ____ by the team last week.',
    opts: ['was written', 'wrote', 'is written', 'writes'],
    a: 0,
  },
  {
    q: 'He is ____ hardworking ____ his brother.',
    opts: ['so,as', 'as,as', 'more,than', 'very,that'],
    a: 1,
  },
  { q: 'I look forward ____ from you.', opts: ['to hear', 'to hearing', 'hearing', 'hear'], a: 1 },
  { q: 'The number of applicants ____ increased.', opts: ['have', 'has', 'are', 'were'], a: 1 },
]
export const GRAMMAR_Q = [
  {
    q: '选择正确时态：By the time we arrived, the film ____.',
    opts: ['already started', 'had already started', 'has already started', 'starts'],
    a: 1,
    tip: '过去完成时：先发生的动作用 had done',
  },
  {
    q: '____ the difficulties, she never gave up.',
    opts: ['Despite of', 'Despite', 'Although', 'However'],
    a: 1,
    tip: 'despite + 名词；although + 句子',
  },
  {
    q: "I'm accustomed to ____ up early.",
    opts: ['get', 'getting', 'got', 'gets'],
    a: 1,
    tip: 'be accustomed to + doing',
  },
  {
    q: 'The manager demanded that the report ____ on time.',
    opts: ['was submitted', 'be submitted', 'is submitted', 'submitted'],
    a: 1,
    tip: 'demand that + (should) do 虚拟语气',
  },
  {
    q: 'Hardly ____ the office when the phone rang.',
    opts: ['I had left', 'had I left', 'I left', 'did I leave'],
    a: 1,
    tip: 'Hardly + 过去完成时倒装',
  },
  {
    q: "It's high time we ____ action.",
    opts: ['take', 'took', 'taking', 'taken'],
    a: 1,
    tip: "It's high time + 过去式（虚拟）",
  },
  {
    q: 'The teacher, along with students, ____ going.',
    opts: ['are', 'is', 'were', 'be'],
    a: 1,
    tip: '主语单数，along with 不影响主谓',
  },
  {
    q: 'I would rather you ____ tomorrow.',
    opts: ['come', 'came', 'to come', 'coming'],
    a: 1,
    tip: 'would rather + 过去式表现在/将来',
  },
  {
    q: 'Rarely ____ such a beautiful sunset.',
    opts: ['I have seen', 'have I seen', 'I saw', 'did I see'],
    a: 1,
    tip: 'Rarely 置于句首引起倒装',
  },
  {
    q: 'The reason ____ he failed is ____ laziness.',
    opts: ['why,due to', 'why,that', 'for,because', 'that,because'],
    a: 1,
    tip: 'The reason why... is that... 固定句型',
  },
]
export const LISTEN_SCRIPT = `Welcome to the City Language School. My name is Sarah and I'm here to help you enrol in our evening courses. We offer classes in French, Spanish, German, and Japanese. Most courses run twice a week, on Monday and Wednesday evenings, from seven to nine thirty. The fee for a twelve-week course is three hundred and fifty pounds, which includes all course materials. If you enrol before the end of this month, you'll receive a ten percent discount. We also have a special offer: bring a friend and you both get an additional five percent off. Our main campus is on Queen Street, opposite the central library. You can find us by taking the number twelve bus, which stops right outside the building. Our office is open from nine in the morning until six in the evening, Monday to Friday. If you have any questions, feel free to call us on oh two zero, seven nine four six, five eight three two.`

export const LISTEN_Q = [
  {
    q: '1. How often do most evening courses meet?',
    opts: ['Once a week', 'Twice a week', 'Three times a week', 'Daily'],
    a: 1,
  },
  {
    q: '2. What time do classes finish?',
    opts: ['7:00 PM', '8:30 PM', '9:30 PM', '10:00 PM'],
    a: 2,
  },
  {
    q: '3. How much does a 12-week course cost normally?',
    opts: ['£315', '£350', '£385', '£400'],
    a: 1,
  },
  {
    q: '4. What is the discounted price if you enrol early?',
    opts: ['£315', '£350', '£385', '£400'],
    a: 0,
  },
  {
    q: '5. Where is the language school?',
    opts: [
      'Near the bus station',
      'Opposite the central library',
      'Next to the train station',
      'In the city hall',
    ],
    a: 1,
  },
]
export const DICT_SENTENCES = [
  'The company has expanded its operations to over twenty countries.',
  'Climate change poses a significant threat to coastal communities.',
  'Universities should focus on practical skills rather than theory.',
  'Many people believe that technology has improved our quality of life.',
  'The government invested heavily in public transportation last year.',
  'Students who read widely tend to perform better in examinations.',
]
