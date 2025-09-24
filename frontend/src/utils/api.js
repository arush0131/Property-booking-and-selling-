import axios from 'axios'
import { useAuth } from '../context/AuthContext'

export const api = axios.create({
	baseURL: '/',
})

export function authHeader(token) {
	return token ? { Authorization: `Bearer ${token}` } : {}
}
