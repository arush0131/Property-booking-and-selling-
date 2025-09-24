import { useEffect, useState } from 'react'
import { api, authHeader } from '../utils/api'
import { useAuth } from '../context/AuthContext'

export default function Properties() {
	const { token, isAuthenticated } = useAuth()
	const [items, setItems] = useState([])
	const [loading, setLoading] = useState(true)
	const [type, setType] = useState('') // '' | 'buy' | 'rent'

	useEffect(() => {
		let url = '/properties'
		if (type) url += `?type=${type}`
		setLoading(true)
		api.get(url).then(res => setItems(res.data)).catch(()=>{}).finally(()=>setLoading(false))
	}, [type])

	async function handleBuy(id) {
		if (!isAuthenticated) return;
		await api.post(`/properties/buy/${id}`, {}, { headers: authHeader(token) })
		const refreshed = await api.get('/properties')
		setItems(refreshed.data)
	}

	return (
		<div className="space-y-4">
			<div className="flex items-center justify-between">
				<h1 className="text-2xl font-semibold">Properties</h1>
				<div className="flex gap-2">
					<select value={type} onChange={e=>setType(e.target.value)} className="border rounded px-3 py-2">
						<option value="">All</option>
						<option value="buy">Buy</option>
						<option value="rent">Rent</option>
					</select>
				</div>
			</div>
			{loading ? <p>Loading...</p> : (
				<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
					{items.map(p => (
						<div key={p.id} className="bg-white rounded-lg border p-4 space-y-2">
							<h3 className="font-semibold">{p.title}</h3>
							<p className="text-sm text-gray-600">{p.location || 'N/A'}</p>
							<p className="font-medium">${Number(p.price).toLocaleString()}</p>
							<div className="flex items-center justify-between">
								<span className={`text-xs px-2 py-1 rounded-full ${p.status==='available'?'bg-green-100 text-green-700': p.status==='sold'?'bg-red-100 text-red-700':'bg-yellow-100 text-yellow-700'}`}>{p.status}</span>
								<button disabled={!isAuthenticated || p.status!=='available'} onClick={()=>handleBuy(p.id)} className="btn btn-primary disabled:opacity-50">
									{p.type==='rent'?'Rent':'Buy'}
								</button>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	)
}
