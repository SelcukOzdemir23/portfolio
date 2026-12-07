import { SiBuymeacoffee } from '@icons-pack/react-simple-icons'

import type { Lang } from '@/i18n/config'
import { DICT } from '@/i18n/dictionaries'
import { buttonPrimary, surface } from '@/lib/styles'

/* Bağış sayfası; adres değişirse yalnızca burası güncellenir. */
const SUPPORT_URL = 'https://buymeacoffee.com/selcukozdemir'

/*
  Ana sayfanın sonunda duran tek destek çağrısı: ziyaretçi projeleri
  gördükten sonra karşılaşır, her sayfada tekrarlanmaz.
*/
export default function Support({ lang }: { lang: Lang }) {
  const dict = DICT[lang].support

  return (
    <section className={`${surface} shadow-shadow p-6`}>
      <p className="text-muted-foreground font-mono text-xs">{dict.label}</p>

      <p className="mt-3 max-w-[52ch] text-base leading-relaxed">
        {dict.text}
      </p>

      <a
        className={`${buttonPrimary} mt-5 inline-flex items-center gap-2`}
        href={SUPPORT_URL}
        rel="noreferrer"
        target="_blank"
      >
        <SiBuymeacoffee aria-hidden className="size-4" />
        {dict.button}
      </a>
    </section>
  )
}
