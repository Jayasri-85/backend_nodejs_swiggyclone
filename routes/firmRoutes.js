const express = require('express');
const router = express.Router();
const firmController = require('../controllers/firmController');
const verifyToken = require('../middlewares/verifyToken');


router.post('/addfirm',verifyToken, firmController.addFirm);
router.get('/uploads/:imageName',(req,res)=>{
    const imageName=req.params.imageName;
    res.headersSent('content-type','image/jpeg');
    res.sendFile(path.join(__dirname,'','uploads',imageName));
})
router.delete('/delfirm/:firmId',firmController.deletefirmbyid);

module.exports = router;