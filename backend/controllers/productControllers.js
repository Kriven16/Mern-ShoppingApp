import Product from "../models/product.js";
import mongoose from "mongoose";
//getProducts
export const getProducts =async (req,res) =>{
    try {
        
        const products =  await Product.find()
        res.status(200).json({success:true,data:products})
    } catch (error) {
        console.log("Error fetching all products",error)
        res.status(500).json({success:false,message:"Server Error"})
        
    }


}
//createProducts
export const createProduct = async (req, res) => {
  const product = req.body;

  if (!product.name || !product.price || !product.image) {
    return res
      .status(400)
      .json({ success: false, message: "Please provide all fields" });
  }
  const newProduct = new Product(product);
  try {
    await newProduct.save();
    res.status(201).json({ success: true, data: newProduct });
  } catch (error) {
    console.log("Error in create product :", error.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
}

//deleteProduct
export const deleteProduct = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({success:false,message:"Invalid Product id"})
    }
    
  try {
    const deleteProduct = await Product.findById(id);
    await deleteProduct.deleteOne({_id:id});
    console.log("the id is :" + id);
    res
      .status(200)
      .json({ success: true, message: "Deleted Successfully", deleteProduct });
  } catch (error) {
    console.log("Error deleting product", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
}
//updateProduct
export const updateProduct = async(req,res)=>{
    const {id} = req.params
    const product = req.body
    if (!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({success:false,message:"Invalid Product id"})
    }
    try {
        const updatedProduct =  await Product.findByIdAndUpdate(id,product,{new:true})
        res.status(200).json({success:true,data:product})
        
    } catch (error) {
        console.log(error)
        res.status(500).json({success:false,message:"Server Error"})
        
    }

}