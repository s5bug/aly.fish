import { bindings, defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'alyfish',
    compatibilityDate: '2026-03-16',
    compatibilityFlags: ['nodejs_compat'],
    observability: {
      enabled: true,
    },
    domains: ['aly.fish'],
    env: {
      SESSION: bindings.kv({
        id: '18c7b4a2cb4a41bbb98b361ecd5ee81f',
      }),
      ASSETS: bindings.assets(),
    },
  },
})
