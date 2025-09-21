import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import Product from "./models/product.js";
import mongoose from "mongoose";
import productRoutes from "./routes/productRoutes.js"
import path from "path"
import { fileURLToPath } from "url";

dotenv.config();//acces the env vairables

const app = express();
const PORT = process.env.PORT  || 5000 
const __dirname = path.resolve()




// middleware to parse JSON body
app.use(express.json()); //allows us to accept json data in the req.body
app.use("/api/products",productRoutes)


if(process.env.NODE_ENV ==='production'){
  app.use(express.static(path.join(__dirname,"/frontend/dist")));

  app.get("*",(req,res)=>{
    res.sendFile(path.join(__dirname,"frontend","dist","index.html"));
  })


}

app.listen(PORT, () => {
  connectDB();
  console.log(`Server started at http://localhost:${PORT}`);
});

// import express from "express";
// import dotenv from "dotenv";
// import { connectDB } from "./config/db.js";
// import mongoose from "mongoose";
// import productRoutes from "./routes/productRoutes.js"
// import path from "path"
// import { fileURLToPath } from "url"; 

// // Define __dirname and __filename for ES module compatibility
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// dotenv.config();//acces the env vairables

// const app = express();
// const PORT = process.env.PORT || 5000 

// // Connect to the database before the server starts listening for requests
// connectDB();

// // middleware to parse JSON body
// app.use(express.json()); //allows us to accept json data in the req.body
// app.use("/api/products",productRoutes)

// if(process.env.NODE_ENV ==='production'){
//   // Serve the static build of the frontend
//   app.use(express.static(path.join(__dirname,"/frontend/dist")));

 
//   app.get('*',(req,res)=>{
//     res.sendFile(path.resolve(__dirname,"frontend","dist","index.html"));
//   })
// }

// app.listen(PORT, () => {
//   console.log(`Server started at http://localhost:${PORT}`);
// });