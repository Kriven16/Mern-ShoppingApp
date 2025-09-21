import { Button, Container, Flex, HStack, Text } from "@chakra-ui/react";
import React from "react";
import { Link } from "react-router-dom";

import { Icon } from "@chakra-ui/react";
import { FaPlusSquare } from "react-icons/fa";
import { FaMoon, FaSun } from "react-icons/fa";
import { useColorMode } from "./color-mode";

const Nav = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  return (
    <Container maxW={"1140px"} px={4}>
      <Flex
        h={16}
        alignItems={"center"}
        justifyContent={"space-between"}
        flexDir={{ base: "column", sm: "row" }}
      >
        <Text
          fontSize={{ base: "22px", sm: "28px" }}
          fontWeight={"bold"}
          textTransform={"uppercase"}
          textAlign={"center"}
          bgGradient="to-r"
          gradientFrom="cyan.400"
          gradientTo="blue.500"
          bgClip={"text"}
        >
          <Link to={"/"}>Product Store 🛒</Link>
        </Text>
        <HStack gap={2} alignItems={"center"}>
          <Link to={"/create"}>
            <Button bg={"gray.400"}>
              <Icon>
                <FaPlusSquare fontSize={20}  />
              </Icon>
            </Button>
          </Link>

          <Button bg={"gray.400"}  onClick={toggleColorMode}>
            {colorMode === "light" ? <FaMoon  /> : <FaSun />}
          </Button>
        </HStack>
      </Flex>
    </Container>
  );
};

export default Nav;
