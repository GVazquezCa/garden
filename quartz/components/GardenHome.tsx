import { QuartzComponentConstructor, QuartzComponentProps } from "./types"

// Para añadir una sección nueva a la portada basta con añadir una línea aquí
// (carpeta dentro de content/, título visible y cuántas entradas mostrar).
const SECCIONES = [
  { carpeta: "ensayos", titulo: "Ensayos", max: 5 },
  { carpeta: "notas", titulo: "Notas", max: 5 },
  { carpeta: "audiovisual", titulo: "Audiovisual", max: 5 },
  { carpeta: "proyectos", titulo: "Proyectos", max: 5 },
  { carpeta: "inputs", titulo: "Inputs", max: 5 },
  { carpeta: "garabatos", titulo: "Garabatos", max: 5 },
]

export default (() => {
  function GardenHome({ allFiles }: QuartzComponentProps) {
    const entradasDe = (carpeta: string, max: number) =>
      allFiles
        .filter((f) => f.slug?.startsWith(`${carpeta}/`) && f.slug !== `${carpeta}/index`)
        .sort((a, b) => (b.dates?.created?.getTime() ?? 0) - (a.dates?.created?.getTime() ?? 0))
        .slice(0, max)

    return (
      <div class="garden-home">
        <div class="garden-intro">
          <h2 class="garden-titulo">Este es mi jardín</h2>
          <p class="garden-descripcion">
            Un jardín digital (¿o un huerto?) es una colección de notas, ideas y ensayos
            inacabados que van creciendo con el tiempo, dentro de la filosofía del{" "}
            <em>Aprender en público</em>. Esta es una forma de decir que este es el sitio donde
            voy poniendo mis movidas, mis jardines, pero que todo está inacabado y lo iré
            editando, podando, con el tiempo.{" "}
            <a href="https://www.psicologogestalt.es/la-terapia-gestalt-a-traves-de-un-poema/">
              Si a alguien más le gusta, será maravilloso. Si no, no tendrá remedio.
            </a>
          </p>
        </div>
        <div
          class="garden-columnas"
          style="display: grid; grid-template-columns: 1fr 1fr; gap: 3rem;"
        >
          {SECCIONES.map((s) => {
            const entradas = entradasDe(s.carpeta, s.max)
            return (
              <div class="garden-col">
                <a href={`/${s.carpeta}`} class="garden-col-titulo">
                  {s.titulo} →
                </a>
                <ul class="garden-lista">
                  {entradas.length === 0 && <li class="garden-vacio">Próximamente</li>}
                  {entradas.map((f) => (
                    <li>
                      <a href={`/${f.slug}`}>{f.frontmatter?.title ?? f.slug}</a>
                    </li>
                  ))}
                </ul>
                {entradas.length > 0 && (
                  <a href={`/${s.carpeta}`} class="garden-ver-mas">
                    Ver más →
                  </a>
                )}
              </div>
            )
          })}
        </div>
      </div>
    )
  }
  return GardenHome
}) satisfies QuartzComponentConstructor