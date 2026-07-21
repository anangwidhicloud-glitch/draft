import { FormEvent, useState } from 'react'
import { ArrowLeft, Eye, EyeOff, LockKeyhole, ShieldCheck } from 'lucide-react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { authenticateAdmin, isAdminAuthenticated } from '../lib/contentStore'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  if (isAdminAuthenticated()) {
    return <Navigate to="/admin" replace />
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (authenticateAdmin(password)) {
      navigate('/admin', { replace: true })
      return
    }
    setError('Password tidak sesuai. Periksa file .env Anda.')
  }

  return (
    <main className="admin-login-page">
      <div className="admin-login-glow admin-login-glow-one" />
      <div className="admin-login-glow admin-login-glow-two" />
      <Link className="admin-back-link" to="/">
        <ArrowLeft size={17} /> Kembali ke website
      </Link>
      <section className="admin-login-card">
        <div className="admin-login-badge">
          <ShieldCheck size={24} />
        </div>
        <span className="admin-overline">CONTENT MANAGEMENT</span>
        <h1>Masuk ke Admin SIPRIMA</h1>
        <p>Kelola semua teks, layanan, kontak, gambar, dan tampilan website tanpa database.</p>
        <form onSubmit={submit}>
          <label htmlFor="password">Password Admin</label>
          <div className="password-input-wrap">
            <LockKeyhole size={18} />
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(event) => {
                setPassword(event.target.value)
                setError('')
              }}
              placeholder="Masukkan password"
              autoFocus
            />
            <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label="Tampilkan password">
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {error && <div className="login-error">{error}</div>}
          <button className="admin-login-button" type="submit">
            Masuk ke Dashboard
          </button>
        </form>
        <small>Password awal: <strong>admin123</strong>. Ubah melalui file <code>.env</code>.</small>
      </section>
    </main>
  )
}
