const getProducts = async (req, res) => {

    res.json({
        message: "All Products API"
    });

};

const getProductById = async (req, res) => {

    res.json({
        message: "Single Product API"
    });

};

module.exports = {
    getProducts,
    getProductById
};