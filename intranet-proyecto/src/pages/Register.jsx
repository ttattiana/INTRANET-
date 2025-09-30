// Register.jsx
import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function Register() {
  const [user, setUser] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleRegister = (e) => {
    e.preventDefault()
    if (!user || !email || !password) {
      setError('Por favor completa todos los campos')
      return
    }
    setError('')
    alert('Registro exitoso, por favor ingresa')
    navigate('/login')
  }

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleRegister}>
        <h2 style={styles.title}>Registro</h2>
        <input
          style={styles.input}
          type="text"
          placeholder="Nombre de usuario"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />
        <input
          style={styles.input}
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          style={styles.input}
          type="password"
          placeholder="Clave"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p style={styles.error}>{error}</p>}
        <button style={styles.button} type="submit">
          Registrar
        </button>
        <p>
          ¿Ya tienes cuenta?{' '}
          <Link to="/login">Inicia sesión aquí</Link>
        </p>
      </form>
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    width: '100vw',
    height: '100vh',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
  },
  form: {
    backgroundColor: '#fff',
    padding: '40px 50px',
    borderRadius: 10,
    boxShadow: '0 0 15px rgba(0,0,0,0.3)',
    width: 320,
    textAlign: 'center',
  },
  title: {
    marginBottom: 25,
    color: '#333',
    fontFamily: 'Arial, sans-serif',
  },
  input: {
    width: 150,
    margin: 'auto',
    display: 'block',
    marginBottom: 15,
    padding: '12px 15px',
    borderRadius: 5,
    border: '1px solid #ccc',
    fontSize: 16,
  },
  error: {
    color: 'red',
    marginBottom: 15,
    fontWeight: 'bold',
  },
  button: {
    width: 150,
    margin: 'auto',
    display: 'block',
    padding: 12,
    borderRadius: 5,
    border: 'none',
    backgroundColor: '#34495e',
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
}