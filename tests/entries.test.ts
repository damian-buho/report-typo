// SPDX-FileCopyrightText: 2026 Damián Búho <damian.buho@proton.me>
//
// SPDX-License-Identifier: MIT

import { afterEach, beforeEach, describe, it, mock } from 'node:test'
import assert from 'node:assert/strict'
import { reportTypo as reportTypoAll } from '../src/index.js'
import { reportTypo as reportTypoEn } from '../src/entries/en.js'
import { reportTypo as reportTypoAr } from '../src/entries/ar.js'
import { reportTypo as reportTypoAz } from '../src/entries/az.js'
import { reportTypo as reportTypoBe } from '../src/entries/be.js'
import { reportTypo as reportTypoBg } from '../src/entries/bg.js'
import { reportTypo as reportTypoBn } from '../src/entries/bn.js'
import { reportTypo as reportTypoBs } from '../src/entries/bs.js'
import { reportTypo as reportTypoCs } from '../src/entries/cs.js'
import { reportTypo as reportTypoDa } from '../src/entries/da.js'
import { reportTypo as reportTypoDe } from '../src/entries/de.js'
import { reportTypo as reportTypoGreek } from '../src/entries/el.js'
import { reportTypo as reportTypoEs } from '../src/entries/es.js'
import { reportTypo as reportTypoEt } from '../src/entries/et.js'
import { reportTypo as reportTypoFi } from '../src/entries/fi.js'
import { reportTypo as reportTypoFr } from '../src/entries/fr.js'
import { reportTypo as reportTypoHe } from '../src/entries/he.js'
import { reportTypo as reportTypoHi } from '../src/entries/hi.js'
import { reportTypo as reportTypoHr } from '../src/entries/hr.js'
import { reportTypo as reportTypoHu } from '../src/entries/hu.js'
import { reportTypo as reportTypoHy } from '../src/entries/hy.js'
import { reportTypo as reportTypoId } from '../src/entries/id.js'
import { reportTypo as reportTypoIs } from '../src/entries/is.js'
import { reportTypo as reportTypoIt } from '../src/entries/it.js'
import { reportTypo as reportTypoJa } from '../src/entries/ja.js'
import { reportTypo as reportTypoKa } from '../src/entries/ka.js'
import { reportTypo as reportTypoKk } from '../src/entries/kk.js'
import { reportTypo as reportTypoKo } from '../src/entries/ko.js'
import { reportTypo as reportTypoKy } from '../src/entries/ky.js'
import { reportTypo as reportTypoLt } from '../src/entries/lt.js'
import { reportTypo as reportTypoLv } from '../src/entries/lv.js'
import { reportTypo as reportTypoMk } from '../src/entries/mk.js'
import { reportTypo as reportTypoNb } from '../src/entries/nb.js'
import { reportTypo as reportTypoNl } from '../src/entries/nl.js'
import { reportTypo as reportTypoPl } from '../src/entries/pl.js'
import { reportTypo as reportTypoPt } from '../src/entries/pt.js'
import { reportTypo as reportTypoRo } from '../src/entries/ro.js'
import { reportTypo as reportTypoSk } from '../src/entries/sk.js'
import { reportTypo as reportTypoSl } from '../src/entries/sl.js'
import { reportTypo as reportTypoSq } from '../src/entries/sq.js'
import { reportTypo as reportTypoSr } from '../src/entries/sr.js'
import { reportTypo as reportTypoSv } from '../src/entries/sv.js'
import { reportTypo as reportTypoTg } from '../src/entries/tg.js'
import { reportTypo as reportTypoTh } from '../src/entries/th.js'
import { reportTypo as reportTypoTk } from '../src/entries/tk.js'
import { reportTypo as reportTypoTr } from '../src/entries/tr.js'
import { reportTypo as reportTypoUk } from '../src/entries/uk.js'
import { reportTypo as reportTypoUr } from '../src/entries/ur.js'
import { reportTypo as reportTypoUz } from '../src/entries/uz.js'
import { reportTypo as reportTypoVi } from '../src/entries/vi.js'
import { reportTypo as reportTypoZh } from '../src/entries/zh.js'
import type { Options } from '../src/core.js'
import { mountDom, type Dom } from './dom.js'

describe('entries', () => {
  let dom: Dom
  let logs: { message: string; data: unknown }[]

  beforeEach(() => {
    dom = mountDom()
    logs = []
    mock.method(console, 'debug', (message: string, data?: unknown) => {
      logs.push({ message, data })
    })
  })

  afterEach(() => {
    dom.restore()
    mock.restoreAll()
  })

  const locale = (reportTypo: (options: Options) => () => void): string => {
    const stop = reportTypo({ endpoint: 'https://relay.example/' })
    const entry = logs.findLast(log => log.message === 'report-typo: listening')
    stop()
    return (entry?.data as { locale: string }).locale
  }

  const bundles = [
    ['en', reportTypoEn],
    ['ar', reportTypoAr],
    ['az', reportTypoAz],
    ['be', reportTypoBe],
    ['bg', reportTypoBg],
    ['bn', reportTypoBn],
    ['bs', reportTypoBs],
    ['cs', reportTypoCs],
    ['da', reportTypoDa],
    ['de', reportTypoDe],
    ['el', reportTypoGreek],
    ['es', reportTypoEs],
    ['et', reportTypoEt],
    ['fi', reportTypoFi],
    ['fr', reportTypoFr],
    ['he', reportTypoHe],
    ['hi', reportTypoHi],
    ['hr', reportTypoHr],
    ['hu', reportTypoHu],
    ['hy', reportTypoHy],
    ['id', reportTypoId],
    ['is', reportTypoIs],
    ['it', reportTypoIt],
    ['ja', reportTypoJa],
    ['ka', reportTypoKa],
    ['kk', reportTypoKk],
    ['ko', reportTypoKo],
    ['ky', reportTypoKy],
    ['lt', reportTypoLt],
    ['lv', reportTypoLv],
    ['mk', reportTypoMk],
    ['nb', reportTypoNb],
    ['nl', reportTypoNl],
    ['pl', reportTypoPl],
    ['pt', reportTypoPt],
    ['ro', reportTypoRo],
    ['sk', reportTypoSk],
    ['sl', reportTypoSl],
    ['sq', reportTypoSq],
    ['sr', reportTypoSr],
    ['sv', reportTypoSv],
    ['tg', reportTypoTg],
    ['th', reportTypoTh],
    ['tk', reportTypoTk],
    ['tr', reportTypoTr],
    ['uk', reportTypoUk],
    ['ur', reportTypoUr],
    ['uz', reportTypoUz],
    ['vi', reportTypoVi],
    ['zh', reportTypoZh]
  ] as const

  it('serves every locale of the full bundle', () => {
    assert.equal(locale(reportTypoAll), 'en')
  })

  it('serves the locale of the bundle', () => {
    for (const [code, reportTypo] of bundles) assert.equal(locale(reportTypo), code)
  })
})
