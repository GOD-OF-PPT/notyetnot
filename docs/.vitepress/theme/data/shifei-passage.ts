export type TokenRole =
  | 'plain'
  | 'shi'
  | 'shi-head'
  | 'fei'
  | 'fei-head'
  | 'bu-fake'
  | 'bu-true'
  | 'copula'
  | 'pronoun'

export interface PassageToken {
  text: string
  role: TokenRole
  pos?: string
  posEn?: string
  tip?: string
  tipEn?: string
}

export interface PassageBlock {
  id: string
  badge: string
  badgeEn: string
  name: string
  nameEn: string
  level: string
  levelEn: string
  polarity: string
  polarityEn: string
  enLine: string
  tokens: PassageToken[]
  summary: string
  summaryEn: string
  extra: string
  extraEn: string
}

/**
 * 人工逐字标注的《明其是非》校正断句原文。
 * 严格区分动词“肯定”、系词“是”、代词“这”
 * 以及开篇伪装之“不”（双非）与结尾真“不”（第 4 级 0）。
 */
export const PASSAGE_BLOCKS: PassageBlock[] = [
  {
    id: '0',
    badge: '题起',
    badgeEn: 'Opening',
    name: '辨明是非之题',
    nameEn: 'Setting the Theme: Affirmation & Negation',
    level: '总起定题',
    levelEn: 'Theme Statement',
    polarity: '±1 议题',
    polarityEn: '±1 Axis',
    enLine: 'To clarify affirmation and negation:',
    tokens: [
      { text: '明其', role: 'plain' },
      { text: '是', role: 'shi', pos: '动', posEn: 'v', tip: '动词：肯定', tipEn: 'Verb: to affirm (+1)' },
      { text: '非', role: 'fei', pos: '动', posEn: 'v', tip: '动词：否定', tipEn: 'Verb: to negate (−1)' },
      { text: '者：', role: 'plain' }
    ],
    summary:
      '“明”即辨明。开篇直接定题：本段要辨析的是心里“肯定（是）”与“否定（非）”这两种判断动作的迷惑，而非给“心是什么”下本体论定义。',
    summaryEn:
      '“Clarify” (明) announces the subject immediately: this passage examines the mental acts of affirming (是) and negating (非), rather than offering an ontological definition of what the mind “is.”',
    extra: '这也是全段必须取读法 B（将“是/非”解作动词）的第三条关键依据。',
    extraEn: 'This opening heading is one of three key arguments for Reading B (treating 是 and 非 as verbs).'
  },
  {
    id: '1',
    badge: '① 四不',
    badgeEn: '① Four Nots',
    name: '开篇四句 · 2×2 动作格子',
    nameEn: 'Opening Four Clauses · 2×2 Act × Object Grid',
    level: '表态楼梯 · 第 2 级（伪装之非）',
    levelEn: 'Staircase · Level 2 (Disguised Negation)',
    polarity: '−1（双非）',
    polarityEn: '−1 (Double Negation)',
    enLine:
      'The mind does not affirm being, does not affirm non-being, does not negate being, and does not negate non-being.',
    tokens: [
      { text: '心', role: 'plain' },
      { text: '不', role: 'bu-fake', pos: '双非', posEn: '2×neg', tip: '外层否定动作，第④块被原文自称为“双非”', tipEn: 'Outer negation, later called “Double Negation” (双非) by Yongjia himself' },
      { text: '是', role: 'shi', pos: '动', posEn: 'v', tip: '动词：肯定', tipEn: 'Verb: affirm (+1)' },
      { text: '有，心', role: 'plain' },
      { text: '不', role: 'bu-fake', pos: '双非', posEn: '2×neg', tip: '外层否定动作（双非）', tipEn: 'Outer negation (Double Negation)' },
      { text: '是', role: 'shi', pos: '动', posEn: 'v', tip: '动词：肯定', tipEn: 'Verb: affirm (+1)' },
      { text: '无，心', role: 'plain' },
      { text: '不', role: 'bu-fake', pos: '双非', posEn: '2×neg', tip: '外层否定动作（双非）', tipEn: 'Outer negation (Double Negation)' },
      { text: '非', role: 'fei', pos: '动', posEn: 'v', tip: '动词：否定', tipEn: 'Verb: negate (−1)' },
      { text: '有，心', role: 'plain' },
      { text: '不', role: 'bu-fake', pos: '双非', posEn: '2×neg', tip: '外层否定动作（双非）', tipEn: 'Outer negation (Double Negation)' },
      { text: '非', role: 'fei', pos: '动', posEn: 'v', tip: '动词：否定', tipEn: 'Verb: negate (−1)' },
      { text: '无。', role: 'plain' }
    ],
    summary:
      '按读法 B「心｜不｜是有」来读：对“有”既不作肯定也不作否定，对“无”亦然。永嘉刻意从读者最信任的遮诠起手式（第 2 级）开篇，先把工具摆上桌，再于后文揭穿这四个“不”仍叫“双非”。',
    summaryEn:
      'Under Reading B (“mind | does not | affirm-being”), the mind neither affirms nor negates being or non-being. Yongjia deliberately starts at Level 2—the apophatic formula readers trust most—only to dismantle it in Block ④ by calling these four “nots” Double Negation (双非).',
    extra: '结构改写了传统中观四句：从按“内容”分，改写成 {是, 非} × {有, 无} 的 2×2“动作 × 对象”格子。',
    extraEn: 'Rewrites the classical Madhyamaka tetralemma from content into a 2×2 Act × Object grid: {Affirm, Negate} × {Being, Non-being}.'
  },
  {
    id: '2',
    badge: '② 两堕',
    badgeEn: '② Two Falls',
    name: '肯定堕是 · 否定堕非',
    nameEn: 'Affirming Falls into Yes · Negating Falls into No',
    level: '表态楼梯 · 第 1 级（诊断病根）',
    levelEn: 'Staircase · Level 1 (Diagnosis)',
    polarity: '+1 / −1',
    polarityEn: '+1 / −1',
    enLine:
      'Affirming being or affirming non-being falls into affirmation; negating being or negating non-being falls into negation.',
    tokens: [
      { text: '是', role: 'shi', pos: '动', posEn: 'v', tip: '肯定有', tipEn: 'Affirm being' },
      { text: '有', role: 'plain' },
      { text: '是', role: 'shi', pos: '动', posEn: 'v', tip: '肯定无（内容是无，动作仍是是）', tipEn: 'Affirm non-being (content is empty, act is still +1)' },
      { text: '无，即堕', role: 'plain' },
      { text: '是', role: 'shi-head', pos: '名', posEn: 'n', tip: '落入肯定一边 (+1)', tipEn: 'Falls into Affirmation (+1)' },
      { text: '；', role: 'plain' },
      { text: '非', role: 'fei', pos: '动', posEn: 'v', tip: '否定有', tipEn: 'Negate being' },
      { text: '有', role: 'plain' },
      { text: '非', role: 'fei', pos: '动', posEn: 'v', tip: '否定无', tipEn: 'Negate non-being' },
      { text: '无，即堕', role: 'plain' },
      { text: '非', role: 'fei-head', pos: '名', posEn: 'n', tip: '落入否定一边 (−1)', tipEn: 'Falls into Negation (−1)' },
      { text: '。', role: 'plain' }
    ],
    summary:
      '关键在“是无”与“非有非无”：说“心本无”只是肯定了无，动作上仍堕是（+1）；把中观第四句“非有非无”当作判断去持有，动作上则堕非（−1）。“堕”字显出判断几乎是自动滑落的。',
    summaryEn:
      'Saying “the mind is empty” still affirms non-being (+1). Even the celebrated fourth Madhyamaka lemma “neither being nor non-being” (非有非无), once held as a judgment, falls into negation (−1). The verb “fall” (堕) highlights how effortlessly the mind slips onto one side.',
    extra: '对应公理 1（只看动作，不看内容）：pol(是无) = +1，pol(非有非无) = −1。',
    extraEn: 'Matches Axiom 1 (polarity depends on the act, not the content): pol(Affirm Non-being) = +1, pol(Negate Both) = −1.'
  },
  {
    id: '3',
    badge: '③ 首次接力',
    badgeEn: '③ 1st Relay',
    name: '只是非，未是是',
    nameEn: 'Merely Negation, Not Yet Affirmation',
    level: '降格 · 第 2 级 → 预告第 3 级',
    levelEn: 'Demotion · Level 2 → Foretelling Level 3',
    polarity: '−1 → 预告 +1',
    polarityEn: '−1 → Foretells +1',
    enLine:
      'Thus, this is merely the negation of affirmation-and-negation, not yet the affirmation of “neither-affirming-nor-negating.”',
    tokens: [
      { text: '如是', role: 'pronoun', pos: '代', posEn: 'pron', tip: '代词：这样、如此', tipEn: 'Pronoun: thus / like this' },
      { text: '，只', role: 'plain' },
      { text: '是', role: 'copula', pos: '系', posEn: 'cop', tip: '系词：仅仅是', tipEn: 'Copula: merely is' },
      { text: '是', role: 'shi', tip: '肯定', tipEn: 'Affirmation' },
      { text: '非', role: 'fei', tip: '否定', tipEn: 'Negation' },
      { text: '之', role: 'plain' },
      { text: '非', role: 'fei-head', pos: '中心词', posEn: 'head', tip: '中心词：属于“非”一边 (−1)', tipEn: 'Head word: belongs to Negation (−1)' },
      { text: '，未', role: 'plain' },
      { text: '是', role: 'copula', pos: '系', posEn: 'cop', tip: '系词：还不是', tipEn: 'Copula: is not yet' },
      { text: '非', role: 'fei' },
      { text: '是', role: 'shi' },
      { text: '非', role: 'fei' },
      { text: '非', role: 'fei' },
      { text: '之', role: 'plain' },
      { text: '是', role: 'shi-head', pos: '中心词', posEn: 'head', tip: '中心词：以“非是非非”为内容的肯定立场 (+1)', tipEn: 'Head word: an affirmative stance (+1) whose content is double negation' },
      { text: '。', role: 'plain' }
    ],
    summary:
      '“只是”“未是”中的“是”都是系词。X 之 Y 以 Y 为中心词：四个“不”仅仅是施加在是非上的否定动作（是非之非，−1），还没有确立起“既否定是、又否定非”的肯定立场（非是非非之是，+1）。',
    summaryEn:
      'In “merely is” (只是) and “is not yet” (未是), 是 is simply the copula. In Chinese “X 之 Y” grammar, Y is the head word: the opening four “nots” remain an act of negation (−1), not yet an explicit affirmative position (+1) proclaiming “neither yes nor no.”',
    extra: '核心原则：内容全是否定，不等于动作是否定——主张“超越是非”，主张本身就是一个“是”。',
    extraEn: 'Key principle: negative content does not make the act negative—asserting “I transcend yes and no” is itself an affirmation (+1).'
  },
  {
    id: '4',
    badge: '④ 两破',
    badgeEn: '④ Two Refutations',
    name: '破是犹非 · 破非即是',
    nameEn: 'Refuting Yes Is Still No · Refuting No Returns to Yes',
    level: '轴上振荡 · 刀靶配对',
    levelEn: 'Oscillation on the Axis · Blade & Target',
    polarity: '−1 ⇄ +1',
    polarityEn: '−1 ⇄ +1',
    enLine:
      'Now using double negation to refute the two affirmations, this refutation negates affirmation and is still negation; again using double negation to refute the two negations, negation refuting negation is precisely affirmation.',
    tokens: [
      { text: '今以双', role: 'plain' },
      { text: '非', role: 'fei', tip: '即不是有、不是无', tipEn: 'Not-affirm-being & not-affirm-non-being' },
      { text: '破两', role: 'plain' },
      { text: '是', role: 'shi', tip: '即是有、是无', tipEn: 'Affirm-being & affirm-non-being' },
      { text: '，', role: 'plain' },
      { text: '是', role: 'pronoun', pos: '代:这', posEn: 'pron:this', tip: '指示代词：这一（破）', tipEn: 'Demonstrative pronoun: this (refutation)' },
      { text: '破', role: 'plain' },
      { text: '非', role: 'fei', pos: '动', posEn: 'v' },
      { text: '是', role: 'shi', pos: '名:肯', posEn: 'n:aff', tip: '动词名物化：肯定这个动作', tipEn: 'Nominalized verb: affirmation (+1)' },
      { text: '，犹', role: 'plain' },
      { text: '是', role: 'copula', pos: '系', posEn: 'cop', tip: '系词：仍然是', tipEn: 'Copula: still is' },
      { text: '非', role: 'fei-head', tip: '结果仍属非 (−1)', tipEn: 'Still falls on the Negation side (−1)' },
      { text: '；又以双', role: 'plain' },
      { text: '非', role: 'fei', tip: '即不非有、不非无', tipEn: 'Not-negate-being & not-negate-non-being' },
      { text: '破两', role: 'plain' },
      { text: '非', role: 'fei', tip: '即非有、非无', tipEn: 'Negate-being & negate-non-being' },
      { text: '，', role: 'plain' },
      { text: '非', role: 'fei' },
      { text: '破', role: 'plain' },
      { text: '非', role: 'fei' },
      { text: '非', role: 'fei' },
      { text: '，即', role: 'plain' },
      { text: '是', role: 'copula', pos: '系', posEn: 'cop', tip: '系词：正好就是', tipEn: 'Copula: precisely is' },
      { text: '是', role: 'shi-head', pos: '名:肯', posEn: 'n:aff', tip: '结果弹回是 (+1)', tipEn: 'Bounces right back to Affirmation (+1)' },
      { text: '。', role: 'plain' }
    ],
    summary:
      '挥刀破靶：以“不是有、不是无”破“是有、是无”，推翻肯定自己成了否定（(−1)×(+1)=−1）；以“不非有、不非无”破“非有、非无”，否定的否定又落回肯定（(−1)×(−1)=+1）。两破合持即凝成第 3 级立场。',
    summaryEn:
      'Swinging the blade at the targets: refuting the two affirmations lands in negation ((−1)×(+1) = −1); refuting the two negations flips back into affirmation ((−1)×(−1) = +1). Holding both refutations together crystallizes into the Level 3 stance.',
    extra: '七字三“是”辨析：「是(代:这一)破非是(名:肯定)，犹是(系:仍然是)非」；「即是(系)是(肯定)」。',
    extraEn: 'Three roles of 是 in seven characters: 是 (this) refutes by negating 是 (affirmation), still 是 (is) negation; and 即是 (precisely is) 是 (affirmation).'
  },
  {
    id: '5',
    badge: '⑤ 二次接力',
    badgeEn: '⑤ 2nd Relay',
    name: '只是是，未是不',
    nameEn: 'Merely Affirmation, Not Yet Non-Arising',
    level: '接力 · 第 3 级 ┄→ 第 4 级',
    levelEn: 'Relay · Level 3 ┄→ Level 4',
    polarity: '+1 ┄→ 0 ∉ S',
    polarityEn: '+1 ┄→ 0 ∉ S',
    enLine:
      'Thus, this is merely the affirmation of “neither-affirming-nor-negating,” not yet neither negating nor straining not to negate, neither affirming nor straining not to affirm.',
    tokens: [
      { text: '如是', role: 'pronoun', pos: '代', posEn: 'pron', tip: '代词：如此', tipEn: 'Pronoun: thus' },
      { text: '，只', role: 'plain' },
      { text: '是', role: 'copula', pos: '系', posEn: 'cop', tip: '系词：仅仅是', tipEn: 'Copula: merely is' },
      { text: '非', role: 'fei' },
      { text: '是', role: 'shi' },
      { text: '非', role: 'fei' },
      { text: '非', role: 'fei' },
      { text: '之', role: 'plain' },
      { text: '是', role: 'shi-head', pos: '中心词', posEn: 'head', tip: '第 3 级立场照样被降格 (+1)', tipEn: 'Level 3 stance is equally demoted (+1)' },
      { text: '，未', role: 'plain' },
      { text: '是', role: 'copula', pos: '系', posEn: 'cop', tip: '系词：还不是（只指方向，不下定义）', tipEn: 'Copula: is not yet (points without defining)' },
      { text: '不', role: 'bu-true', pos: '○', posEn: '○', tip: '第 4 级真“不”：不起否定', tipEn: 'Level 4 true non-arising: no negating arises' },
      { text: '非', role: 'fei' },
      { text: '不', role: 'bu-true', pos: '○', posEn: '○', tip: '也不刻意憋着不否定', tipEn: 'Nor forcing oneself not to negate' },
      { text: '不', role: 'bu-true', pos: '○', posEn: '○' },
      { text: '非', role: 'fei' },
      { text: '、', role: 'plain' },
      { text: '不', role: 'bu-true', pos: '○', posEn: '○', tip: '第 4 级真“不”：不起肯定', tipEn: 'Level 4 true non-arising: no affirming arises' },
      { text: '是', role: 'shi' },
      { text: '不', role: 'bu-true', pos: '○', posEn: '○', tip: '也不刻意憋着不肯定', tipEn: 'Nor forcing oneself not to affirm' },
      { text: '不', role: 'bu-true', pos: '○', posEn: '○' },
      { text: '是', role: 'shi' },
      { text: '。', role: 'plain' }
    ],
    summary:
      '与第 ③ 块形成接力：上句的“未是”成了这句的“只是”，第 3 级照样被降格。后半句六个“不”才是真正的第 4 级——不是忍住不表态，而是如镜照花，连“不表态”的那股劲都没有。',
    summaryEn:
      'Directly relays from Block ③: what was “not yet” now becomes “merely.” Even Level 3 is demoted. The six “nots” (不) here point to Level 4—not holding back judgment by effort, but like a mirror reflecting a flower without even the effort of refraining.',
    extra: '定理 5 证明：这里的“不”绝不能再当乘以 −1 来算，否则要求同值兼为 ±1，在 S 中无解。',
    extraEn: 'Theorem 5 proves that these six “nots” cannot be multiplication by −1, which would demand a value equal to both +1 and −1 simultaneously.'
  },
  {
    id: '6',
    badge: '⑥ 收尾',
    badgeEn: '⑥ Closing',
    name: '神清虑静 · 细而研之',
    nameEn: 'Clear Spirit, Quiet Mind · Examine It Closely',
    level: '全篇唯一给出的方法',
    levelEn: 'The Only Method Offered',
    polarity: '静观而非推理',
    polarityEn: 'Quiet Observation',
    enLine:
      'The delusion of affirmation and negation is continuous and subtle, hard to perceive; with a clear spirit and quiet mind, examine it closely.',
    tokens: [
      { text: '是', role: 'shi' },
      { text: '非', role: 'fei' },
      { text: '之惑，绵微难见，神清虑静，细而研之。', role: 'plain' }
    ],
    summary:
      '“绵”是连绵振荡，“微”是越到高处越难自察。全段最后不给公式，只交代唯一读法：像浑水不去搅动般令心静下来，在心里刚冒出“对”或“不对”的刹那，亲眼看见它。',
    summaryEn:
      '“Continuous” (绵) is endless oscillation; “subtle” (微) is how invisible higher stances become. Yongjia closes with no doctrinal formula—only one method: let the mind settle like muddy water left unstirred, and witness each stance the moment it arises.',
    extra: '全段以“细而研之”为中文站名；英文域名与站名“notnotyes”则直取第 ⑤ 块收束三字“不不是”——不作肯定，亦不刻意憋着“不肯定”。',
    extraEn: '“Examine It Closely” (细而研之) names the Chinese site, while notnotyes comes directly from Block ⑤’s closing phrase 不不是—neither affirming nor straining “not to affirm.”'
  }
]

export const MISPUNCT_SEGMENTS = [
  { text: '明其是非者：心不是有，心不是无，心不非有，心不非无。是有是无，即堕是；非有非无，即堕非。', bad: false },
  { text: '如是只是。是非之非。', bad: true },
  { text: '未是非是。非非之是。', bad: true },
  { text: '今以双非破两是，', bad: false },
  { text: '是破非是。犹是非', bad: true },
  { text: '；又以双非破两非，非破非非，即是是。', bad: false },
  { text: '如是只是非是。非非之是未是。不非不不非', bad: true },
  { text: '、不是不不是。是非之惑，绵微难见，神清虑静，细而研之。', bad: false }
]
