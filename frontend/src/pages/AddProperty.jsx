import { useState } from 'react'
import { api, authHeader } from '../utils/api'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function AddProperty() {
	const { token } = useAuth()
	const navigate = useNavigate()
	const [form, setForm] = useState({ title:'', description:'', price:'', type:'buy', location:'' })
	const [loading, setLoading] = useState(false)

	async function handleSubmit(e) {
		e.preventDefault()
		setLoading(true)
		try {
			await api.post('/properties/add', { ...form, price: Number(form.price) }, { headers: authHeader(token) })
			navigate('/properties')
		} finally { setLoading(false) }
	}

	return (
		<div className="max-w-xl mx-auto">
			<h1 className="text-2xl font-semibold mb-4">Add Property</h1>
			<form onSubmit={handleSubmit} className="space-y-4">
				<input className="w-full border rounded px-3 py-2" placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required />
				<input className="w-full border rounded px-3 py-2" placeholder="Location" value={form.location} onChange={e=>setForm({...form,location:e.target.value})} required />
				<input type="number" className="w-full border rounded px-3 py-2" placeholder="Price" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} required />
				<select className="w-full border rounded px-3 py-2" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
					<option value="buy">Sale</option>
					<option value="rent">Rent</option>
				</select>
				<textarea className="w-full border rounded px-3 py-2" placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} rows={4} />
				<button disabled={loading} className="btn btn-primary w-full">{loading?'Submitting...':'Submit'}</button>
			</form>
		</div>
	)
}
