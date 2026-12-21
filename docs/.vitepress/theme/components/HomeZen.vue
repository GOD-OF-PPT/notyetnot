<script setup lang="ts">
import ShiFeiText from './ShiFeiText.vue'
import MirrorAxisDemo from './MirrorAxisDemo.vue'
</script>

<template>
  <div class="zen-home">
    <!-- 第一屏：静默开题（方案二禅境留白） -->
    <section class="zen-opening">
      <div class="zen-kicker">YONGJIA XUANJUE · NOT YET NOT</div>
      <h1 class="zen-epigraph">
        是非之惑，绵微难见；<br />
        神清虑静，细而研之。
      </h1>
      <p class="zen-sub">
        永嘉玄觉《禅宗永嘉集》“明其是非”段精读<br />
        <span class="zen-formula">
          <span class="zf-part">not yet not（未是不）</span><span class="zf-sep">：</span><span class="zf-part">只是非，未是是；只是是，未是不</span>
        </span>
      </p>
      <div class="zen-hero-links" aria-label="快捷阅读入口">
        <a href="/quick" class="zen-cta primary">五分钟读懂</a>
        <a href="/close-reading" class="zen-cta">逐句精读</a>
        <a href="/proof" class="zen-cta">数学证明</a>
      </div>
      <div class="zen-breath" aria-hidden="true"></div>
    </section>

    <!-- 01 原文静读 -->
    <section class="zen-section">
      <div class="zen-eyebrow">
        <span>01 · 原文静读（点击任一分块展开轻注）</span>
        <span>校正断句 · 词性着色</span>
      </div>
      <ShiFeiText />
    </section>

    <!-- 02 水平极性轴与虚空心镜 -->
    <section class="zen-section">
      <div class="zen-eyebrow">
        <span>02 · 极性轴与虚空心镜（亲手试到 0）</span>
        <span>S = {−1, +1} · 0 ∉ S</span>
      </div>
      <MirrorAxisDemo />
      <p class="zen-section-hint">
        想看完整的 <strong>Z₂ 状态转移机、实时振荡波形与五条数学定理</strong>？前往
        <a href="/proof">图解与数学证明 →</a>
      </p>
    </section>

    <!-- 03 表态楼梯 -->
    <section class="zen-section">
      <div class="zen-eyebrow">
        <span>03 · 表态楼梯</span>
        <span>无论表的是什么态，表态本身都是表态</span>
      </div>
      <ol class="zen-ladder">
        <li>
          <span class="zl-idx">01</span>
          <div class="zl-body">
            <div class="zl-quote">“心是有。”“心是空。”</div>
            <div class="zl-orig">是有是无，即堕是；非有非无，即堕非</div>
          </div>
          <span class="zl-pol">±1</span>
        </li>
        <li>
          <span class="zl-idx">02</span>
          <div class="zl-body">
            <div class="zl-quote">“心不是有，也不是空。”</div>
            <div class="zl-orig">如是，只是<strong>是非之非</strong>（仍是否定动作）</div>
          </div>
          <span class="zl-pol is-fei">−1</span>
        </li>
        <li>
          <span class="zl-idx">03</span>
          <div class="zl-body">
            <div class="zl-quote">“我的立场是：既不肯定，也不否定。”</div>
            <div class="zl-orig">如是，只是<strong>非是非非之是</strong>（更高级的肯定）</div>
          </div>
          <span class="zl-pol is-shi">+1</span>
        </li>
        <li class="level-4">
          <span class="zl-idx">04</span>
          <div class="zl-body">
            <div class="zl-quote">心里根本不起表态，如镜照花，不评美丑</div>
            <div class="zl-orig">未是<strong>不非不不非、不是不不是</strong>（只指方向，不可说）</div>
          </div>
          <span class="zl-pol is-bu">0 ∉ S</span>
        </li>
      </ol>
    </section>

    <!-- 04 三条阅读路径 + 延伸栏目 -->
    <section class="zen-section">
      <div class="zen-eyebrow">
        <span>04 · 择径而入</span>
        <span>按此刻心境选一条路</span>
      </div>
      <div class="zen-paths">
        <a href="/quick" class="zen-path-row">
          <span class="zp-name">五分钟读懂</span>
          <span class="zp-desc">
            放下符号与术语，借四级“表态楼梯”、失眠比方与裁判故事，直见本意。
            <small>/quick · 推荐新读者</small>
          </span>
          <span class="zp-arrow">→</span>
        </a>
        <a href="/close-reading" class="zen-path-row">
          <span class="zp-name">逐句精读</span>
          <span class="zp-desc">
            从“心｜不｜是有”的断法切入，辨析七字三“是”词性，交互体验四不↔两堕配对连线。
            <small>/close-reading · 训诂深研</small>
          </span>
          <span class="zp-arrow">→</span>
        </a>
        <a href="/proof" class="zen-path-row">
          <span class="zp-name">数学证明</span>
          <span class="zp-desc">
            表态流程图、Z₂ 状态转移机实验室与闭合、振荡、不可达、不可说五条定理。
            <small>/proof · 理性推演</small>
          </span>
          <span class="zp-arrow">→</span>
        </a>
      </div>

      <div class="zen-sub-links">
        <a href="/qa">问答补遗（Q1–Q4）</a>
        <span aria-hidden="true">·</span>
        <a href="/remember">记住它（口诀与填空练习）</a>
        <span aria-hidden="true">·</span>
        <a href="/about">关于与术语表</a>
      </div>
    </section>

    <!-- 一句话总结收尾 -->
    <section class="zen-closing">
      <p>
        心一动就在表态：肯定是表态，否定也是表态，“超越肯定否定”还是表态。<br />
        在是非这条轴上，取反必然转向对面，靠语言一层层否定走不出来。<br />
        只能让心静下来，亲眼看见每一次表态是怎么冒出来的。
      </p>
    </section>
  </div>
