const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const CustomerRoutes = require('./src/routes/CustomerRoutes');
const ProductRoutes = require('./src/routes/ProductRoutes');


dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/customers', CustomerRoutes);
app.use('/api/products', ProductRoutes);

const PORT = process.env.PORT;
app.listen(PORT, () => {
	console.log(`server is listening to ${PORT}`)
});