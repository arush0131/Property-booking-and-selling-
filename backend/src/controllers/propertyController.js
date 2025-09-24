const { addProperty, getAllProperties, getPropertyById, updateProperty } = require('../models/propertyModel');

async function listProperties(req, res) {
	try {
		const { type } = req.query; // optional filter: 'buy' | 'rent'
		let properties = await getAllProperties();
		if (type) properties = properties.filter(p => p.type === type);
		return res.json(properties);
	} catch (err) {
		return res.status(500).json({ message: 'Failed to fetch properties' });
	}
}

async function addPropertyHandler(req, res) {
	try {
		const { title, description, price, type, location } = req.body;
		if (!title || !price || !type || !location) {
			return res.status(400).json({ message: 'title, price, type, location required' });
		}
		if (!['buy', 'rent'].includes(type)) {
			return res.status(400).json({ message: 'type must be buy or rent' });
		}
		const property = await addProperty({ title, description: description || '', price: Number(price), type, location, ownerId: req.user.id });
		return res.status(201).json(property);
	} catch (err) {
		return res.status(500).json({ message: 'Failed to add property' });
	}
}

async function buyProperty(req, res) {
	try {
		const { id } = req.params;
		const property = await getPropertyById(id);
		if (!property) return res.status(404).json({ message: 'Property not found' });
		if (property.ownerId === req.user.id) return res.status(400).json({ message: 'Cannot buy your own property' });
		if (property.status !== 'available') return res.status(400).json({ message: 'Property not available' });
		const nextStatus = property.type === 'buy' ? 'sold' : 'rented';
		const updated = await updateProperty({ id: property.id, status: nextStatus, buyerId: req.user.id });
		return res.json(updated);
	} catch (err) {
		return res.status(500).json({ message: 'Failed to process purchase' });
	}
}

async function myTransactions(req, res) {
	try {
		const all = await getAllProperties();
		const sold = all.filter(p => p.ownerId === req.user.id && (p.status === 'sold' || p.status === 'rented'));
		const bought = all.filter(p => p.buyerId === req.user.id);
		return res.json({ sold, bought });
	} catch (err) {
		return res.status(500).json({ message: 'Failed to load transactions' });
	}
}

module.exports = { listProperties, addPropertyHandler, buyProperty, myTransactions };


