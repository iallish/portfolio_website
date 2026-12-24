"use client";

import { Box, Container, Group, Text } from "@mantine/core";

export default function Footer() {
  return (
    <Box
      component="footer"
      py="xl"
    >
      <Container size="lg">
        <Group justify="space-between" align="center">
          <Text size="sm" fw={600}>
            Ian Allish
          </Text>
          <Text size="xs" c="dimmed">
            © 2026 · Knoxville, TN · Built with Next.js & Mantine UI
          </Text>
        </Group>
      </Container>
    </Box>
  );
}
