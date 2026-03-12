import { Box, Flex, Text } from "@chakra-ui/react";
import {
  colors,
  textStyles,
  space,
  radius,
  layout,
} from "../constants/design-tokens";

const CTA_BUTTONS = [
  { label: "Playstore", variant: "solid" as const, href: "#" },
  { label: "App store", variant: "outline" as const, href: "#" },
];

const ctaButtonStyles = {
  solid: {
    bg: colors.brand.primary,
    borderRadius: radius.sm,
    _hover: { bg: colors.brand.primaryHover },
  },
  outline: {
    border: `1px solid ${colors.text.white}`,
    borderRadius: radius.sm,
    _hover: { bg: colors.bg.buttonHover },
  },
};

export function DownloadCTA() {
  return (
    <Box
      position="relative"
      w="100%"
      h={{ base: "auto", lg: "509px" }}
      minH={{ base: "300px" }}
      bgImage="url(/images/download-cta-bg.png)"
      bgSize="cover"
      backgroundPosition="center"
      _before={{
        content: '""',
        position: "absolute",
        inset: 0,
        bg: colors.bg.ctaOverlay,
      }}
      id="download"
    >
      <Flex
        direction="column"
        align="center"
        justify="center"
        position="relative"
        zIndex={1}
        h="100%"
        gap={{ base: "24px", md: "30px", lg: space.lg }}
        px={{ base: "20px", md: "40px", lg: layout.sectionPadding }}
        py={{ base: "60px", md: "0" }}
      >
        <Flex
          direction="column"
          align="center"
          gap={space.xs}
          maxW={{ base: "100%", md: "59.72%" }}
        >
          <Text
            {...textStyles.h2}
            color={colors.text.white}
            textAlign="center"
            fontSize={{ base: "24px", md: "30px", lg: "40px" }}
          >
            Download the app now.
          </Text>
          <Text
            {...textStyles.h4}
            color={colors.text.white}
            textAlign="center"
            fontSize={{ base: "14px", md: "18px", lg: "24px" }}
          >
            Available on your favorite store. Start your premium experience now
          </Text>
        </Flex>

        <Flex gap={space.sm} flexWrap="wrap" justify="center">
          {CTA_BUTTONS.map((btn) => (
            <a
              key={btn.label}
              href={btn.href}
              style={{ textDecoration: "none" }}
            >
              <Flex
                align="center"
                justify="center"
                px={{ base: "24px", md: "31px" }}
                py={{ base: "12px", md: "18px" }}
                cursor="pointer"
                transition="background-color 0.2s"
                {...ctaButtonStyles[btn.variant]}
              >
                <Text
                  {...textStyles.button}
                  color={colors.text.white}
                  fontSize={{ base: "14px", md: "16px" }}
                >
                  {btn.label}
                </Text>
              </Flex>
            </a>
          ))}
        </Flex>
      </Flex>
    </Box>
  );
}
