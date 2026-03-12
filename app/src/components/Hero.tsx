import { Box, Flex, Text, Image } from "@chakra-ui/react";
import { colors, textStyles, space, radius } from "../constants/design-tokens";

const HERO_BUTTONS = [
  {
    label: "Playstore",
    href: "#",
    variant: "solid" as const,
  },
  {
    label: "App store",
    href: "#",
    variant: "outline" as const,
  },
];

const buttonStyles = {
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

export function Hero() {
  return (
    <Box position="relative" w="100%">
      {/* Background with overlay */}
      <Box
        position="relative"
        w="100%"
        bgImage="url(/images/hero-bg.png)"
        bgSize="cover"
        backgroundPosition="center"
        _before={{
          content: '""',
          position: "absolute",
          inset: 0,
          bg: colors.bg.heroOverlay,
        }}
        display="flex"
        flexDirection="column"
        alignItems="center"
        px={{ base: "20px", md: "40px", lg: "0" }}
        pt={{ base: space.xl, md: space.xl, lg: "72px" }}
        pb={{ base: space.xl, md: space.xl, lg: "200px" }}
      >
        {/* Text content */}
        <Flex
          direction="column"
          align="center"
          w={{ base: "100%", md: "85%", lg: "69.79%" }}
          zIndex={1}
        >
          <Text
            {...textStyles.h3}
            color={colors.text.light}
            textAlign="center"
            fontSize={{ base: "16px", md: "20px", lg: "24px" }}
          >
            Food app
          </Text>

          <Text
            {...textStyles.h1}
            color={colors.text.white}
            textAlign="center"
            mt={space.xs}
            w={{ base: "100%", md: "90%", lg: "65.07%" }}
            fontSize={{ base: "28px", sm: "36px", md: "42px", lg: "58px" }}
          >
            Why stay hungry when{"\n"}you can order form Bella Onojie
          </Text>

          <Text
            {...textStyles.h4}
            color={colors.text.light}
            textAlign="center"
            mt={space.xs}
            fontSize={{ base: "14px", md: "18px", lg: "24px" }}
          >
            Download the bella onoje's food app now on
          </Text>
        </Flex>

        {/* CTA Buttons */}
        <Flex
          mt={{ base: space.sm, md: space.sm, lg: space["2xl"] }}
          gap={{ base: "16px", md: "24px", lg: "34px" }}
          zIndex={3}
          flexWrap="wrap"
          justify="center"
        >
          {HERO_BUTTONS.map((btn) => (
            <a
              key={btn.label}
              href={btn.href}
              style={{ textDecoration: "none" }}
            >
              <Flex
                justify="center"
                align="center"
                px={{ base: "24px", md: "31px" }}
                py={{ base: "12px", md: "18px" }}
                cursor="pointer"
                transition="background-color 0.2s"
                {...buttonStyles[btn.variant]}
              >
                <Text
                  {...textStyles.button}
                  color={colors.text.white}
                  textAlign="center"
                  fontSize={{ base: "14px", md: "16px" }}
                >
                  {btn.label}
                </Text>
              </Flex>
            </a>
          ))}
        </Flex>
      </Box>

      {/* Food illustration — flows naturally, negative margin creates overlap */}
      <Image
        src="/images/hero-food.svg"
        alt="Food illustration"
        display={{ base: "none", lg: "block" }}
        w="45%"
        maxW="650px"
        mx="auto"
        mt={{ lg: "-300px" }}
        position="relative"
        zIndex={2}
        pointerEvents="none"
      />
    </Box>
  );
}
