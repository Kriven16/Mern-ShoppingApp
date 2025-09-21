import { useProductStore } from "../store/product.js";
import { useColorModeValue } from "../components/ui/color-mode.jsx";
import { Toaster, toaster } from "../components/ui/toaster.jsx";
import {
  Box,
  Button,
  Container,
  Heading,
  Input,
  Toast,
  VStack,
} from "@chakra-ui/react";
import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

const CreatePage = () => {
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
  });
  const [loading, setLoading] = useState(false);
  const nav = useNavigate()

  

  const { createProduct } = useProductStore();
  const handleAddProduct = async () => {
  setLoading(true);

  try {
    const { success, message } = await createProduct(newProduct);

    if (!success) {
      toaster.create({
        title: "Error",
        description: message,
        status: "error",
        closable: true,
        duration: 3000,
      });
    } else {
      toaster.create({
        title: "Success",
        description: message,
        status: "success",
        closable: true,
        duration: 3000,
      });

      setNewProduct({ name: "", price: "", image: "" });

      // Wait a short moment so the toast shows before navigation
      setTimeout(() => {
        nav("/");
      }, 2000); // 0.5 seconds
    }
  } catch (err) {
    console.error(err);
    toaster.create({
      title: "Error",
      description: "Something went wrong.",
      status: "error",
      closable: true,
      duration: 3000,
    });
  } finally {
    setTimeout(()=>{

      setLoading(false); // stop loading no matter what
    },1000)
  }
};


  return (
    <Container maxW={1140}>
      <Toaster />

      <VStack gap={8}>
        <Heading as={"h1"} size={"2xl"} textAlign={"center"} mb={8}>
          Create New Product
        </Heading>
        <Box
          w={"full"}
          bg={useColorModeValue("white", "gray.800")}
          p={6}
          rounded={"lg"}
          shadow={"md"}
        >
          <VStack>
            <Input
              placeholder="Product Name"
              name="name"
              value={newProduct.name}
              onChange={(e) => {
                setNewProduct({ ...newProduct, name: e.target.value });
              }}
            />
            <Input
              placeholder="Price"
              name="price"
              type="number"
              value={newProduct.price}
              onChange={(e) =>
                setNewProduct({ ...newProduct, price: e.target.value })
              }
            />
            <Input
              placeholder="Image URL"
              name="image"
              value={newProduct.image}
              onChange={(e) =>
                setNewProduct({ ...newProduct, image: e.target.value })
              }
            />
            <Button colorPalette={"blue"} onClick={handleAddProduct} w={"full"}>
              {loading ? (
                <p>Adding...</p>

              ):(

              <p>Add Product </p>
              )}
            </Button>
          </VStack>
        </Box>
      </VStack>
    </Container>
  );
};

export default CreatePage;

