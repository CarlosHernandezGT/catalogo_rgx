import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import productos from './productos.json'

const WHATSAPP = '58493915'
const INSTAGRAM = 'RGX_3D'
const NEGOCIO = 'RGX 3D LAB'
const CATEGORIAS = ['TODOS', 'Navidad', 'Decorativos', 'Útiles']

function linkWhatsApp(p) {
  const mensaje = `Hola, me interesa este producto: ${p.nombre} (Q${p.precio})`
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`
}

function pedirPorInstagram(p) {
  const mensaje = `Hola, me interesa: ${p.nombre} (Q${p.precio})`
  navigator.clipboard.writeText(mensaje).catch(() => {})
  window.open(`https://ig.me/m/${INSTAGRAM}`, '_blank')
}

function Galeria({ fotos, nombre }) {
  const [i, setI] = useState(0)
  const varias = fotos.length > 1

  const anterior = () => setI((i - 1 + fotos.length) % fotos.length)
  const siguiente = () => setI((i + 1) % fotos.length)

  return (
    <div className="galeria">
      <img src={fotos[i]} alt={`${nombre} - foto ${i + 1}`} loading="lazy" />
      {varias && (
        <>
          <button className="flecha izq" onClick={anterior} aria-label="Foto anterior">‹</button>
          <button className="flecha der" onClick={siguiente} aria-label="Foto siguiente">›</button>
          <div className="puntos">
            {fotos.map((_, n) => (
              <button
                key={n}
                className={n === i ? 'punto activo' : 'punto'}
                onClick={() => setI(n)}
                aria-label={`Ver foto ${n + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default function App() {
  const contenedor = useRef(null)
  const [filtroActivo, setFiltroActivo] = useState('TODOS')

  const visibles =
    filtroActivo === 'TODOS'
      ? productos
      : productos.filter((p) => p.categoria?.includes(filtroActivo))

  useGSAP(() => {
    gsap.from('.encabezado', { y: -30, opacity: 0, duration: 0.8, ease: 'power3.out' })
    gsap.from('.tarjeta', {
      y: 40,
      opacity: 0,
      duration: 0.6,
      stagger: 0.12,
      ease: 'power3.out',
      delay: 0.3,
    })
  }, { scope: contenedor })

  return (
    <div ref={contenedor}>
      <header className="encabezado">
        <h1><img src="/logo.webp" alt={NEGOCIO} className="logo" /></h1>
        <p>Catálogo de productos</p>
      </header>

      <nav className="filtros">
        {CATEGORIAS.map((c) => (
          <button
            key={c}
            className={c === filtroActivo ? 'filtro activo' : 'filtro'}
            onClick={() => setFiltroActivo(c)}
          >
            {c}
          </button>
        ))}
      </nav>

      <main className="grid">
        {visibles.map((p) => (
          <article className="tarjeta" key={p.id}>
            <Galeria fotos={p.fotos ?? [p.foto]} nombre={p.nombre} />
            <div className="info">
              <h2>{p.nombre}</h2>
              <p>Material: {p.material}</p>
              <p>Categoría: {p.categoria.join(', ')}</p>
              <p className="descripcion">{p.descripcion}</p>
              <p className="precio">Q{p.precio.toFixed(2)}</p>

              {p.disponible ? (
                <div className="botones">
                  <a className="btn wa" href={linkWhatsApp(p)} target="_blank" rel="noreferrer">
                    Pedir por WhatsApp
                  </a>
                  <button className="btn ig" onClick={() => pedirPorInstagram(p)}>
                    Pedir por Instagram
                  </button>
                  <p className="nota">Se copia el mensaje, pégalo en el chat.</p>
                </div>
              ) : (
                <p className="agotado">Agotado</p>
              )}
            </div>
          </article>
        ))}
      </main>

      <footer className="pie">© {new Date().getFullYear()} {NEGOCIO}</footer>
    </div>
  )
}