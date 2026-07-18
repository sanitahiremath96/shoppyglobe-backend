const addToCart = async (req, res) => {

    res.json({
        message: "Add To Cart API"
    });

};

const updateCart = async (req, res) => {

    res.json({
        message: "Update Cart API"
    });

};

const deleteCart = async (req, res) => {

    res.json({
        message: "Delete Cart API"
    });

};

module.exports = {
    addToCart,
    updateCart,
    deleteCart
};