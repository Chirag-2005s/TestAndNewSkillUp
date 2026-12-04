const { ProductData } = require("../Models/Product.models.js");

const ProductMiddleware = async(req, res, next)=>{
    const { ProductName, ProductQty, Price, Category, Stock, Status } = req.body;

    if(!ProductName || !ProductQty || !Price || !Category || !Stock || !Status){
               return res.status(501).json({
                message:`All fields must be filled in, so please check all of them.`,
                success:false
            })
            };

     const ProductExist = await ProductData.findOne({ProductName});
            
                        if(ProductExist){
                           return res.status(400).json({message:`this Product is already exist.`})
                        };

            next();
}

module.exports = ProductMiddleware;