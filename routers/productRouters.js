const express = require('express')
const { productlist, createProduct, deleteProduct, updateProduct } = require('../controllers/productController')
const { Mylog } = require('../middleware/validateProduct')
const productRouters = express.Router()

productRouters.get('/', productlist)

productRouters.post('/', Mylog, createProduct)

productRouters.delete('/:id', deleteProduct)

productRouters.put('/:id', Mylog, updateProduct)

module.exports = productRouters