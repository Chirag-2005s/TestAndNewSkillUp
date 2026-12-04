const { ProductData } = require("../Models/Product.models.js");



const GetProduct = async(req, res)=>{
    try{

        // const ProductList = await ProductData.find({},{ProductName:1, ProductQty:1, Price:1}).limit;

        const ProductList = await ProductData.find().sort({Price:1});

        res.status(200).json({message:`Product List`, ProductList});
    }
    catch(err){
        res.status(400).json({message:`Error in getting Product data : ${err}`});
    }
};


const speficProduct = async(req, res)=>{
    try{
            const id = req.params.id
            const ProductList = await ProductData.findById(id);

            res.status(200).json({message:`Product List`, ProductList});
    }
    catch(err){
        return res.status(400).json({message:`Error in getting spefic Product data : ${err}`});
    }
}

const PostProduct = async(req, res)=>{
    try{
            const { ProductName, ProductQty, Price, Category, Stock, Status } = req.body;

            const Product = await ProductData({
                ProductName,
                ProductQty,
                Price,
                Category,
                Status,
                Stock
            });

            await Product.save();

            res.status(200).json({message:`New Product Added Successfully..!`})
    }
    catch(err){
        console.log(`Product Controller Error:`,err);
    }
};

module.exports = {PostProduct,GetProduct,speficProduct};