const express = require('express')
const cors = require('cors');
const productRouters = require('./routers/productRouters')

const app = express()
app.use(express.json())

app.use(cors());
app.use('/getProducts', productRouters)

app.listen(3000, () => {

    console.log("Server started...")
})