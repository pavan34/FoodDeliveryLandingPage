import { Box, Flex } from "@chakra-ui/react";
import type { ReactNode } from "react";

interface MobileLayoutProps {
  children: ReactNode;
}

export function MobileLayout({ children }: MobileLayoutProps) {
  return (
    <Flex justify="center" minH="100vh" bg="#F2F2F2" w="100%">
      <Box
        w="100%"
        maxW="414px"
        minH="100vh"
        bg="#F2F2F2"
        position="relative"
        overflow="hidden"
      >
        {children}
      </Box>
    </Flex>
  );
}
