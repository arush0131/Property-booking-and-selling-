import { useState } from 'react'
import { api } from '../utils/api'
import { useAuth } from '../context/AuthContext'
import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function Login() {
	const { login } = useAuth()
	const navigate = useNavigate()
	const location = useLocation()
	const redirectTo = location.state?.from?.pathname || '/'
	const [form, setForm] = useState({ email:'', password:'' })
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')

	async function handleSubmit(e) {
		e.preventDefault()
		setLoading(true); setError('')
		try {
			const res = await api.post('/auth/login', form)
			login(res.data.token, res.data.user)
			navigate(redirectTo, { replace: true })
		} catch (err) {
			setError('Invalid credentials')
		} finally { setLoading(false) }
	}

	return (
		<div className="max-w-md mx-auto">
			<h1 className="text-2xl font-semibold mb-4">Login</h1>
			<form onSubmit={handleSubmit} className="space-y-4">
				<input className="w-full border rounded px-3 py-2" placeholder="Email" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
				<input className="w-full border rounded px-3 py-2" placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required />
				{error && <p className="text-sm text-red-600">{error}</p>}
				<button disabled={loading} className="btn btn-primary w-full">{loading?'Logging in...':'Login'}</button>
			</form>
			<p className="text-sm text-gray-600 mt-4">No account? <Link className="text-blue-600" to="/signup">Sign up</Link></p>
		</div>
	)
}
