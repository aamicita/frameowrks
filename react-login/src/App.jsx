import { useState } from 'react'
import './App.css'

function VentanaModal({ ventana, cerrar, continuar }) {
  if (!ventana.mostrar) return null

  return (
    <div className="modal-fondo" role="presentation">
      <section className="modal-caja" role="dialog" aria-modal="true" aria-labelledby="modal-titulo">
        <h2 id="modal-titulo">{ventana.correcto ? '¡Todo correcto!' : 'Error de acceso'}</h2>
        <p>{ventana.mensaje}</p>
        {ventana.correcto ? (
          <button className="boton-verde" onClick={continuar}>Entrar al sistema</button>
        ) : (
          <button className="boton-rojo" onClick={cerrar}>Intentar de nuevo</button>
        )}
      </section>
    </div>
  )
}

function App() {
  const [correo, setCorreo] = useState('')
  const [clave, setClave] = useState('')
  const [ventana, setVentana] = useState({ mostrar: false, correcto: false, mensaje: '' })
  const [likes, setLikes] = useState(0)
  const [panelVisible, setPanelVisible] = useState(false)

  function validarLogin(event) {
    event.preventDefault()
    const correoOk = correo === 'admin@correo.com'
    const claveOk = clave === '1234'
    let mensaje = ''

    if (!correoOk && !claveOk) mensaje = 'El correo y la contraseña son incorrectos.'
    else if (!correoOk) mensaje = 'El correo es incorrecto.'
    else if (!claveOk) mensaje = 'La contraseña es incorrecta.'
    else mensaje = 'Credenciales válidas. Ya puedes continuar.'

    setVentana({ mostrar: true, correcto: correoOk && claveOk, mensaje })
  }

  if (panelVisible) {
    return (
      <main className="panel">
        <h1>¡Bienvenido al panel principal!</h1>
        <p>Iniciaste sesión correctamente.</p>
        <button onClick={() => setPanelVisible(false)}>Volver al login</button>
      </main>
    )
  }

  return (
    <main className="pagina">
      <header className="encabezado">
        <p>Taller práctico</p>
        <h1>React: componentes, props y estado</h1>
      </header>
      <div className="contenido">
        <section className="tarjeta">
          <h2>Iniciar sesión</h2>
          <p className="ayuda">Prueba con admin@correo.com y 1234.</p>
          <form onSubmit={validarLogin}>
            <label htmlFor="correo">Correo</label>
            <input id="correo" type="email" value={correo} onChange={(event) => setCorreo(event.target.value)} required />
            <label htmlFor="clave">Contraseña</label>
            <input id="clave" type="password" value={clave} onChange={(event) => setClave(event.target.value)} required />
            <button type="submit">Ingresar</button>
          </form>
        </section>
        <section className="tarjeta producto">
          <p className="etiqueta">Práctica con useState</p>
          <h2>Audífonos Gamer Pro</h2>
          <p>Sonido envolvente y micrófono con cancelación de ruido.</p>
          <strong>$45.00</strong>
          <button onClick={() => setLikes((actuales) => actuales + 1)}>
            Me gusta (React): {likes}
          </button>
        </section>
      </div>
      <VentanaModal
        ventana={ventana}
        cerrar={() => setVentana((actual) => ({ ...actual, mostrar: false }))}
        continuar={() => {
          setVentana((actual) => ({ ...actual, mostrar: false }))
          setPanelVisible(true)
        }}
      />
    </main>
  )
}

export default App
