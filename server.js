require('dotenv').config();

const express = require('express');
const app = express();
const PORT = 8001;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello, World');
});

// User Routes
const userRoutes = require('./routes/user.routes');
app.use('/api/users', userRoutes);

// Product Routes
const productRoutes = require('./routes/product.routes');
app.use('/api/products', productRoutes);

const authRoutes = require('./routes/auth.routes');
app.use('/api/auth', authRoutes);

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
