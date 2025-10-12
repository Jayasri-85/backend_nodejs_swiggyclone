const express=require('express');
const dotEnv=require('dotenv');
const mongoose=require('mongoose');
const vendorRoutes=require('./routes/vendorRoutes');
const firmRoutes=require('./routes/firmRoutes');
const productRoutes=require('./routes/productRoutes');
const cors=require('cors');


const app= express();
const PORT=process.env.PORT || 4000;
dotEnv.config();
app.use(cors());
mongoose.connect(process.env.MONGO_URI)
       .then(() =>console.log("mongodb connected success") )
       .catch((error)=>console.log(error))


app.use((express.json()));

app.use('/vendor',vendorRoutes); 
app.use('/firm',firmRoutes); 
app.use('/product',productRoutes);

app.use('/',(req,res)=>{
    res.send("<h1>Welcome to swiggy clone</h1>");
})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});
//https://backend-nodejs-swiggyclone-3.onrender.com/

