import { useState } from 'react'
import CoverArt from '../components/CoverArt'
import { platforms } from '../data/app'

const fields = [
  ['username', 'Username', 'text', 'yuzupepper'],
  ['email', 'Email address', 'email', 'hello@example.com'],
  ['password', 'Password', 'password', '••••••••'],
]

export default function AuthPage({ mode, go }) {
  const signup = mode === 'signup'
  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const [error, setError] = useState('')

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }
  const submit = (e) => {
    e.preventDefault()
    if (!/^[a-z0-9._]{3,20}$/i.test(form.username)) return setError('Username must be 3–20 letters, numbers, dots or underscores.')
    if (signup && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) return setError('Enter a valid email address, like name@example.com.')
    if (form.password.length < 6) return setError('Password must be at least 6 characters.')
    go('dash')
  }

  return (
    <div className="auth-bg grid min-h-screen items-center gap-10 px-6 py-10 lg:grid-cols-2 lg:px-[10vw]">
      <div>
        <h1 className="text-6xl font-extrabold lg:text-7xl">SCROBBL.</h1>
        <p className="mt-4 text-3xl font-bold">Your music data, unlocked.</p>
        <p className="mt-6 max-w-md text-muted">
          Connect your favorite streaming platforms to instantly generate deep-dive analytics, taste evolution graphs, and lifelong listening habits.
        </p>
      </div>
      <form onSubmit={submit} noValidate className="w-full max-w-[480px] rounded-3xl border border-line bg-card p-8 lg:justify-self-end">
        <h2 className="text-2xl font-bold">{signup ? 'Join SCROBBL.' : 'Welcome back'}</h2>
        <p className="text-sm text-muted">{signup ? 'Start tracking your music data today.' : 'Log in to your Scrobbl dashboard.'}</p>
        {fields.filter(([name]) => signup || name !== 'email').map(([name, text, type, placeholder]) => (
          <div key={name}>
            <label htmlFor={name} className="mb-1.5 mt-4 block text-xs font-bold text-muted">{text}</label>
            <input
              id={name} name={name} type={type} placeholder={placeholder} value={form[name]} onChange={update}
              className="w-full rounded-xl border border-line bg-bg px-4 py-3 text-sm outline-none placeholder:text-muted focus:border-accent"
            />
          </div>
        ))}
        {error && <p role="alert" className="mt-3 text-sm text-pink">{error}</p>}
        <button className={`mt-5 w-full rounded-full py-3 text-sm font-bold ${signup ? 'bg-accent text-black' : 'bg-fg text-bg'}`}>
          {signup ? 'Create account' : 'Log in'}
        </button>
        <div className="my-5 flex items-center gap-3 text-xs font-bold text-muted">
          <i className="h-px flex-1 bg-line" />Or quick sync setup<i className="h-px flex-1 bg-line" />
        </div>
        <div className="space-y-3">
          {platforms.map((p) => (
            <button type="button" key={p.id} onClick={() => go('dash')} className="flex w-full items-center gap-3 rounded-full border border-line px-4 py-2.5 text-sm font-bold hover:border-accent">
              <CoverArt src={p.logo} name={p.name} size={28} radius="rounded-lg" />
              <span className="flex-1 pr-7 text-center">Continue with {p.name}</span>
            </button>
          ))}
        </div>
        <p className="mt-4 text-center text-sm text-muted">
          {signup ? 'Already have an account? ' : 'No account yet? '}
          <button type="button" className="text-accent" onClick={() => go(signup ? 'login' : 'signup')}>
            {signup ? 'Log in here' : 'Sign up here'}
          </button>
        </p>
      </form>
    </div>
  )
}
