// SPDX-FileCopyrightText: 2026 Damián Búho <damian.buho@proton.me>
//
// SPDX-License-Identifier: MIT

declare module '*.json' {
  const messages: import('./types.js').Messages
  export default messages
}
