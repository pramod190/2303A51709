import { useMemo } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import PriorityHighIcon from "@mui/icons-material/PriorityHigh";

import { NotificationCard } from "../components/NotificationCard";
import { useNotifications } from "../hooks/useNotifications";
import { useViewedNotifications } from "../hooks/useViewedNotifications";

export function PriorityNotificationsPage() {
  const { viewedIds, markViewed } = useViewedNotifications();
  const { notifications, loading, error } = useNotifications({ page: 1, filter: "All", limit: 20 });

  const priorityNotifications = useMemo(() => {
    const weights = { Placement: 3, Result: 2, Event: 1 };
    return notifications
      .map((notification) => ({
        ...notification,
        weight: weights[notification.category] ?? 0,
      }))
      .sort((a, b) => b.weight - a.weight || new Date(b.date) - new Date(a.date))
      .slice(0, 10);
  }, [notifications]);

  return (
    <Box sx={{ width: "100%" }}>
      <Stack direction="row" alignItems="center" spacing={1.5} mb={3}>
        <PriorityHighIcon color="error" />
        <Typography variant="h6" fontWeight={700}>
          Priority Inbox
        </Typography>
      </Stack>

      <Divider sx={{ mb: 3 }} />

      {loading && (
        <Box display="flex" justifyContent="center" py={6}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && (
        <Alert severity="error">Failed to load priority notifications: {error}</Alert>
      )}

      {!loading && !error && priorityNotifications.length === 0 && (
        <Alert severity="info">No priority notifications available.</Alert>
      )}

      {!loading && !error && priorityNotifications.length > 0 && (
        <Stack spacing={2}>
          {priorityNotifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
              viewed={viewedIds.includes(notification.id)}
              onMarkViewed={() => markViewed(notification.id)}
            />
          ))}
        </Stack>
      )}

      {!loading && !error && priorityNotifications.length > 0 && (
        <Box display="flex" justifyContent="flex-end" mt={4}>
          <Button
            variant="outlined"
            onClick={() => window.history.pushState({}, "", "/")}
          >
            View all notifications
          </Button>
        </Box>
      )}
    </Box>
  );
}
