// SPDX-FileCopyrightText: 2026 Damián Búho <damian.buho@proton.me>
//
// SPDX-License-Identifier: MIT

import path from 'node:path'
import type { PluginBuild } from 'esbuild'
import { createInstance } from 'i18next'
import FSBackend, { type FsBackendOptions } from 'i18next-fs-backend'
import { defineConfig } from 'tsup'

const i18n = createInstance()
const ready = i18n.use(FSBackend).init<FsBackendOptions>({
  lng: 'en',
  fallbackLng: 'en',
  preload: ['en', 'es', 'uk'],
  supportedLngs: ['en', 'es', 'uk'],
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
          en: 'src/entries/en.ts',
          es: 'src/entries/es.ts',
          uk: 'src/entries/uk.ts'
        },
        outDir: 'dist',
        clean: true,
        minify: true,
        sourcemap: true,
        splitting: false,
        platform: 'browser' as const
      }
)
