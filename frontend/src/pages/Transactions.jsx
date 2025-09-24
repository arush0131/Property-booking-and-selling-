import { useEffect, useState } from 'react'
import { api, authHeader } from '../utils/api'
import { useAuth } from '../context/AuthContext'

export default function Transactions() {
	const { token } = useAuth()
	const [data, setData] = useState({ bought: [], sold: [] })
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		setLoading(true)
		api.get('/properties/my-transactions', { headers: authHeader(token) })
			.then(res => setData(res.data))
			.finally(()=>setLoading(false))
	}, [token])

	if (loading) return <p>Loading...</p>

	return (
		<div className="space-y-8">
			<section>
				<h2 className="text-xl font-semibold mb-3">Bought Properties</h2>
				<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
					{data.bought.length===0 && <p className="text-gray-600">No bought properties.</p>}
					{data.bought.map(p => (
						<div key={p.id} className="bg-white rounded-lg border p-4 space-y-2">
							<h3 className="font-semibold">{p.title}</h3>
							<p className="text-sm text-gray-600">{p.location || 'N/A'}</p>
							<p className="font-medium">${Number(p.price).toLocaleString()}</p>
							<span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700">{p.type==='rent'?'Rented':'Bought'}</span>
						</div>
					))}
				</div>
			</section>
			<section>
				<h2 className="text-xl font-semibold mb-3">Sold Properties</h2>
				<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
					{data.sold.length===0 && <p className="text-gray-600">No sold properties.</p>}
					{data.sold.map(p => (
						<div key={p.id} className="bg-white rounded-lg border p-4 space-y-2">
							<h3 className="font-semibold">{p.title}</h3>
							<p className="text-sm text-gray-600">{p.location || 'N/A'}</p>
							<p className="font-medium">${Number(p.price).toLocaleString()}</p>
							<span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">{p.type==='rent'?'Rented Out':'Sold'}</span>
						</div>
					))}
				</div>
			</section>
		</div>
	)
}
