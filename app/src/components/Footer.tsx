import { Box, Flex, Text, Image } from "@chakra-ui/react";
import {
  colors,
  textStyles,
  space,
  layout,
  SOCIAL_LINKS,
} from "../constants/design-tokens";

export function Footer() {
  return (
    <Box bg={colors.bg.white} w="100%" py={{ base: "20px", md: "28px" }}>
      <Flex
        align="center"
        justify={{ base: "center", md: "space-between" }}
        maxW={layout.contentWidth}
        mx="auto"
        px={{ base: "20px", md: "40px", lg: layout.sectionPadding }}
        direction={{ base: "column", md: "row" }}
        gap={{ base: "16px", md: "0" }}
      >
        <Image
          src="/images/footer-logo.svg"
          alt="Bella Onojie"
          h={{ base: "50px", md: "60px", lg: "78px" }}
          w="auto"
        />

        <Flex align="center" gap={space.md}>
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.alt}
              href={link.href}
              style={{ cursor: "pointer", transition: "opacity 0.2s" }}
            >
              <Image
                src={link.icon}
                alt={link.alt}
                w={{ base: "32px", md: "36px", lg: "41px" }}
                h={{ base: "32px", md: "36px", lg: "41px" }}
              />
            </a>
          ))}
        </Flex>

        <Text
          {...textStyles.caption}
          color={colors.text.muted}
          fontSize={{ base: "10px", md: "12px" }}
        >
          Copyright 2020 Bella Onojie.com
        </Text>
      </Flex>
    </Box>
  );
}
