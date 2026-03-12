import { Box, Flex, Text, Image } from "@chakra-ui/react";
import {
  colors,
  textStyles,
  space,
  layout,
  FEATURES,
} from "../constants/design-tokens";

interface FeatureSectionProps {
  subtitle: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  imageOnLeft: boolean;
}

function FeatureSection({
  subtitle,
  title,
  description,
  imageSrc,
  imageAlt,
  imageOnLeft,
}: FeatureSectionProps) {
  return (
    <Flex
      w="100%"
      maxW={layout.maxWidth}
      mx="auto"
      minH={{ base: "auto", lg: "600px" }}
      px={{ base: "20px", md: "40px", lg: layout.navPadding }}
      py={{ base: "40px", md: "40px", lg: "0" }}
      align="center"
      justify="space-between"
      direction={{ base: "column", md: imageOnLeft ? "row" : "row-reverse" }}
      gap={{ base: "32px", md: "24px", lg: space.xl }}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        w={{ base: "180px", md: "220px", lg: "380px" }}
        h={{ base: "320px", md: "400px", lg: "680px" }}
        objectFit="contain"
        flexShrink={0}
      />
      <Flex
        direction="column"
        gap={space.xs}
        maxW={{ base: "100%", md: "50%", lg: "39.44%" }}
        justify="center"
        textAlign={{ base: "center", md: "left" }}
      >
        <Text
          {...textStyles.h3}
          color={colors.brand.primary}
          fontSize={{ base: "18px", md: "20px", lg: "24px" }}
        >
          {subtitle}
        </Text>
        <Text
          {...textStyles.h2}
          color={colors.text.dark}
          whiteSpace="pre-line"
          fontSize={{ base: "24px", md: "28px", lg: "40px" }}
        >
          {title}
        </Text>
        <Text
          {...textStyles.h4}
          color={colors.text.secondary}
          whiteSpace="pre-line"
          fontSize={{ base: "16px", md: "18px", lg: "24px" }}
        >
          {description}
        </Text>
      </Flex>
    </Flex>
  );
}

export function Features() {
  return (
    <Box bg={colors.bg.white} id="product">
      <Flex
        justify="center"
        maxW={layout.maxWidth}
        mx="auto"
        mt={{ base: "20px", md: "40px", lg: space.xl }}
      >
        <Box w={layout.dividerWidth} h="3px" bg={colors.bg.divider} />
      </Flex>

      <Flex
        maxW={layout.maxWidth}
        mx="auto"
        py={{ base: "40px", md: "60px", lg: space["2xl"] }}
        justify="center"
      >
        <Text
          {...textStyles.sectionTitle}
          color={colors.text.black}
          opacity={0.8}
          fontSize={{ base: "28px", md: "34px", lg: "44px" }}
          textAlign="center"
        >
          How the app works
        </Text>
      </Flex>

      {FEATURES.map((feature) => (
        <FeatureSection
          key={feature.subtitle}
          subtitle={feature.subtitle}
          title={feature.title}
          description={feature.description}
          imageSrc={feature.imageSrc}
          imageAlt={feature.imageAlt}
          imageOnLeft={feature.imageOnLeft}
        />
      ))}
    </Box>
  );
}
