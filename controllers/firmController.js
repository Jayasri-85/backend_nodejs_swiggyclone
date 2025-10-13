const Firm=require('../models/firm');
const Vendor=require('../models/vendor');
const multer=require('multer');
const path=require('path');
const verifyToken=require('../middlewares/verifyToken');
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

const addFirm=async(req,res)=>{
    try{
        console.log(req.vendorId)
    }
    catch(error){
        console.log("firmerror",error);
    }
    try{
    const {firmname,area,category,region,offer}=req.body;

    const image = req.file ? req.file.filename : undefined;

    if(!req.vendorId){
        return res.status(401).json({message:"Unauthorized"});
    }
    const vendor=await Vendor.findById(req.vendorId);

        
    if(!vendor){
        return res.status(404).json({message:"Vendor not found"});
    }
    const existingFirm=await Firm.findOne({firmname});
    if(existingFirm){
        return res.status(400).json({message:"Firm already exists"});
    }
    if(vendor.firm.length>=1){
        return res.status(400).json({message:"Vendor can add only one firm"});
    }
    const newFirm=new Firm({
        firmname,
        area,
        category,
        region,
        offer,
        image,
        vendor:vendor._id
    });
    await newFirm.save();
    const firmId=newFirm._id;
    vendor.firm.push(newFirm._id);
    await vendor.save();
    res.status(201).json({message:"Firm added successfully",firm:newFirm,firmId});
    }catch(error){
        console.log(error);
        res.status(500).json({message:"Server error"});
    }
}
const deletefirmbyid=async(req,res)=>{
    const firmId=req.params.firmId;

    try{
        const firm=await Firm.findById(firmId);
        if(!firm){
            return res.status(404).json({message:"Firm not found"});
        }
        await Firm.findByIdAndDelete(firmId);
        res.status(200).json({message:"Firm deleted successfully"});
    }catch(error){
        console.log(error);
        res.status(500).json({message:"Server error"});
    }
}
module.exports = {addFirm: [ upload.single('image'),verifyToken, addFirm], deletefirmbyid};