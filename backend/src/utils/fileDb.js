const fs = require('fs');
const fsp = require('fs').promises;
const path = require('path');

const DATA_DIR = path.join(__dirname, '../../data');

async function ensureDataDir() {
	await fsp.mkdir(DATA_DIR, { recursive: true });
}

function resolveDataPath(fileName) {
	return path.join(DATA_DIR, fileName);
}

async function readJson(fileName) {
	await ensureDataDir();
	const filePath = resolveDataPath(fileName);
	try {
		const content = await fsp.readFile(filePath, 'utf8');
		return JSON.parse(content || '[]');
	} catch (err) {
		if (err.code === 'ENOENT') {
			await writeJson(fileName, []);
			return [];
		}
		throw err;
	}
}

async function writeJson(fileName, data) {
	await ensureDataDir();
	const filePath = resolveDataPath(fileName);
	const tmpPath = `${filePath}.tmp`;
	await fsp.writeFile(tmpPath, JSON.stringify(data, null, 2), 'utf8');
	await fsp.rename(tmpPath, filePath);
}

async function pushItem(fileName, item) {
	const items = await readJson(fileName);
	items.push(item);
	await writeJson(fileName, items);
	return item;
}

module.exports = {
	DATA_DIR,
	readJson,
	writeJson,
	pushItem,
};


