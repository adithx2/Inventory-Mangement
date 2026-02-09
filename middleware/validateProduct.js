const Mylog = (req, res, next) => {
    
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ message: "Request body missing" });
    }
    
    if (req.method === 'POST' && !req.body.product) {
        return res.status(400).json({ message: "Product is required" });
    }

    next()

}


module.exports = { Mylog }