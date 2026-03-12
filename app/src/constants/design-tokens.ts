/** Centralized design tokens extracted from Figma */

export const colors = {
  brand: {
    primary: "#FA4A0C",
    primaryHover: "#D93D08",
  },
  text: {
    dark: "#252B42",
    secondary: "#5C5C5C",
    muted: "#737373",
    light: "#F6F6F6",
    white: "#FFFFFF",
    black: "#000000",
  },
  bg: {
    white: "#FFFFFF",
    divider: "#E4E4E4",
    heroOverlay: "rgba(23, 16, 16, 0.6)",
    ctaOverlay: "rgba(37, 43, 66, 0.4)",
    buttonHover: "rgba(255, 255, 255, 0.1)",
  },
  shadow: {
    button: "0px 10px 30px 0px rgba(183, 50, 39, 0.2)",
  },
} as const;

export const fonts = {
  montserrat: "'Montserrat', sans-serif",
  poppins: "'Poppins', sans-serif",
  roboto: "'Roboto', sans-serif",
} as const;

/** Reusable text style presets matching Figma type scale */
export const textStyles = {
  h1: {
    fontFamily: fonts.poppins,
    fontWeight: "700",
    fontSize: "58px",
    lineHeight: "1.38em",
    letterSpacing: "0.34%",
  },
  h2: {
    fontFamily: fonts.montserrat,
    fontWeight: "700",
    fontSize: "40px",
    lineHeight: "1.43em",
    letterSpacing: "0.5%",
  },
  h3: {
    fontFamily: fonts.montserrat,
    fontWeight: "700",
    fontSize: "24px",
    lineHeight: "1.5em",
    letterSpacing: "0.42%",
  },
  h4: {
    fontFamily: fonts.montserrat,
    fontWeight: "500",
    fontSize: "24px",
    lineHeight: "1.58em",
    letterSpacing: "0.83%",
  },
  sectionTitle: {
    fontFamily: fonts.poppins,
    fontWeight: "600",
    fontSize: "44px",
    lineHeight: "0.82em",
    letterSpacing: "0.23%",
  },
  navLink: {
    fontFamily: fonts.montserrat,
    fontWeight: "600",
    fontSize: "16px",
    lineHeight: "1.75em",
    letterSpacing: "1.25%",
  },
  button: {
    fontFamily: fonts.montserrat,
    fontWeight: "700",
    fontSize: "16px",
    lineHeight: "1.75em",
    letterSpacing: "1.25%",
  },
  buttonLarge: {
    fontFamily: fonts.montserrat,
    fontWeight: "700",
    fontSize: "24px",
    lineHeight: "1.5em",
    letterSpacing: "0.42%",
  },
  caption: {
    fontFamily: fonts.roboto,
    fontWeight: "700",
    fontSize: "12px",
    lineHeight: "1.5em",
    letterSpacing: "0.83%",
  },
} as const;

/** Figma canvas base width — all pct() values are relative to this */
export const PAGE_WIDTH = 1440;

/** Convert a Figma px value to a percentage of page width */
export const pct = (px: number) => `${+((px / PAGE_WIDTH) * 100).toFixed(2)}%`;

/**
 * Spacing scale — changing one step updates every component that uses it.
 * Values chosen to match the Figma design's recurring spacing patterns.
 */
export const space = {
  xs: "7px",
  sm: "16px",
  md: "24px",
  lg: "40px",
  xl: "60px",
  "2xl": "100px",
} as const;

/** Border-radius scale */
export const radius = {
  sm: "10px",
  lg: "30px",
} as const;

/** Shared page-level layout — widths as % of PAGE_WIDTH */
export const layout = {
  maxWidth: `${PAGE_WIDTH}px`,
  navHeight: "156px",
  navPadding: pct(70),
  sectionPadding: pct(40),
  contentWidth: pct(1210),
  dividerWidth: pct(884),
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Product", href: "#product" },
  { label: "Faq", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export const SOCIAL_LINKS = [
  { icon: "/images/social-twitter.svg", alt: "Twitter", href: "#" },
  { icon: "/images/social-facebook.svg", alt: "Facebook", href: "#" },
  { icon: "/images/social-instagram.svg", alt: "Instagram", href: "#" },
] as const;

export const FEATURES = [
  {
    subtitle: "Create an account",
    title: "Create/login to an existing\naccount to get started",
    description:
      "An account is created with your email\nand a desired password",
    imageSrc: "/images/feature-1.svg",
    imageAlt: "Create an account screen",
    imageOnLeft: true,
  },
  {
    subtitle: "Explore varieties",
    title: "Shop for your favorites\nmeal as e dey hot.",
    description:
      "Shop for your favorite meals or drinks\nand enjoy while doing it.",
    imageSrc: "/images/feature-3.svg",
    imageAlt: "Explore varieties screen",
    imageOnLeft: false,
  },
  {
    subtitle: "Checkout",
    title: "When you done check out\nand get it delivered.",
    description: "When you done check out and get it\ndelivered with ease.",
    imageSrc: "/images/feature-2.svg",
    imageAlt: "Checkout screen",
    imageOnLeft: true,
  },
] as const;
