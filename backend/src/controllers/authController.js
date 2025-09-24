const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { findUserByEmail, createUser } = require('../models/userModel');
const { JWT_SECRET } = require('../middleware/authMiddleware');

function signToken(user) {
	return jwt.sign({ id: user.id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
}

async function signup(req, res) {
	try {
		const { name, email, password } = req.body;
		if (!name || !email || !password) {
			return res.status(400).json({ message: 'name, email, password required' });
		}
		const existing = await findUserByEmail(email);
		if (existing) {
			return res.status(409).json({ message: 'Email already registered' });
		}
		const passwordHash = await bcrypt.hash(password, 10);
		const user = await createUser({ name, email, passwordHash });
		const token = signToken(user);
		return res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email } });
	} catch (err) {
		return res.status(500).json({ message: 'Signup failed' });
	}
}

async function login(req, res) {
	try {
		const { email, password } = req.body;
		if (!email || !password) {
			return res.status(400).json({ message: 'email, password required' });
		}
		const user = await findUserByEmail(email);
		if (!user) return res.status(401).json({ message: 'Invalid credentials' });
		const ok = await bcrypt.compare(password, user.passwordHash);
		if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
		const token = signToken(user);
		return res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
	} catch (err) {
		return res.status(500).json({ message: 'Login failed' });
	}
}

module.exports = { signup, login };


