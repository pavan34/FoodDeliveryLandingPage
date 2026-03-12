import { Flex, Text, Image } from "@chakra-ui/react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  colors,
  textStyles,
  layout,
  NAV_LINKS,
} from "../constants/design-tokens";

export function Navbar() {
  const [active] = useState("Home");

  return (
    <Flex
      as="nav"
      w="100%"
      h={{ base: "80px", lg: layout.navHeight }}
      align="center"
      justify="space-between"
      px={{ base: "20px", md: "40px", lg: layout.navPadding }}
    >
      <Link to="/">
        <Image
          src="/images/logo.svg"
          alt="Bella Onojie"
          h={{ base: "60px", lg: "102px" }}
          w="auto"
        />
      </Link>

      <Flex align="center" gap={{ base: "16px", md: "32px", lg: "94px" }}>
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            style={{ textDecoration: "none" }}
          >
            <Text
              {...textStyles.navLink}
              fontSize={{ base: "12px", md: "14px", lg: "16px" }}
              color={
                link.label === active ? colors.brand.primary : colors.text.dark
              }
              cursor="pointer"
              _hover={{ color: colors.brand.primary }}
              transition="color 0.2s"
              textAlign="center"
            >
              {link.label}
            </Text>
          </a>
        ))}
      </Flex>
    </Flex>
  );
}
