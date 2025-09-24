import { Link } from 'react-router-dom'

const featured = [
	{ id: 'f1', title: 'Modern Apartment', location: 'Downtown', price: 120000, status: 'available' },
	{ id: 'f2', title: 'Cozy Cottage', location: 'Greenville', price: 80000, status: 'available' },
	{ id: 'f3', title: 'Beach House', location: 'Seaside', price: 250000, status: 'sold' },
]

export default function Home() {
	return (
		<div className="space-y-10">
			<section className="text-center space-y-4">
				<h1 className="text-3xl sm:text-4xl font-bold">Buy, Rent, and Sell Properties Easily</h1>
				<p className="text-gray-600 max-w-2xl mx-auto">Discover your next home or list your property in minutes.</p>
				<div className="flex flex-wrap justify-center gap-3">
					<Link to="/login" className="btn btn-outline">Login</Link>
					<Link to="/signup" className="btn btn-primary">Sign Up</Link>
					<Link to="/properties" className="btn btn-secondary">Browse Properties</Link>
					<Link to="/add" className="btn btn-outline">Add Property</Link>
				</div>
			</section>

			<section className="space-y-4">
				<div className="flex items-center justify-between">
					<h2 className="text-2xl font-semibold">Featured Properties</h2>
					<Link to="/properties" className="text-blue-600 hover:underline">View all</Link>
				</div>
				<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
					{featured.map(p => (
						<div key={p.id} className="bg-white rounded-lg border p-4 space-y-2">
							<h3 className="font-semibold">{p.title}</h3>
							<p className="text-sm text-gray-600">{p.location}</p>
							<p className="font-medium">${p.price.toLocaleString()}</p>
							<span className={`text-xs px-2 py-1 rounded-full ${p.status==='available'?'bg-green-100 text-green-700':'bg-gray-100 text-gray-700'}`}>{p.status}</span>
						</div>
					))}
				</div>
			</section>
		</div>
	)
}
