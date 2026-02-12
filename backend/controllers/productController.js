const ProductModel = require('../models/productModel');
const productModel = require('../models/productModel')


//Get products API  -  /api/v1/products
exports.getProducts = async (req,res,next)=>{
   const query =  req.query.keyword ? {name:{
        $regex:req.query.keyword,
        $options:'i'
    }
    }:{}
   const products =  await productModel.find(query)
    res.json({
        success:true,
        products
    })
};

//Get SIngle product API - /api/v1/product:id 
exports.getSingleProduct=async (req,res,next)=>
{
    try{
        const product =  await ProductModel.findById(req.params.id);
     
         res.json({
             success:true,
             product
         })
    }
    catch(err){
        res.status(404).json({
            success:false,
            message:'unable to get product with that id'
        })
    }

}