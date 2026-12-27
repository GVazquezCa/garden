import { QuartzComponentConstructor, QuartzComponentProps } from "./types"

export default (() => {
  function GardenHome({ allFiles }: QuartzComponentProps) {
    const ensayos = allFiles
      .filter((f) => f.slug?.startsWith("ensayos/") && f.slug !== "ensayos/index")
      .sort((a, b) => (b.dates?.created?.getTime() ?? 0) - (a.dates?.created?.getTime() ?? 0))
      .slice(0, 5)

    const notas = allFiles
      .filter((f) => f.slug?.startsWith("notas/") && f.slug !== "notas/index")
      .sort((a, b) => (b.dates?.created?.getTime() ?? 0) - (a.dates?.created?.getTime() ?? 0))
      .slice(0, 5)

    const audiovisual = allFiles
      .filter((f) => f.slug?.startsWith("audiovisual/") && f.slug !== "audiovisual/index")
      .sort((a, b) => (b.dates?.created?.getTime() ?? 0) - (a.dates?.created?.getTime() ?? 0))
      .slice(0, 5)

    return (
      <div class="garden-home">
        <div class="garden-intro">
          <h2 class="garden-titulo">Este es mi jardín</h2>
          <p class="garden-descripcion">
            Un jardín digital (¿o un huerto?) es una colección de notas, ideas y ensayos
            inacabados que van creciendo con el tiempo, dentro de la filosofía del{" "}
            <em>Aprender en público</em>. Esta es una forma de decir que este es el sitio donde voy poniendo mis movidas, mis jardines,
            pero que todo está inacabado y lo iré editando, podando, con el tiempo.{" "}
            <a href="https://www.psicologogestalt.es/la-terapia-gestalt-a-traves-de-un-poema/">Si a alguien más le gusta, será maravilloso. Si no, no tendrá remedio.</a>
          </p>
        </div>
        <div class="garden-columnas" style="display: grid; grid-template-columns: 1fr 1fr; gap: 3rem;">
          <div class="garden-col">
            <a href="/ensayos" class="garden-col-titulo">Ensayos →</a>
            <ul class="garden-lista">
              {ensayos.length === 0 && <li class="garden-vacio">Próximamente</li>}
              {ensayos.map((f) => (
                <li><a href={`/${f.slug}`}>{f.frontmatter?.title ?? f.slug}</a></li>
              ))}
            </ul>
            <a href="/ensayos" class="garden-ver-mas">Ver más →</a>
          </div>
          <div class="garden-col">
            <a href="/notas" class="garden-col-titulo">Notas →</a>
            <ul class="garden-lista">
              {notas.length === 0 && <li class="garden-vacio">Próximamente</li>}
              {notas.map((f) => (
                <li><a href={`/${f.slug}`}>{f.frontmatter?.title ?? f.slug}</a></li>
              ))}
            </ul>
            <a href="/notas" class="garden-ver-mas">Ver más →</a>
          </div>
          <div class="garden-col">
            <a href="/audiovisual" class="garden-col-titulo">Audiovisual →</a>
            <ul class="garden-lista">
              {audiovisual.length === 0 && <li class="garden-vacio">Próximamente</li>}
              {audiovisual.map((f) => (
                <li><a href={`/${f.slug}`}>{f.frontmatter?.title ?? f.slug}</a></li>
              ))}
            </ul>
            <a href="/audiovisual" class="garden-ver-mas">Ver más →</a>
          </div>
          <div class="garden-col">
            <a href="/inputs" class="garden-col-titulo">Inputs →</a>
            <ul class="garden-lista">
              <li class="garden-vacio">Próximamente</li>
            </ul>
          </div>
          <div class="garden-col">
            <a href="/garabatos" class="garden-col-titulo">Garabatos →</a>
            <ul class="garden-lista">
              <li class="garden-vacio">Próximamente</li>
            </ul>
          </div>
        </div>
      </div>
    )
  }
  return GardenHome
}) satisfies QuartzComponentConstructor