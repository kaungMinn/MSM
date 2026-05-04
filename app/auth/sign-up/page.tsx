"use client";
import { Button, Center, Container, Paper, PasswordInput, Stack, Text, TextInput, Title } from "@mantine/core";
import { hasLength, isEmail, useForm } from "@mantine/form";
import { notifications } from "@mantine/notifications";

import { authClient } from "@/lib/auth-client";

export default function SignUp() {
  const form = useForm({
    initialValues: {
      name: "",
      email: "",
      password: "",
    },
    validate: {
      name: hasLength({ min: 2 }, "Name must be at least 2 characters"),
      email: isEmail("Invalid email"),
      password: hasLength({ min: 6 }, "Password must be at least 6 characters"),
    },
  });

  const handleSignUp = async () => {
    const validation = form.validate();
    if (!validation.hasErrors) {
      const { error } = await authClient.signUp.email({
        email: form.values.email,
        password: form.values.password,
        name: form.values.name,
        callbackURL: "/dashboard", // Redirect after success
      });

      if (error) {
        console.error("Error", error.message);
        notifications.show({
          title: "Sign Up Error",
          message: error.message || "An error occurred",
          color: "red",
        });
      }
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
                Create Account
              </Title>
              <Text c="var(--mantine-color-pink-6)" size="sm">
                Sign up to get started
              </Text>
            </div>

            <Stack gap="md">
              <TextInput
                size="md"
                label="Name"
                placeholder="Enter your name"
                {...form.getInputProps("name")}
              />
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

            <Button
              size="md"
              fullWidth
              variant="gradient"
              gradient={{ from: "purple", to: "pink" }}
              onClick={handleSignUp}
            >
              Create Account
            </Button>

            <Text ta="center" size="sm" c="dimmed" mt="md">
              Already have an account?
              {" "}
              <Text span c="var(--mantine-color-purple-6)" style={{ cursor: "pointer" }}>
                Sign in
              </Text>
            </Text>
          </Stack>
        </Paper>
      </Container>
    </Center>
  );
}
