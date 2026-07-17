import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Printni.To',
  description: 'Ultimátní tiskový portál a průvodce 3D tiskem',
  lang: 'cs',
  
  themeConfig: {
    nav: [
      { text: 'Domů', link: '/' },
      { text: 'Srovnávač', link: '/srovnavac' },
      { text: 'Kalkulačky', link: '/kalkulacka' },
      { text: 'Flow Kalibrátor', link: '/flow-kalibrator' }
    ],
    footer: {
      message: 'Vytvořeno s ❤️ pro 3D tisk',
      copyright: '© 2026 Printni.To'
    }
  }
})
