const fs = require('fs')
const PRODUCT__FILE = './data/products.json'

const getProducts = () => {

    const data = fs.readFileSync(PRODUCT__FILE, 'utf-8')
    return JSON.parse(data)
}

// Add products

const createProduct = (req, res) => {

    const products = getProducts()

    const newProduct = {

        id: products.length + 1,
        ...req.body
    }
    products.push(newProduct)

    fs.writeFileSync(PRODUCT__FILE, JSON.stringify(products, null, 2))

    res.status(201).json({ message: "Product added succesfully", product: newProduct })

};


// Get products

const productlist = (req, res) => {

    const products = getProducts()

    res.status(200).json(products)
}

// Delete product

const deleteProduct = (req, res) => {

    const products = getProducts();
    const id = req.params.id;

    const index = products.findIndex(p => p.id == id);

    if (index === -1) {
        return res.status(404).json({ message: "Product not found" });
    }

    const deletedProduct = products.splice(index, 1)[0];

    fs.writeFileSync(PRODUCT__FILE, JSON.stringify(products, null, 2));

    res.status(200).json({ message: "Product deleted successfully", product: deletedProduct });
};

// Update product

const updateProduct = (req, res) => {

    const products = getProducts()

    const id = Number(req.params.id)

     const index = products.findIndex(p => p.id == id)
    if (index === -1) {

        return res.status(404).json({ message: "Product not found" })
    }

    products[index] = { ...products[index], ...req.body };

    fs.writeFileSync(PRODUCT__FILE, JSON.stringify(products, null, 2))


    res.status(200).json({ message: "Product updated", product: products[index] })
}


module.exports = { productlist, createProduct, deleteProduct, updateProduct }


