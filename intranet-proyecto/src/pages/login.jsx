import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import fondo from '../assets/fondointra.jpg'
import logo from '../assets/logo.jpg'

export default function Login() {
  // Estados
  const [user, setUser] = useState('')
  const [password, setPassword] = useState('')
  const [otp, setOtp] = useState('')
  const [step, setStep] = useState(1) // 1: login, 2: OTP
  const [error, setError] = useState('') 
  const [loading, setLoading] = useState(false) 
  const navigate = useNavigate()

  // Fakes para simular autenticación y OTP
  const fakeAuthAPI = (user, password) =>
    new Promise((resolve, reject) => {
      setTimeout(() => {
        if (user === 'admin' && password === '1234') {
          resolve({ userId: '123456' }) 
        } else {
          reject(new Error('Credenciales inválidas'))
        }
      }, 1000)
    })

  const fakeSendOtpAPI = (userId) =>
    new Promise((resolve) => {
      setTimeout(() => {
        resolve('123456') 
      }, 500)
    })

  const fakeVerifyOtpAPI = (inputOtp) =>
    new Promise((resolve, reject) => {
      setTimeout(() => {
        if (inputOtp === '123456') {
          resolve(true)
        } else {
          reject(new Error('Código OTP incorrecto'))
        }
      }, 500)
    })

  const [generatedOtp, setGeneratedOtp] = useState(null)

  // Login paso 1
  const handleLogin = async () => {
    if (!user.trim() || !password.trim()) {
      setError('Por favor ingresa usuario y clave')
      return
    }
    setError('')
    setLoading(true)
    try {
      const userData = await fakeAuthAPI(user, password)
      const otpGenerated = await fakeSendOtpAPI(userData.userId)
      setGeneratedOtp(otpGenerated)
      setStep(2)
      setLoading(false)
    } catch (e) {
      setError(e.message)
      setLoading(false)
    }
  }

  // Verificar OTP paso 2
  const handleVerifyOtp = async () => {
    if (!otp.trim()) {
      setError('Por favor ingresa el código OTP')
      return
    }
    setError('')
    setLoading(true)
    try {
      await fakeVerifyOtpAPI(otp)
      setLoading(false)
      localStorage.setItem('token', 'fake-jwt-token-2fa')
      navigate('/dashboard')
    } catch (e) {
      setError(e.message)
      setLoading(false)
    }
  }

  return (
    <div style={styles.container}>
      {step === 1 && (
        <form
          style={styles.form}
          onSubmit={(e) => {
            e.preventDefault()
            handleLogin()
          }}
        >
          <img src={logo} alt="Logo" style={styles.logo} />
          <h2 style={styles.title}>Iniciar Sesión</h2>

          <input
            style={styles.input}
            type="text"
            placeholder="Usuario"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            disabled={loading}
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Clave"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
          />

          {error && <p style={styles.error}>{error}</p>}

          <button
            style={styles.button}
            type="submit"
            disabled={loading}
          >
            {loading ? 'Validando...' : 'Entrar'}
          </button>
          <p>
          ¿No tienes cuenta?{' '}
          <Link to="/register">Regístro</Link>
          </p>
        </form>
      )}

      {step === 2 && (
        <form
          style={styles.form}
          onSubmit={(e) => {
            e.preventDefault()
            handleVerifyOtp()
          }}
        >
          <h2 style={styles.title}>Verificación en Dos Pasos</h2>
          <p>Ingrese el código OTP enviado</p>
          <input
            style={styles.input}
            type="text"
            placeholder="Código OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            disabled={loading}
          />
          {error && <p style={styles.error}>{error}</p>}
          <button
            style={styles.button}
            type="submit"
            disabled={loading}
          >
            {loading ? 'Verificando...' : 'Verificar'}
          </button>
        </form>
      )}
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
    backgroundImage: `url(${fondo})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  },
  form: {
    backgroundColor: '#fff',
    padding: '40px 50px',
    borderRadius: '10px',
    boxShadow: '0 0 15px rgba(0,0,0,0.3)',
    width: '320px',
    textAlign: 'center',
  },

  logo: {
    display: 'block',
    margin: '0 auto 20px auto',
    width: 210,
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
