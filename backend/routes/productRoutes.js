import express from "express";

import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from "../controllers/productControllers.js";
const router = express.Router();

//get all products
router.get("/", getProducts);
//create new product
router.post("/", createProduct);
//delete a product
router.delete("/:id", deleteProduct);
//update a product

router.put("/:id", updateProduct);

export default router;
