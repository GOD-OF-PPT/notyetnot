<script setup lang="ts">
import { ref, computed } from 'vue'
import { useData } from 'vitepress'

interface SceneStep {
  id: number
  label: string
  labelEn: string
  level: 1 | 2 | 3 | 4
  orig: string
  pol: string
  polEn: string
  hit: string[]
  hitTone: 'shi' | 'fei' | 'none'
  narration: string
  narrationEn: string
}

const SCENES: SceneStep[] = [
  {
    id: 0,
    label: '1. 四人争论',
    labelEn: '1. Four Debaters',
    level: 1,
    orig: '是有是无，即堕是；非有非无，即堕非',
    pol: '第 1 级 · ±1',
    polEn: 'Level 1 · ±1',
    hit: ['a', 'b'],
    hitTone: 'shi',
    narration:
      '甲说“心是有”，乙说“心是空”（两人都在肯定，堕是）；丙说“心不是有”，丁说“心不是空”（两人都在否定，堕非）。你站出来，想当一位超然的裁判。',
    narrationEn:
      'Four people argue over the mind: A affirms being and B affirms emptiness (falling into affirmation, +1); C negates being and D negates emptiness (falling into negation, −1). You step forward aiming to be an impartial referee.'
  },
  {
    id: 1,
    label: '2. 挨个说不对',
    labelEn: '2. Say “Wrong”',
    level: 2,
    orig: '如是，只是是非之非',
    pol: '第 2 级 · −1',
    polEn: 'Level 2 · −1',
    hit: ['a', 'b', 'c', 'd'],
    hitTone: 'fei',
    narration:
      '你走上前，用四个“不”挨个对四个人说“不对”。你以为自己在场外评判，动作上却落在了否定（−1）这一边。',
    narrationEn:
      'You tell each of them “Wrong!” using the four “nots.” Thinking you stand outside the dispute, your act lands squarely on the Negation side (−1).'
  },
  {
    id: 2,
    label: '3. 破甲乙（犹非）',
    labelEn: '3. Refute A & B (−1)',
    level: 2,
    orig: '今以双非破两是，是破非是，犹是非',
    pol: '仍在第 2 级 · −1',
    polEn: 'Still Level 2 · −1',
    hit: ['a', 'b'],
    hitTone: 'fei',
    narration:
      '你对甲、乙说：“你们肯定有、肯定空，都不对。”推翻肯定，你自己成了否定（−1）。',
    narrationEn:
      'You turn to A and B: “Your affirmations of being and emptiness are wrong.” Overturning affirmation leaves you standing in negation (−1).'
  },
  {
    id: 3,
    label: '4. 破丙丁（即是）',
    labelEn: '4. Refute C & D (+1)',
    level: 2,
    orig: '又以双非破两非，非破非非，即是是',
    pol: '来回摆动 · +1',
    polEn: 'Swinging · +1',
    hit: ['c', 'd'],
    hitTone: 'shi',
    narration:
      '你转头对丙、丁说：“你们否定有、否定空，也不对。”推翻否定，否定的否定让你自己又弹回了肯定（+1）。',
    narrationEn:
      'You turn to C and D: “Your negations are wrong too.” Overturning negation—the negation of negation—flips you right back into affirmation (+1).'
  },
  {
    id: 4,
    label: '5. 宣布全不对',
    labelEn: '5. Declare All Wrong',
    level: 3,
    orig: '如是，只是非是非非之是',
    pol: '第 3 级 · +1',
    polEn: 'Level 3 · +1',
    hit: ['a', 'b', 'c', 'd'],
    hitTone: 'shi',
    narration:
      '你站上高台总结：“我的立场是，你们四个都不对！”话音刚落，提出这个主张本身又是一次肯定（+1）。裁判始终没有出场。',
    narrationEn:
      'You climb the podium and proclaim: “My position is that all four of you are wrong!” The very act of proclaiming a position is an affirmation (+1). The referee never left the court.'
  },
  {
    id: 5,
    label: '6. 不起裁判念',
    labelEn: '6. No Referee Urge',
    level: 4,
    orig: '未是不非不不非、不是不不是',
    pol: '虚线第 4 级 · 0',
    polEn: 'Dashed Level 4 · 0',
    hit: [],
    hitTone: 'none',
    narration:
      '根本没起当裁判的念头，也不必用力憋着“别去评价”。就像失眠时不再命令自己“快睡着”，心静下来，睡意自己就来了。',
    narrationEn:
      'No urge to be a referee ever arises—nor any strain to suppress judging. Like insomnia dissolving once you stop commanding yourself to sleep, the mind simply grows quiet.'
  }
]

