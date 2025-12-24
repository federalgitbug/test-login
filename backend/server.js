const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const inMemory = require('./config/inmemory');

const app = express();
app.use(cors());
app.use(express.json());

(async () => {
	try {
		let uri = null;
		if (process.env.USE_INMEM_DB === 'true') {
			uri = await inMemory.start();
			console.log('Started in-memory MongoDB');
		}

		await connectDB(uri);

		app.use('/api/auth', authRoutes);

		const PORT = process.env.PORT || 5000;
		app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
	} catch (err) {
		console.error('Failed to start server', err);
		process.exit(1);
	}
})();
