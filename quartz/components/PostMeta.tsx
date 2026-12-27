import { QuartzComponentConstructor, QuartzComponentProps } from "./types"

// Muestra bajo el título el estado de la entrada y dónde se publicó originalmente.
// Frontmatter que lee (todo opcional):
//   estado: perenne
//   publicadoEn: El Salto
//   publicadoEnUrl: https://...
export default (() => {
  function PostMeta({ fileData }: QuartzComponentProps) {
    const fm = fileData.frontmatter as Record<string, any> | undefined
    const estado = fm?.estado
    const medio = fm?.publicadoEn
    const url = fm?.publicadoEnUrl
    if (!estado && !medio) return null
    return (
      <p class="post-meta">
        {estado && <span class="post-meta-estado">{estado}</span>}
        {estado && medio && " · "}
        {medio && (
          <span>
            Publicado en {url ? <a href={url} class="external">{medio}</a> : medio}
          </span>
        )}
      </p>
    )
  }
  return PostMeta
}) satisfies QuartzComponentConstructor
