productController=require('../controllers/productController');
const express=require('express');
const router=express.Router();
router.post('/addproduct/:firmId',productController.addProduct);
router.get('/getproducts/:firmId',productController.getproductbyfirm);
router.get('/uploads/:imageName',(req,res)=>{
    const imageName=req.params.imageName;
    res.headersSent('content-type','image/jpeg');
    res.sendFile(path.join(__dirname,'','uploads',imageName));
})
router.delete('/delproduct/:productId',productController.deleteproductbyid);
module.exports=router;