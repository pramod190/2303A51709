import { useEffect, useState } from "react";
import { Button, ButtonGroup, Container, Stack, Typography } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";

import { NotificationsPage } from "./pages/NotificationsPage";
import { PriorityNotificationsPage } from "./pages/PriorityNotificationsPage";
import { AuthPage } from "./pages/AuthPage";
import { getStoredAuth } from "./api/auth";

const routes = [
  { path: "/", label: "All Notifications" },
  { path: "/priority", label: "Priority Inbox" },
];

export default function App() {
  const [route, setRoute] = useState(window.location.pathname || "/");
  const [auth, setAuth] = useState(getStoredAuth());

  useEffect(() => {
    const onPopState = () => setRoute(window.location.pathname || "/");
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = (path) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, "", path);
      setRoute(path);
    }
  };

  if (!auth?.access_token) {
    return <AuthPage onAuthenticated={() => setAuth(getStoredAuth())} />;
  }

  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" mb={4}>
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <NotificationsIcon fontSize="large" color="primary" />
          <Typography variant="h5" fontWeight={700}>
            Campus Notifications
          </Typography>
        </Stack>
        <ButtonGroup variant="outlined" color="primary">
          {routes.map((item) => (
            <Button
              key={item.path}
              onClick={() => navigate(item.path)}
              variant={route === item.path ? "contained" : "outlined"}
            >
              {item.label}
            </Button>
          ))}
        </ButtonGroup>
      </Stack>

      {route === "/priority" ? <PriorityNotificationsPage /> : <NotificationsPage />}
    </Container>
  );
}
