// SPDX-FileCopyrightText: 2026 Damián Búho <damian.buho@proton.me>
//
// SPDX-License-Identifier: MIT

import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { catalog } from '../src/catalog.js'

const byKey = (a: string, b: string) => a.localeCompare(b)

describe('locales', () => {
  it('every catalog carries the same keys as en', () => {
    const en = catalog.en
    assert.ok(en)
    const expected = Object.keys(en).toSorted(byKey)
    for (const [code, messages] of Object.entries(catalog))
      assert.deepEqual(Object.keys(messages).toSorted(byKey), expected, code)
  })

  it('only ar, he and ur are RTL', () => {
    for (const [code, messages] of Object.entries(catalog))
      assert.equal(messages.dir, ['ar', 'he', 'ur'].includes(code) ? 'rtl' : 'ltr', code)
  })

  it('no catalog has an empty string', () => {
    for (const [code, messages] of Object.entries(catalog))
      for (const [key, value] of Object.entries(messages))
        assert.notEqual(value, '', `${code}.${key}`)
  })
})
