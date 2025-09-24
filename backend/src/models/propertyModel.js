const { readJson, writeJson } = require('../utils/fileDb');
const { randomUUID } = require('crypto');

const PROPERTIES_FILE = 'properties.json';

async function getAllProperties() {
	return readJson(PROPERTIES_FILE);
}

async function getPropertyById(id) {
	const properties = await getAllProperties();
	return properties.find(p => p.id === id) || null;
}

async function addProperty({ title, description, price, type, location, ownerId }) {
	const properties = await getAllProperties();
	const property = {
		id: randomUUID(),
		title,
		description,
		price,
		type, // 'buy' | 'rent'
		location: location || '',
		status: 'available', // 'available' | 'sold' | 'rented'
		ownerId,
		buyerId: null,
		createdAt: new Date().toISOString(),
	};
	properties.push(property);
	await writeJson(PROPERTIES_FILE, properties);
	return property;
}

async function updateProperty(updated) {
	const properties = await getAllProperties();
	const index = properties.findIndex(p => p.id === updated.id);
	if (index === -1) return null;
	properties[index] = { ...properties[index], ...updated };
	await writeJson(PROPERTIES_FILE, properties);
	return properties[index];
}

module.exports = {
	getAllProperties,
	getPropertyById,
	addProperty,
	updateProperty,
};


