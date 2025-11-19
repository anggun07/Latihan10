const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const authBearer = require('../middlewares/auth.middleware')

// Routing standar REST API
router.get('/', productController.getAllProducts);        // Ambil semua produk
router.get('/:id', productController.getProductById);     // Ambil produk by ID

router.post('/',  authBearer, productController.createProduct);        // Tambah produk baru
router.put('/:id',  authBearer, productController.updateProduct);      // Edit produk
router.delete('/:id',  authBearer, productController.deleteProduct);   // Hapus produk

module.exports = router;