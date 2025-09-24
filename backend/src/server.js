const express = require('express');
const cors = require('cors');
const path = require('path');
const authRoutes = require('./routes/authRoutes');
const propertyRoutes = require('./routes/propertyRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
	res.json({ status: 'ok', service: 'property-backend' });
});

app.use('/auth', authRoutes);
app.use('/properties', propertyRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
	console.log(`Backend running on http://localhost:${PORT}`);
});


