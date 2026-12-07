import type { Lang } from '@/i18n/config'
import { DICT } from '@/i18n/dictionaries'
import { BASE_PATH, SUPPORT_URL } from '@/lib/site'
import { surface } from '@/lib/styles'

/*
  Buy Me a Coffee'nin resmî düğmesi `public/` içinde durur; CDN'e bağımlı
  kalmadan servis edilir. Markanın kendi görseli olduğu için iki dilde de
  aynısı kullanılıyor, metni çevrilmiyor.
*/
const BUTTON_SRC = `${BASE_PATH}/buymeacoffee-button.png`

/*
  Ana sayfanın sonunda duran açıklamalı destek çağrısı: ziyaretçi
  projeleri gördükten sonra karşılaşır. Nav'daki ikon kısayolu her
  sayfada duruyor, bu blok yalnızca ana sayfada.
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
        className="mt-5 inline-block"
        href={SUPPORT_URL}
        rel="noreferrer"
        target="_blank"
      >
        <img
          alt="Buy Me a Coffee"
          className="h-[60px] w-auto"
          height={153}
          src={BUTTON_SRC}
          width={545}
        />
      </a>
    </section>
  )
}
