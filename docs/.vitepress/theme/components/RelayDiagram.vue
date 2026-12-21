<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

const { lang } = useData()
const isEn = computed(() => lang.value.startsWith('en'))
</script>

<template>
  <div class="relay-wrap" :aria-label="isEn ? 'Relay structure between Block 3 and Block 5' : '第③块与第⑤块只是未是接力结构'">
    <template v-if="!isEn">
      <div class="relay-row">
        <span class="rl-num">③</span>
        <div class="rl-pair">
          <span class="rl-clause">只是 <strong class="nyn-fei">是非之非</strong>，</span>
          <span class="rl-clause">未是 <strong class="nyn-shi">非是非非之是</strong></span>
        </div>
      </div>

      <div class="relay-bridge">
        <span class="rl-arrow">↓</span>
        <span>④ 两破（破是犹非、破非即是）说明怎么走到这里</span>
      </div>

      <div class="relay-row">
        <span class="rl-num">⑤</span>
        <div class="rl-pair">
          <span class="rl-clause">只是 <strong class="nyn-shi">非是非非之是</strong>，</span>
          <span class="rl-clause">未是 <strong class="nyn-bu-true">不非不不非、不是不不是</strong></span>
        </div>
      </div>

      <div class="relay-chain">
        <span class="rl-ch-label">中心词接力：</span>
        <span class="rl-ch-item nyn-fei">非</span>
        <span class="rl-ch-arr">→</span>
        <span class="rl-ch-item nyn-shi">是</span>
        <span class="rl-ch-arr">→</span>
        <span class="rl-ch-item nyn-bu-true">不</span>
      </div>
    </template>

    <template v-else>
      <div class="relay-row">
        <span class="rl-num">③</span>
        <div class="rl-pair">
          <span class="rl-clause">Merely <strong class="nyn-fei">Negation of Yes/No (是非之非)</strong>,</span>
          <span class="rl-clause">not yet <strong class="nyn-shi">Affirmation of Neither (非是非非之是)</strong></span>
        </div>
      </div>

      <div class="relay-bridge">
        <span class="rl-arrow">↓</span>
        <span>④ Two Refutations show how one swings from ③ to ⑤</span>
      </div>

      <div class="relay-row">
        <span class="rl-num">⑤</span>
        <div class="rl-pair">
          <span class="rl-clause">Merely <strong class="nyn-shi">Affirmation of Neither (非是非非之是)</strong>,</span>
          <span class="rl-clause">not yet <strong class="nyn-bu-true">Non-arising (不非不不非、不是不不是)</strong></span>
        </div>
      </div>

      <div class="relay-chain">
        <span class="rl-ch-label">Head-word relay:</span>
        <span class="rl-ch-item nyn-fei">Negation (非)</span>
        <span class="rl-ch-arr">→</span>
        <span class="rl-ch-item nyn-shi">Affirmation (是)</span>
        <span class="rl-ch-arr">→</span>
        <span class="rl-ch-item nyn-bu-true">Non-arising (不)</span>
      </div>
    </template>
  </div>
</template>

<style scoped>
.relay-wrap {
  margin: 18px 0 24px;
  padding: 18px 16px;
  background: var(--nyn-surface);
  border: 1px solid var(--nyn-hair);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.relay-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 10px 12px;
  background: var(--nyn-bg);
  border: 1px solid var(--nyn-hair);
  border-radius: 6px;
}

.rl-num {
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  font-weight: 700;
  color: var(--nyn-faint);
  flex-shrink: 0;
}

.rl-pair {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px 6px;
  font-size: 15px;
  line-height: 1.8;
}

.relay-bridge {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 12.5px;
  color: var(--nyn-muted);
  padding: 2px 4px;
  text-align: center;
}

.rl-arrow {
  font-family: var(--vp-font-family-mono);
  font-weight: 700;
  color: var(--nyn-accent);
}

.relay-chain {
  margin-top: 4px;
  padding-top: 10px;
  border-top: 1px dashed var(--nyn-hair-strong);
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 4px 6px;
  font-size: 13.5px;
  color: var(--nyn-muted);
}

.rl-ch-label,
.rl-ch-item {
  white-space: nowrap;
}

.rl-ch-arr {
  color: var(--nyn-faint);
  font-family: var(--vp-font-family-mono);
}

@media (max-width: 420px) {
  .relay-wrap {
    padding: 14px 12px;
  }
  .rl-pair {
    font-size: 14px;
  }
}
</style>
