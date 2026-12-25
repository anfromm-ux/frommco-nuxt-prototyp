/** Titel, Beschreibung und Canonical. Canonical zeigt auf die heutige Adresse, die unverändert bleibt. */
export function usePageSeo(path: string, title: string, description: string) {
  const url = 'https://www.frommco.com' + path
  useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogUrl: url, ogLocale: 'de_CH' })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}
