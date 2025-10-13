const Vendor=require('../models/vendor');
const jwt=require('jsonwebtoken');
const bcrypt=require('bcrypt');
const dotEnv=require('dotenv');
dotEnv.config();
const secretkey = process.env.JWT_SECRET_KEY;




const registerVendor=async(req,res)=>{
    const {username,email,password}=req.body;
    try{
        const vendorEmail=await Vendor.findOne({email});
        if(vendorEmail){
            return res.status(400).json({message:"Vendor already exists"});
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const newVendor=new Vendor({
            username,
            email,
            password:hashedPassword
        });
        await newVendor.save();
        res.status(201).json({message:"Vendor registered successfully"});
        console.log('registerd')
    }catch(error){
        res.status(500).json({message:"Server error"});
    }
}
const vendorLogin=async(req,res)=>{
    const {email,password}=req.body;
    try{
        const vendor=await Vendor.findOne({email});
        if(!vendor||!(await bcrypt.compare(password,vendor.password))){
            return res.status(401).json({message:"Invalid credentials"});
        }

        const token=jwt.sign({vendorId:vendor._id},secretkey,{expiresIn:'1h'});
        const vendorId=vendor._id;
        res.status(200).json({message:"Vendor logged in successfully",token,vendorId});


    }catch(error){
        console.log(error);
        res.status(500).json({message:"Server error"});
    }
}

const getAllVendors=async(req,res)=>{
    try{
        const vendors=await Vendor.find().populate('firm');
        res.status(200).json({vendors});
    }catch(error){
        console.log(error);
        res.status(500).json({message:"Server error"});
    }
}
const getVendorById=async(req,res)=>{
    const vendorId=req.params.jaya;
    try{
        const vendor=await Vendor.findById(vendorId).populate('firm');
        if(!vendor){
            return res.status(404).json({message:"Vendor not found"});
        }
        const vendorfirmId=vendor.firm[0]._id;
        res.status(200).json({vendorfirmId,vendor});
        console.log("vendor",vendor);
        console.log("vendorfirmId",vendorfirmId);
    }catch(error){
        console.log(error);
        res.status(500).json({message:"Server error"});
    }
}

module.exports={registerVendor,vendorLogin,getAllVendors,getVendorById};