// SPDX-FileCopyrightText: 2026 Damián Búho <damian.buho@proton.me>
//
// SPDX-License-Identifier: MIT

import path from 'node:path'
import type { PluginBuild } from 'esbuild'
import { createInstance } from 'i18next'
import FSBackend, { type FsBackendOptions } from 'i18next-fs-backend'
import { defineConfig } from 'tsup'

const locales = [
  'en',
  'ar',
  'az',
  'be',
  'bg',
  'bn',
  'bs',
  'cs',
  'da',
  'de',
  'el',
  'es',
  'et',
  'fi',
  'fr',
  'he',
  'hi',
  'hr',
  'hu',
  'hy',
  'id',
  'is',
  'it',
  'ja',
  'ka',
  'kk',
  'ko',
  'ky',
  'lt',
  'lv',
  'mk',
  'nb',
  'nl',
  'pl',
  'pt',
  'ro',
  'sk',
  'sl',
  'sq',
  'sr',
  'sv',
  'tg',
  'th',
  'tk',
  'tr',
  'uk',
  'ur',
  'uz',
  'vi',
  'zh',
] as const

const i18n = createInstance()
const ready = i18n.use(FSBackend).init<FsBackendOptions>({
  lng: 'en',
  fallbackLng: 'en',
  preload: [...locales],
  supportedLngs: [...locales],
  ns: ['translation'],
  defaultNS: 'translation',
  initAsync: false,
  backend: {
    loadPath: path.join(process.cwd(), 'locales', '{{lng}}', '{{ns}}.json')
  }
})

const i18nextPlugin = {
  name: 'i18next',
  setup(build: PluginBuild) {
    build.onLoad(
      { filter: /locales[\\/][^\\/]+[\\/]translation\.json$/, namespace: 'file' },
      async (a: { path: string }) => {
        await ready
        const locale = path.basename(path.dirname(a.path))
        const messages = i18n.getResourceBundle(locale, 'translation')
        return { contents: `export default ${JSON.stringify(messages)}`, loader: 'js' }
      }
    )
  }
}

const shared = {
  format: ['esm'] as const,
  dts: false,
  target: 'es2022' as const,
  esbuildPlugins: [i18nextPlugin]
}

export default defineConfig(
  process.env.TEST_BUILD === '1'
    ? {
        ...shared,
        entry: ['tests/*.test.ts'],
        outDir: 'dist/test',
        clean: false,
        platform: 'node' as const,
        removeNodeProtocol: false,
        external: ['happy-dom']
      }
    : {
        ...shared,
        entry: {
          index: 'src/index.ts',
          ...Object.fromEntries(locales.map(locale => [locale, `src/entries/${locale}.ts`]))
        },
        outDir: 'dist',
        clean: true,
        minify: true,
        sourcemap: true,
        splitting: false,
        platform: 'browser' as const
      }
)
