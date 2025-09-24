import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
	const { isAuthenticated, user, logout } = useAuth()
	const navigate = useNavigate()
	return (
		<header className="bg-white border-b sticky top-0 z-40">
			<div className="container mx-auto px-4 h-16 flex items-center justify-between">
				<Link to="/" className="text-xl font-bold text-blue-700">Property Market</Link>
				<nav className="hidden md:flex gap-6">
					<NavLink to="/" className={({isActive})=>`hover:text-blue-600 ${isActive?'text-blue-700 font-semibold':''}`}>Home</NavLink>
					<NavLink to="/properties" className={({isActive})=>`hover:text-blue-600 ${isActive?'text-blue-700 font-semibold':''}`}>Properties</NavLink>
					<NavLink to="/add" className={({isActive})=>`hover:text-blue-600 ${isActive?'text-blue-700 font-semibold':''}`}>Add Property</NavLink>
					<NavLink to="/transactions" className={({isActive})=>`hover:text-blue-600 ${isActive?'text-blue-700 font-semibold':''}`}>My Transactions</NavLink>
				</nav>
				<div className="flex gap-3">
					{isAuthenticated ? (
						<>
							<span className="hidden sm:inline text-sm text-gray-600">{user?.name}</span>
							<button className="btn btn-outline" onClick={()=>{logout(); navigate('/')}}>Logout</button>
						</>
					) : (
						<>
							<Link to="/login" className="btn btn-outline">Login</Link>
							<Link to="/signup" className="btn btn-primary">Sign Up</Link>
						</>
					)}
				</div>
			</div>
		</header>
	)
}
