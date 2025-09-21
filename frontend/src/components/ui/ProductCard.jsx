import React, { useState } from "react";
import { useColorModeValue } from "./color-mode";
import {
  Box,
  Button,
  Dialog,

  Heading,
  HStack,
  IconButton,
  Image,
  Input,
  Text,
  useDisclosure,
  VStack,Stack,Portal,Field,
  CloseButton,
} from "@chakra-ui/react";

import { useRef } from "react"
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import { useProductStore } from "../../store/product.js";
import { Toaster, toaster } from "../ui/toaster.jsx";
import { FaMoon ,FaEdit} from "react-icons/fa";



const ProductCard = ({ product }) => {
  const textColor = useColorModeValue("gray.600", "gray.200");
  const bg = useColorModeValue("white", "gray.800");
  const {deleteProduct,updateProduct} = useProductStore();
  const [open,setOpen]=useState(false);
  const [updatedProduct,setUpdatedProduct]=useState(product)
   const ref = useRef<HTMLInputElement | null>(null)
  const handleDeleteProduct=async(pid)=>{
    const { success, message } = await deleteProduct(pid)
        if (!success) {
          toaster.create({
            title: "Error",
            description: message,
            status: "error",
            closable: true,
            duration:3000,
          });
        } else {
          toaster.create({
            title: "Success",
            description: message,
            status: "success",
            closable: true,
            duration:3000
          });
        }
        
     }; 
     const handleUpdateProduct = async (pid, updatedProduct) => {
		const { success, message } = await updateProduct(pid, updatedProduct);
    setOpen(false)
		
		if (!success) {
			toaster.create({
				title: "Error",
				description: message,
				status: "error",
				duration: 3000,
				isClosable: true,
			});
		} else {
			toaster.create({
				title: "Success",
				description: "Product updated successfully",
				status: "success",
				duration: 3000,
				isClosable: true,
			});
		}
	};

  
  return (
    <Box
      shadow="lg"
      rounded="lg"
      overflow="hidden"
      transition="all 0.3s"
      _hover={{ transform: "translateY(-5px)", shadow: "xl" }}
      bg={bg}
    >
       
      <Image
        src={product.image}
        alt={product.name}
        h={48}
        w="full"
        objectFit="cover"
      />

      <Box p={4}>
        <Heading as="h3" size="md" mb={2}>
          {product.name}
        </Heading>

        <Text fontWeight="bold" fontSize="xl" color={textColor} mb={4}>
          ${product.price}
        </Text>

        <HStack gap={2}>
            
            <IconButton onClick={() => setOpen(true)} bg={"red.300"} ><FaEdit   /></IconButton>
          
          <IconButton bg='blue.300' onClick={()=>(handleDeleteProduct(product._id))}  > <MdDelete/> </IconButton>
        </HStack>
      </Box>

      {/* modal */}
      <Dialog.Root placement={"center"} open={open} initialFocusEl={() => ref.current}>
      
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>Update Product</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body pb="4">
              <Stack gap="4">
                <Field.Root>
                  <Input placeholder="Product Name" value={updatedProduct.name} onChange={(e) => setUpdatedProduct({ ...updatedProduct, name: e.target.value })}/>
                </Field.Root>
                <Field.Root>
                  <Input  placeholder=" Price" value={updatedProduct.price}  onChange={(e) => setUpdatedProduct({ ...updatedProduct, price: e.target.value })}/>
                </Field.Root>
                <Field.Root>
                  
                  <Input  placeholder="Image URL" value={ updatedProduct.image} onChange={(e) => setUpdatedProduct({ ...updatedProduct, image: e.target.value })} />
                </Field.Root>
                <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" onClick={()=>(setOpen(false))} />
            </Dialog.CloseTrigger>
              </Stack>
            </Dialog.Body>
            <Dialog.Footer>
              <Dialog.ActionTrigger asChild>
                <Button onClick={()=>(handleUpdateProduct(product._id,updatedProduct))} >Update</Button>
              </Dialog.ActionTrigger>
              <Button onClick={()=>(setOpen(false))} variant="outline">Cancel</Button>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
      


      
    </Box>
  );
};

export default ProductCard;
