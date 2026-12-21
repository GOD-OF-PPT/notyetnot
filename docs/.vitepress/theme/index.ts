import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './style.css'

import HomeZen from './components/HomeZen.vue'
import ShiFeiText from './components/ShiFeiText.vue'
import MirrorAxisDemo from './components/MirrorAxisDemo.vue'
import PairingLines from './components/PairingLines.vue'
import ThreeShiDissection from './components/ThreeShiDissection.vue'
import Z2StateMachineLab from './components/Z2StateMachineLab.vue'
import StaircaseFlowchart from './components/StaircaseFlowchart.vue'
import RefereeTheater from './components/RefereeTheater.vue'
import ClozeDrill from './components/ClozeDrill.vue'
import GlossaryFilter from './components/GlossaryFilter.vue'
import RelayDiagram from './components/RelayDiagram.vue'

const ZenNotFound = () =>
  h(
    'div',
    {
      style: {
        maxWidth: '580px',
        margin: '88px auto',
        padding: '0 24px',
        textAlign: 'center',
        lineHeight: '2'
      }
    },
    [
      h(
        'div',
        {
          style: {
            fontFamily: 'var(--vp-font-family-mono)',
            fontSize: '12px',
            letterSpacing: '0.2em',
            color: 'var(--nyn-faint)',
            marginBottom: '16px'
          }
        },
        '404 · 0 ∉ S'
      ),
      h(
        'h1',
        {
          style: {
            fontSize: '26px',
            fontWeight: '600',
            letterSpacing: '0.14em',
            margin: '0 0 14px'
          }
        },
        '此路不在轴上'
      ),
      h(
        'p',
        {
          style: {
            fontSize: '15px',
            color: 'var(--nyn-muted)',
            margin: '0 0 30px'
          }
        },
        '你寻找的页面尚未存在。不妨神清虑静，回到首页重新择径而入。'
      ),
      h(
        'div',
        {
          style: {
            display: 'flex',
            justifyContent: 'center',
            gap: '12px',
            flexWrap: 'wrap'
          }
        },
        [
          h(
            'a',
            {
              href: '/',
              class: 'nyn-pill active',
              style: { textDecoration: 'none', padding: '7px 18px' }
            },
            '返回首页'
          ),
          h(
            'a',
            {
              href: '/quick',
              class: 'nyn-pill',
              style: { textDecoration: 'none', padding: '7px 18px' }
            },
            '五分钟读懂'
          ),
          h(
            'a',
            {
              href: '/proof',
              class: 'nyn-pill',
              style: { textDecoration: 'none', padding: '7px 18px' }
            },
            '图解与证明'
          )
        ]
      )
    ]
  )

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'not-found': () => h(ZenNotFound)
    })
  },
  enhanceApp({ app }) {
    app.component('HomeZen', HomeZen)
    app.component('ShiFeiText', ShiFeiText)
    app.component('MirrorAxisDemo', MirrorAxisDemo)
    app.component('PairingLines', PairingLines)
    app.component('ThreeShiDissection', ThreeShiDissection)
    app.component('Z2StateMachineLab', Z2StateMachineLab)
    app.component('StaircaseFlowchart', StaircaseFlowchart)
    app.component('RefereeTheater', RefereeTheater)
    app.component('ClozeDrill', ClozeDrill)
    app.component('GlossaryFilter', GlossaryFilter)
    app.component('RelayDiagram', RelayDiagram)
  }
} satisfies Theme
