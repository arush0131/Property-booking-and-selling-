import { useState } from 'react'
import { api } from '../utils/api'
import { useAuth } from '../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'

export default function Signup() {
	const { login } = useAuth()
	const navigate = useNavigate()
	const [form, setForm] = useState({ name:'', email:'', password:'' })
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')

	async function handleSubmit(e) {
		e.preventDefault()
		setLoading(true); setError('')
		try {
			const res = await api.post('/auth/signup', form)
			login(res.data.token, res.data.user)
			navigate('/')
		} catch (err) {
			setError('Signup failed')
		} finally { setLoading(false) }
	}

	return (
		<div className="max-w-md mx-auto">
			<h1 className="text-2xl font-semibold mb-4">Sign Up</h1>
			<form onSubmit={handleSubmit} className="space-y-4">
				<input className="w-full border rounded px-3 py-2" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
				<input className="w-full border rounded px-3 py-2" placeholder="Email" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
				<input className="w-full border rounded px-3 py-2" placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required />
				{error && <p className="text-sm text-red-600">{error}</p>}
				<button disabled={loading} className="btn btn-primary w-full">{loading?'Creating...':'Create Account'}</button>
			</form>
			<p className="text-sm text-gray-600 mt-4">Already have an account? <Link className="text-blue-600" to="/login">Login</Link></p>
		</div>
	)
}
