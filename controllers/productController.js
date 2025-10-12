const Product=require('../models/product');

const multer=require('multer');
const Firm=require('../models/firm');
const path=require('path');
const storage = multer.diskStorage({
  
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  
  filename: (req, file, cb)=> {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });
const addProduct=async(req,res)=>{
    try{
    const {productname,price,category,bestseller,description,firm}=req.body;
    const image = req.file ? req.file.filename : undefined;
    const firmId=req.params.firmId;
    const firmData=await Firm.findById(firmId);
    if(!firmData){
        return res.status(404).json({message:"Firm not found"});
    }
    const product=new Product({
        productname,
        price,
        category,
        image,
        bestseller,
        description,
        firm:firmData._id
    });
     const savedproduct=await product.save();
     firmData.products.push(savedproduct._id);
    await firmData.save();
    res.status(201).json({message:"Product added successfully",product});
  }
    catch(error){
        console.log("producterror",error);
        res.status(500).json({message:"Server error"});
    }
  }
const getproductbyfirm=async(req,res)=>{
  try{
    const firmId=req.params.firmId;
    const firm=await Firm.findById(firmId).populate('products');
    if(!firm){
        return res.status(404).json({message:"Firm not found"});
    }
    const products=firm.products;
    if(products.length===0){
        return res.status(404).json({message:"No products found for this firm"});
    }
    res.status(200).json(products);
  }
  catch(error){
    console.log("getproducterror",error);
    res.status(500).json({message:"Server error"});
  }
    
}
const deleteproductbyid=async(req,res)=>{
  try{
    const productId=req.params.productId;
    const deletedproduct=await Product.findById(productId);
    if(!deletedproduct){
      return res.status(404).json({message:"product not found"});
    }
    await Product.findByIdAndDelete(productId);
    res.status(200).json({message:"product deleted successfully"});

  }
  catch(error){
    console.log("deleteproducterror",error);
    res.status(500).json({message:"server error"});
  }
}
module.exports={addProduct:[upload.single('image'),addProduct],getproductbyfirm,deleteproductbyid};