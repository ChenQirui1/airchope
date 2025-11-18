"use client";
import { Button, Container, Title, Text, Stack, Paper } from "@mantine/core";
import { UserCircle } from "lucide-react";
import { loginAsGuest } from "./actions";

function LoginPage() {
  return (
    <Container size="xs" className="mt-8">
      <Paper shadow="md" p="xl" radius="md" withBorder>
        <Stack align="center" gap="lg">
          <UserCircle size={64} />

          <Title order={2} ta="center">
            Welcome to AirChope
          </Title>

          <Text size="sm" c="dimmed" ta="center">
            Continue as a guest to explore and book restaurants
          </Text>

          <Button fullWidth size="lg" onClick={loginAsGuest}>
            Continue as Guest
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
}

export default LoginPage;
