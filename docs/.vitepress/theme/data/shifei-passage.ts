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
  tip?: string
}

export interface PassageBlock {
  id: string
  badge: string
  name: string
  level: string
  polarity: string
  tokens: PassageToken[]
  summary: string
  extra: string
}

/**
 * 人工逐字标注的《明其是非》校正断句原文。
 * 严禁使用正则批量着色：须精确区分动词“肯定”、系词“是”、代词“这”
 * 以及开篇伪装之“不”（双非）与结尾真“不”（第 4 级 0）。
 */
export const PASSAGE_BLOCKS: PassageBlock[] = [
  {
    id: '0',
    badge: '题起',
    name: '辨明是非之题',
    level: '总起定题',
    polarity: '±1 议题',
    tokens: [
      { text: '明其', role: 'plain' },
      { text: '是', role: 'shi', pos: '动', tip: '动词：肯定' },
      { text: '非', role: 'fei', pos: '动', tip: '动词：否定' },
      { text: '者：', role: 'plain' }
    ],
    summary:
      '“明”即辨明。开篇直接定题：本段要辨析的是心里“肯定（是）”与“否定（非）”这两种判断动作的迷惑，而非给“心是什么”下本体论定义。',
    extra: '这也是全段必须取读法 B（将“是/非”解作动词）的第三条关键依据。'
  },
  {
    id: '1',
    badge: '① 四不',
    name: '开篇四句 · 2×2 动作格子',
    level: '表态楼梯 · 第 2 级（伪装之非）',
    polarity: '−1（双非）',
    tokens: [
      { text: '心', role: 'plain' },
      { text: '不', role: 'bu-fake', pos: '双非', tip: '外层否定动作，第④块被原文自称为“双非”' },
      { text: '是', role: 'shi', pos: '动', tip: '动词：肯定' },
      { text: '有，心', role: 'plain' },
      { text: '不', role: 'bu-fake', pos: '双非', tip: '外层否定动作（双非）' },
      { text: '是', role: 'shi', pos: '动', tip: '动词：肯定' },
      { text: '无，心', role: 'plain' },
      { text: '不', role: 'bu-fake', pos: '双非', tip: '外层否定动作（双非）' },
      { text: '非', role: 'fei', pos: '动', tip: '动词：否定' },
      { text: '有，心', role: 'plain' },
      { text: '不', role: 'bu-fake', pos: '双非', tip: '外层否定动作（双非）' },
      { text: '非', role: 'fei', pos: '动', tip: '动词：否定' },
      { text: '无。', role: 'plain' }
    ],
    summary:
      '按读法 B「心｜不｜是有」来读：对“有”既不作肯定也不作否定，对“无”亦然。永嘉刻意从读者最信任的遮诠起手式（第 2 级）开篇，先把工具摆上桌，再于后文揭穿这四个“不”仍叫“双非”。',
    extra: '结构改写了传统中观四句：从按“内容”分，改写成 {是, 非} × {有, 无} 的 2×2“动作 × 对象”格子。'
  },
  {
    id: '2',
    badge: '② 两堕',
    name: '肯定堕是 · 否定堕非',
    level: '表态楼梯 · 第 1 级（诊断病根）',
    polarity: '+1 / −1',
    tokens: [
      { text: '是', role: 'shi', pos: '动', tip: '肯定有' },
      { text: '有', role: 'plain' },
      { text: '是', role: 'shi', pos: '动', tip: '肯定无（内容是无，动作仍是是）' },
      { text: '无，即堕', role: 'plain' },
      { text: '是', role: 'shi-head', pos: '名', tip: '落入肯定一边 (+1)' },
      { text: '；', role: 'plain' },
      { text: '非', role: 'fei', pos: '动', tip: '否定有' },
      { text: '有', role: 'plain' },
      { text: '非', role: 'fei', pos: '动', tip: '否定无' },
      { text: '无，即堕', role: 'plain' },
      { text: '非', role: 'fei-head', pos: '名', tip: '落入否定一边 (−1)' },
      { text: '。', role: 'plain' }
    ],
    summary:
      '关键在“是无”与“非有非无”：说“心本无”只是肯定了无，动作上仍堕是（+1）；把中观第四句“非有非无”当作判断去持有，动作上则堕非（−1）。“堕”字显出判断几乎是自动滑落的。',
    extra: '对应公理 1（只看动作，不看内容）：pol(是无) = +1，pol(非有非无) = −1。'
  },
  {
    id: '3',
    badge: '③ 首次只是／未是',
    name: '只是非，未是是',
    level: '降格 · 第 2 级 → 预告第 3 级',
    polarity: '−1 → 预告 +1',
    tokens: [
      { text: '如是', role: 'pronoun', pos: '代', tip: '代词：这样、如此' },
      { text: '，只', role: 'plain' },
      { text: '是', role: 'copula', pos: '系', tip: '系词：仅仅是' },
      { text: '是', role: 'shi', tip: '肯定' },
      { text: '非', role: 'fei', tip: '否定' },
      { text: '之', role: 'plain' },
      { text: '非', role: 'fei-head', pos: '中心词', tip: '中心词：属于“非”一边 (−1)' },
      { text: '，未', role: 'plain' },
      { text: '是', role: 'copula', pos: '系', tip: '系词：还不是' },
      { text: '非', role: 'fei' },
      { text: '是', role: 'shi' },
      { text: '非', role: 'fei' },
      { text: '非', role: 'fei' },
      { text: '之', role: 'plain' },
      { text: '是', role: 'shi-head', pos: '中心词', tip: '中心词：以“非是非非”为内容的肯定立场 (+1)' },
      { text: '。', role: 'plain' }
    ],
    summary:
      '“只是”“未是”中的“是”都是系词。X 之 Y 以 Y 为中心词：四个“不”仅仅是施加在是非上的否定动作（是非之非，−1），还没有确立起“既否定是、又否定非”的肯定立场（非是非非之是，+1）。',
    extra: '核心原则：内容全是否定，不等于动作是否定——主张“超越是非”，主张本身就是一个“是”。'
  },
  {
    id: '4',
    badge: '④ 两破',
    name: '破是犹非 · 破非即是',
    level: '轴上振荡 · 刀靶配对',
    polarity: '−1 ⇄ +1',
    tokens: [
      { text: '今以双', role: 'plain' },
      { text: '非', role: 'fei', tip: '即不是有、不是无' },
      { text: '破两', role: 'plain' },
      { text: '是', role: 'shi', tip: '即是有、是无' },
      { text: '，', role: 'plain' },
      { text: '是', role: 'pronoun', pos: '代:这', tip: '指示代词：这一（破）' },
      { text: '破', role: 'plain' },
      { text: '非', role: 'fei', pos: '动' },
      { text: '是', role: 'shi', pos: '名:肯', tip: '动词名物化：肯定这个动作' },
      { text: '，犹', role: 'plain' },
      { text: '是', role: 'copula', pos: '系', tip: '系词：仍然是' },
      { text: '非', role: 'fei-head', tip: '结果仍属非 (−1)' },
      { text: '；又以双', role: 'plain' },
      { text: '非', role: 'fei', tip: '即不非有、不非无' },
      { text: '破两', role: 'plain' },
      { text: '非', role: 'fei', tip: '即非有、非无' },
      { text: '，', role: 'plain' },
      { text: '非', role: 'fei' },
      { text: '破', role: 'plain' },
      { text: '非', role: 'fei' },
      { text: '非', role: 'fei' },
      { text: '，即', role: 'plain' },
      { text: '是', role: 'copula', pos: '系', tip: '系词：正好就是' },
      { text: '是', role: 'shi-head', pos: '名:肯', tip: '结果弹回是 (+1)' },
      { text: '。', role: 'plain' }
    ],
    summary:
      '挥刀破靶：以“不是有、不是无”破“是有、是无”，推翻肯定自己成了否定（(−1)×(+1)=−1）；以“不非有、不非无”破“非有、非无”，否定的否定又落回肯定（(−1)×(−1)=+1）。两破合持即凝成第 3 级立场。',
    extra: '七字三“是”辨析：「是(代:这一)破非是(名:肯定)，犹是(系:仍然是)非」；「即是(系)是(肯定)」。'
  },
  {
    id: '5',
    badge: '⑤ 二次只是／未是',
    name: '只是是，未是不',
    level: '接力 · 第 3 级 ┄→ 第 4 级',
    polarity: '+1 ┄→ 0 ∉ S',
    tokens: [
      { text: '如是', role: 'pronoun', pos: '代', tip: '代词：如此' },
      { text: '，只', role: 'plain' },
      { text: '是', role: 'copula', pos: '系', tip: '系词：仅仅是' },
      { text: '非', role: 'fei' },
      { text: '是', role: 'shi' },
      { text: '非', role: 'fei' },
      { text: '非', role: 'fei' },
      { text: '之', role: 'plain' },
      { text: '是', role: 'shi-head', pos: '中心词', tip: '第 3 级立场照样被降格 (+1)' },
      { text: '，未', role: 'plain' },
      { text: '是', role: 'copula', pos: '系', tip: '系词：还不是（只指方向，不下定义）' },
      { text: '不', role: 'bu-true', pos: '○', tip: '第 4 级真“不”：不起否定' },
      { text: '非', role: 'fei' },
      { text: '不', role: 'bu-true', pos: '○', tip: '也不刻意憋着不否定' },
      { text: '不', role: 'bu-true', pos: '○' },
      { text: '非', role: 'fei' },
      { text: '、', role: 'plain' },
      { text: '不', role: 'bu-true', pos: '○', tip: '第 4 级真“不”：不起肯定' },
      { text: '是', role: 'shi' },
      { text: '不', role: 'bu-true', pos: '○', tip: '也不刻意憋着不肯定' },
      { text: '不', role: 'bu-true', pos: '○' },
      { text: '是', role: 'shi' },
      { text: '。', role: 'plain' }
    ],
    summary:
      '与第 ③ 块形成接力：上句的“未是”成了这句的“只是”，第 3 级照样被降格。后半句六个“不”才是真正的第 4 级——不是忍住不表态，而是如镜照花，连“不表态”的那股劲都没有。',
    extra: '定理 5 证明：这里的“不”绝不能再当乘以 −1 来算，否则要求同值兼为 ±1，在 S 中无解。'
  },
  {
    id: '6',
    badge: '⑥ 收尾',
    name: '神清虑静 · 细而研之',
    level: '全篇唯一给出的方法',
    polarity: '静观而非推理',
    tokens: [
      { text: '是', role: 'shi' },
      { text: '非', role: 'fei' },
      { text: '之惑，绵微难见，神清虑静，细而研之。', role: 'plain' }
    ],
    summary:
      '“绵”是连绵振荡，“微”是越到高处越难自察。全段最后不给公式，只交代唯一读法：像浑水不去搅动般令心静下来，在心里刚冒出“对”或“不对”的刹那，亲眼看见它。',
    extra: '本站名「细而研之」正取自此末句；英文名 notyetnot 取自贯穿两级的“未是”。'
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
