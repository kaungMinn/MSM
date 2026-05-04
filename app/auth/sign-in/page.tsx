"use client";
import { Button, Center, Container, Paper, PasswordInput, Stack, Text, TextInput, Title } from "@mantine/core";
import { hasLength, isEmail, useForm } from "@mantine/form";

import { authClient } from "@/lib/auth-client";

export default function SignIn() {
  const form = useForm({
    initialValues: {
      email: "",
      password: "",
    },
    validate: {
      email: isEmail("Invalid email"),
      password: hasLength({ min: 6 }, "Password must be at least 6 characters"),
    },
  });

  const handleSignIn = async () => {
    const validation = form.validate();
    if (!validation.hasErrors) {
      await authClient.signIn.email({
        email: form.values.email,
        password: form.values.password,
        callbackURL: "/dashboard",
      }, {
        onError: (ctx) => {
          console.error(ctx.error.message);
        },
      });
    }
  };

  return (
    <Center
      h="100vh"
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
    >
      <Container w={500} size="sm" py="xl">
        <Paper
          shadow="xl"
          p="xl"
          radius="lg"
          withBorder
          bg="var(--mantine-color-body)"
        >
          <Stack gap="lg">
            <div style={{ textAlign: "center", marginBottom: "md" }}>
              <Title
                order={1}
                size="h2"
                c="var(--mantine-color-purple-6)"
                mb="xs"
              >
                Welcome Back
              </Title>
              <Text c="var(--mantine-color-pink-6)" size="sm">
                Sign in to your account to continue
              </Text>
            </div>

            <Stack gap="md">
              <TextInput
                size="md"
                label="Email"
                placeholder="Enter your email"
                {...form.getInputProps("email")}
              />
              <PasswordInput
                size="md"
                label="Password"
                placeholder="Enter your password"
                {...form.getInputProps("password")}
              />
            </Stack>

            <Text size="sm" c="dimmed" ta="right">
              Forgot password?
            </Text>

            <Button
              size="md"
              fullWidth
              variant="gradient"
              gradient={{ from: "purple", to: "pink" }}
              onClick={handleSignIn}
            >
              Sign In
            </Button>

            <Text ta="center" size="sm" c="dimmed" mt="md">
              Don't have an account?
              {" "}
              <Text span c="var(--mantine-color-purple-6)" style={{ cursor: "pointer" }}>
                Sign up
              </Text>
            </Text>
          </Stack>
        </Paper>
      </Container>
    </Center>
  );
}