const DEBATERS = [
  { id: 'a', name: '甲', nameEn: 'A', line: '“心是有”', lineEn: '“Mind is being”', tag: '肯定有 (+1)', tagEn: 'Affirm (+1)' },
  { id: 'b', name: '乙', nameEn: 'B', line: '“心是空”', lineEn: '“Mind is empty”', tag: '肯定无 (+1)', tagEn: 'Affirm (+1)' },
  { id: 'c', name: '丙', nameEn: 'C', line: '“心不是有”', lineEn: '“Not being”', tag: '否定有 (−1)', tagEn: 'Negate (−1)' },
  { id: 'd', name: '丁', nameEn: 'D', line: '“心不是空”', lineEn: '“Not empty”', tag: '否定无 (−1)', tagEn: 'Negate (−1)' }
]

const { lang } = useData()
const isEn = computed(() => lang.value.startsWith('en'))
const current = ref<number>(0)
const scene = computed(() => SCENES[current.value])
</script>

<template>
  <div class="ref-box" :aria-label="isEn ? 'Four Debaters and the Referee interactive scene' : '四人争论与裁判入场交互情景'">
    <div class="ref-head">
      <strong>{{ isEn ? 'Interactive Scene: The Referee Is on the Court Too' : '情景推演：裁判也在场上' }}</strong>
      <span class="ref-tier" :class="'lv-' + scene.level">{{ isEn ? scene.polEn : scene.pol }}</span>
    </div>

    <div class="ref-debaters">
      <div
        v-for="d in DEBATERS"
        :key="d.id"
        class="ref-debater"
        :class="{
          'hit-shi': scene.hit.includes(d.id) && scene.hitTone === 'shi',
          'hit-fei': scene.hit.includes(d.id) && scene.hitTone === 'fei'
        }"
      >
        <div class="rd-name">{{ isEn ? d.nameEn : d.name }}</div>
        <div class="rd-line">{{ isEn ? d.lineEn : d.line }}</div>
        <div class="rd-tag">{{ isEn ? d.tagEn : d.tag }}</div>
      </div>
    </div>

    <div class="ref-stage" :class="{ 'is-lv4': scene.level === 4 }" aria-live="polite">
      <div class="rs-orig">{{ scene.orig }}</div>
      <p class="rs-text">{{ isEn ? scene.narrationEn : scene.narration }}</p>
    </div>

    <div class="ref-steps" role="tablist">
      <button
        v-for="s in SCENES"
        :key="s.id"
        type="button"
        class="nyn-pill"
        :class="{ active: current === s.id }"
        @click="current = s.id"
      >
        {{ isEn ? s.labelEn : s.label }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.ref-box {
  background: var(--nyn-surface);
  border: 1px solid var(--nyn-hair);
  border-radius: 8px;
  padding: 22px 24px;
  margin: 24px 0;
}

.ref-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.ref-tier {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  padding: 2px 10px;
  border-radius: 999px;
  background: var(--nyn-bg);
  border: 1px solid var(--nyn-hair-strong);
  color: var(--nyn-muted);
}

.ref-tier.lv-4 {
  border-style: dashed;
  color: var(--nyn-bu);
}

.ref-debaters {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 16px;
}

.ref-debater {
  background: var(--nyn-bg);
  border: 1.5px solid var(--nyn-hair);
  border-radius: 6px;
  padding: 12px 10px;
  text-align: center;
  transition: border-color 0.18s ease, background-color 0.18s ease;
}

.ref-debater.hit-shi {
  border-color: var(--nyn-shi);
  background: var(--nyn-shi-bg);
}

.ref-debater.hit-fei {
  border-color: var(--nyn-fei);
  background: var(--nyn-fei-bg);
}

.rd-name {
  font-weight: 700;
  font-size: 15px;
}

.rd-line {
  font-size: 13px;
  margin-top: 2px;
  color: var(--nyn-ink);
}

.rd-tag {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  color: var(--nyn-faint);
  margin-top: 4px;
}

.ref-stage {
  background: var(--nyn-bg);
  border-left: 3px solid var(--nyn-shi);
  border-radius: 0 6px 6px 0;
  padding: 16px 18px;
  margin-bottom: 16px;
}

.ref-stage.is-lv4 {
  border-left: 3px dashed var(--nyn-bu);
}

.rs-orig {
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
  color: var(--nyn-muted);
  margin-bottom: 6px;
}

.rs-text {
  margin: 0;
  font-size: 15px;
  line-height: 1.9;
  color: var(--nyn-ink);
}

.ref-steps {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

@media (max-width: 640px) {
  .ref-debaters {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
