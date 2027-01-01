// SPDX-FileCopyrightText: 2026 Damián Búho <damian.buho@proton.me>
//
// SPDX-License-Identifier: MIT

import en from '../locales/en/translation.json'
import ar from '../locales/ar/translation.json'
import az from '../locales/az/translation.json'
import be from '../locales/be/translation.json'
import bg from '../locales/bg/translation.json'
import bn from '../locales/bn/translation.json'
import bs from '../locales/bs/translation.json'
import cs from '../locales/cs/translation.json'
import da from '../locales/da/translation.json'
import de from '../locales/de/translation.json'
import greek from '../locales/el/translation.json'
import es from '../locales/es/translation.json'
import et from '../locales/et/translation.json'
import fi from '../locales/fi/translation.json'
import fr from '../locales/fr/translation.json'
import he from '../locales/he/translation.json'
import hi from '../locales/hi/translation.json'
import hr from '../locales/hr/translation.json'
import hu from '../locales/hu/translation.json'
import hy from '../locales/hy/translation.json'
import id from '../locales/id/translation.json'
import is from '../locales/is/translation.json'
import it from '../locales/it/translation.json'
import ja from '../locales/ja/translation.json'
import ka from '../locales/ka/translation.json'
import kk from '../locales/kk/translation.json'
import ko from '../locales/ko/translation.json'
import ky from '../locales/ky/translation.json'
import lt from '../locales/lt/translation.json'
import lv from '../locales/lv/translation.json'
import mk from '../locales/mk/translation.json'
import nb from '../locales/nb/translation.json'
import nl from '../locales/nl/translation.json'
import pl from '../locales/pl/translation.json'
import pt from '../locales/pt/translation.json'
import ro from '../locales/ro/translation.json'
import sk from '../locales/sk/translation.json'
import sl from '../locales/sl/translation.json'
import sq from '../locales/sq/translation.json'
import sr from '../locales/sr/translation.json'
import sv from '../locales/sv/translation.json'
import tg from '../locales/tg/translation.json'
import th from '../locales/th/translation.json'
import tk from '../locales/tk/translation.json'
import tr from '../locales/tr/translation.json'
import uk from '../locales/uk/translation.json'
import ur from '../locales/ur/translation.json'
import uz from '../locales/uz/translation.json'
import vi from '../locales/vi/translation.json'
import zh from '../locales/zh/translation.json'
import type { Messages } from './types.js'

/** Every locale of the full bundle, en first. */
export const catalog: Record<string, Messages> = {
  en,
  ar,
  az,
  be,
  bg,
  bn,
  bs,
  cs,
  da,
  de,
  el: greek,
  es,
  et,
  fi,
  fr,
  he,
  hi,
  hr,
  hu,
  hy,
  id,
  is,
  it,
  ja,
  ka,
  kk,
  ko,
  ky,
  lt,
  lv,
  mk,
  nb,
  nl,
  pl,
  pt,
  ro,
  sk,
  sl,
  sq,
  sr,
  sv,
  tg,
  th,
  tk,
  tr,
  uk,
  ur,
  uz,
  vi,
  zh
}