</template>

<style scoped>
.zen-home {
  max-width: 720px;
  margin: 0 auto;
  padding: 0 24px 64px;
}

.zen-opening {
  padding: 80px 0 64px;
  text-align: center;
}

.zen-kicker {
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  letter-spacing: 0.24em;
  color: var(--nyn-faint);
  margin-bottom: 28px;
}

.zen-epigraph {
  margin: 0;
  font-size: clamp(26px, 4.4vw, 36px);
  font-weight: 400;
  letter-spacing: 0.16em;
  line-height: 1.95;
  color: var(--nyn-ink);
}

.zen-sub {
  margin: 24px 0 0;
  font-size: 14.5px;
  line-height: 2;
  color: var(--nyn-muted);
}

.zen-formula {
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
  color: var(--nyn-faint);
  display: inline-flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0 2px;
}

.zf-part {
  white-space: nowrap;
}

.zen-hero-links {
  margin-top: 32px;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
}

.zen-cta {
  text-decoration: none;
  font-size: 14px;
  letter-spacing: 0.08em;
  padding: 9px 22px;
  border-radius: 999px;
  border: 1px solid var(--nyn-hair-strong);
  color: var(--nyn-ink);
  background: transparent;
  transition: background-color 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}

.zen-cta:hover {
  border-color: var(--nyn-ink);
  background: var(--nyn-surface);
}

.zen-cta.primary {
  background: var(--nyn-ink);
  color: var(--nyn-bg);
  border-color: var(--nyn-ink);
}

.zen-cta.primary:hover {
  opacity: 0.88;
}

.zen-breath {
  width: 1px;
  height: 48px;
  background: var(--nyn-hair);
  margin: 44px auto 0;
}

.zen-section {
  padding: 56px 0;
  border-top: 1px solid var(--nyn-hair);
}

.zen-eyebrow {
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  letter-spacing: 0.12em;
  color: var(--nyn-faint);
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}

.zen-section-hint {
  margin: 14px 0 0;
  font-size: 13.5px;
  color: var(--nyn-muted);
  text-align: center;
}

.zen-section-hint a {
  color: var(--nyn-shi);
  text-decoration: none;
  border-bottom: 1px solid var(--nyn-shi-border);
}

.zen-ladder {
  list-style: none;
  margin: 0;
  padding: 0;
}

.zen-ladder li {
  display: grid;
  grid-template-columns: 44px 1fr auto;
  gap: 16px;
  align-items: baseline;
  padding: 18px 0;
  border-bottom: 1px solid var(--nyn-hair);
}

.zen-ladder li.level-4 {
  border-bottom: none;
  border-top: 1.5px dashed var(--nyn-bu-border);
  margin-top: 14px;
  padding-top: 24px;
}

.zl-idx {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: var(--nyn-faint);
}

.zl-quote {
  font-size: 16.5px;
  color: var(--nyn-ink);
}

.level-4 .zl-quote {
  color: var(--nyn-muted);
}

.zl-orig {
  font-size: 13.5px;
  color: var(--nyn-muted);
  margin-top: 3px;
}

.zl-pol {
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
  color: var(--nyn-faint);
  white-space: nowrap;
}

.zl-pol.is-shi {
  color: var(--nyn-shi);
}

.zl-pol.is-fei {
  color: var(--nyn-fei);
}

.zl-pol.is-bu {
  color: var(--nyn-bu);
}

.zen-paths {
  display: flex;
  flex-direction: column;
}

.zen-path-row {
  display: grid;
  grid-template-columns: 118px 1fr 22px;
  align-items: baseline;
  gap: 18px;
  padding: 22px 0;
  text-decoration: none;
  color: var(--nyn-ink);
  border-bottom: 1px solid var(--nyn-hair);
  transition: padding-left 0.2s ease;
}

.zen-path-row:hover {
  padding-left: 8px;
}

.zp-name {
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 0.08em;
}

.zp-desc {
  font-size: 14px;
  line-height: 1.8;
  color: var(--nyn-muted);
}

.zp-desc small {
  display: inline-block;
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  color: var(--nyn-faint);
  margin-left: 8px;
}

.zp-arrow {
  color: var(--nyn-faint);
  text-align: right;
}

.zen-sub-links {
  margin-top: 24px;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 13.5px;
  color: var(--nyn-faint);
}

.zen-sub-links a {
  color: var(--nyn-muted);
  text-decoration: none;
  border-bottom: 1px dotted var(--nyn-hair-strong);
}

.zen-sub-links a:hover {
  color: var(--nyn-ink);
}

.zen-closing {
  padding: 60px 0 12px;
  border-top: 1px solid var(--nyn-hair);
  text-align: center;
}

.zen-closing p {
  margin: 0;
  font-size: 15.5px;
  line-height: 2.15;
  color: var(--nyn-muted);
}

@media (max-width: 640px) {
  .zen-opening {
    padding: 48px 0 42px;
  }
  .zf-sep {
    display: none;
  }
  .zen-formula {
    flex-direction: column;
    align-items: center;
    gap: 2px;
    margin-top: 4px;
    font-size: 12px;
  }
  .zen-ladder li,
  .zen-path-row {
    grid-template-columns: 1fr;
    gap: 4px;
  }
  .zp-arrow {
    display: none;
  }
}
</style>
