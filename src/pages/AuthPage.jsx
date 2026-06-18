import { useState } from "react";
import { Box, Button, Card, CardContent, Container, Stack, TextField, Typography } from "@mui/material";
import { useAuth } from "../hooks/useAuth";
import { logEvent } from "../api/logger";

const INITIAL_VALUES = {
  email: "",
  name: "",
  rollNo: "",
  accessCode: "",
  clientID: "",
  clientSecret: "",
};

export function AuthPage({ onAuthenticated }) {
  const { auth, status, error, authenticate } = useAuth();
  const [fields, setFields] = useState(INITIAL_VALUES);

  const handleChange = (field) => (event) => {
    setFields((current) => ({ ...current, [field]: event.target.value }));
  };

  const validateFields = () => {
    const missingField = Object.entries(fields).find(([, value]) => !value.trim());
    if (missingField) {
      const [field] = missingField;
      return `Please provide a valid ${field}.`;
    }

    const uuidPattern = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
    if (!uuidPattern.test(fields.clientID)) {
      return "clientID must be a valid UUID, e.g. d9cbb699-6a27-44a5-8d59-8b1befa816da.";
    }

    if (fields.clientSecret.length < 10) {
      return "clientSecret looks too short; use the secret returned by the registration API.";
    }

    return null;
  };

  const handleSubmit = async () => {
    const validationError = validateFields();
    if (validationError) {
      return setError(validationError);
    }

    try {
      await authenticate(fields);
      await logEvent("frontend", "info", "auth", "User authenticated successfully");
      onAuthenticated?.();
    } catch (err) {
      await logEvent("frontend", "error", "auth", `Authentication failed: ${err.message}`);
    }
  };

  if (auth?.access_token) {
    return null;
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 6 }}>
      <Card>
        <CardContent>
          <Typography variant="h6" fontWeight={700} mb={2}>
            Authentication
          </Typography>
          <Stack spacing={2}>
            <TextField label="Email" value={fields.email} onChange={handleChange("email")} fullWidth />
            <TextField label="Name" value={fields.name} onChange={handleChange("name")} fullWidth />
            <TextField label="Roll Number" value={fields.rollNo} onChange={handleChange("rollNo")} fullWidth />
            <TextField label="Access Code" value={fields.accessCode} onChange={handleChange("accessCode")} fullWidth />
            <TextField label="Client ID" value={fields.clientID} onChange={handleChange("clientID")} fullWidth />
            <TextField label="Client Secret" value={fields.clientSecret} onChange={handleChange("clientSecret")} fullWidth />
            {error && (
              <Typography color="error" variant="body2">
                {error}
              </Typography>
            )}
            <Button variant="contained" onClick={handleSubmit} disabled={status === "pending"}>
              {status === "pending" ? "Authenticating..." : "Authenticate"}
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
}
