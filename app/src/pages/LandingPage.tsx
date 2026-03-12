import { Box } from "@chakra-ui/react";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { Features } from "../components/Features";
import { DownloadCTA } from "../components/DownloadCTA";
import { Footer } from "../components/Footer";
import { colors } from "../constants/design-tokens";

export function LandingPage() {
  return (
    <Box w="100%" bg={colors.bg.white} overflowX="hidden">
      <Navbar />
      <Hero />
      <Features />
      <DownloadCTA />
      <Footer />
    </Box>
  );
}
