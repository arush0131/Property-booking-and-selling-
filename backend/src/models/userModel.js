const { readJson, writeJson } = require('../utils/fileDb');
const { randomUUID } = require('crypto');

const USERS_FILE = 'users.json';

async function getAllUsers() {
	return readJson(USERS_FILE);
}

async function findUserByEmail(email) {
	const users = await getAllUsers();
	return users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
}

async function findUserById(id) {
	const users = await getAllUsers();
	return users.find(u => u.id === id) || null;
}

async function createUser({ name, email, passwordHash }) {
	const users = await getAllUsers();
	const newUser = {
		id: randomUUID(),
		name,
		email,
		passwordHash,
		createdAt: new Date().toISOString(),
	};
	users.push(newUser);
	await writeJson(USERS_FILE, users);
	return newUser;
}

module.exports = {
	getAllUsers,
	findUserByEmail,
	findUserById,
	createUser,
};


