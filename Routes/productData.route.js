const express = require("express");
const router = express.Router();
const {PostProduct,GetProduct,speficProduct} = require('../controller/ProductSchema.controller.js')
const ProductMiddleware = require('../Middleware/Product.middleware.js');

router.post("/ProductData",ProductMiddleware,PostProduct);
router.get("/Products",GetProduct);
router.get("/Products/:id",speficProduct);

module.exports = router;