import { QuartzComponentConstructor, QuartzComponentProps } from "./types"

// Muestra bajo el título dónde se publicó originalmente la entrada.
// Frontmatter que lee (opcional):
//   publicadoEn: El Salto
//   publicadoEnUrl: https://...
export default (() => {
  function PostMeta({ fileData }: QuartzComponentProps) {
    const fm = fileData.frontmatter as Record<string, any> | undefined
    const medio = fm?.publicadoEn
    const url = fm?.publicadoEnUrl
    if (!medio) return null
    return (
      <p class="post-meta">
        Publicado en {url ? <a href={url} class="external">{medio}</a> : medio}
      </p>
    )
  }
  return PostMeta
}) satisfies QuartzComponentConstructor