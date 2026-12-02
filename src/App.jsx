import productos from './productos.json'

const WHATSAPP = '58493915'
const INSTAGRAM = 'RGX_3D'
const NEGOCIO = 'RGX 3D LAB'

function linkWhatsApp(p) {
  const mensaje = `Hola, me interesa: ${p.nombre} (Q${p.precio})`
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`
}

function linkInstagram() {
  return `https://ig.me/m/${INSTAGRAM}`
}

export default function App() {
  return (
    <>
      <header className="encabezado">
        <h1>{NEGOCIO}</h1>
        <p>Catálogo de productos</p>
      </header>

      <main className="grid">
        {productos.map((p) => (
          <article className="tarjeta" key={p.id}>
            <img src={p.foto} alt={p.nombre} loading="lazy" />
            <div className="info">
              <h2>{p.nombre}</h2>
              <p className="descripcion">{p.descripcion}</p>
              <p className="precio">Q{p.precio.toFixed(2)}</p>

              {p.disponible ? (
                <div className="botones">
                  <a className="btn wa" href={linkWhatsApp(p)} target="_blank" rel="noreferrer">
                    Pedir por WhatsApp
                  </a>
                  <a className="btn ig" href={linkInstagram()} target="_blank" rel="noreferrer">
                    Pedir por Instagram
                  </a>
                </div>
              ) : (
                <p className="agotado">Agotado</p>
              )}
            </div>
          </article>
        ))}
      </main>

      <footer className="pie">© {new Date().getFullYear()} {NEGOCIO}</footer>
    </>
  )
}