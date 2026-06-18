import { useState } from "react";
import {
  Alert,
  Badge,
  Box,
  Button,
  CircularProgress,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";

import { NotificationCard } from "../components/NotificationCard";
import { NotificationFilter } from "../components/NotificationFilter";
import { useNotifications } from "../hooks/useNotifications";
import { useViewedNotifications } from "../hooks/useViewedNotifications";

const PAGE_SIZE = 8;

export function NotificationsPage() {
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
  const { viewedIds, markViewed } = useViewedNotifications();

  const { notifications, loading, error, hasMore } = useNotifications({
    page,
    filter,
    limit: PAGE_SIZE,
  });

  const unreadCount = notifications.filter((notification) => !notification.read)
    .length;

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter ?? "All");
    setPage(1);
  };

  const handlePrevious = () => {
    setPage((current) => Math.max(1, current - 1));
  };

  const handleNext = () => {
    if (hasMore) {
      setPage((current) => current + 1);
    }
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Stack direction="row" alignItems="center" spacing={1.5} mb={3}>
        <Badge badgeContent={unreadCount} color="primary" max={99}>
          <NotificationsIcon sx={{ fontSize: 28 }} />
        </Badge>
        <Typography variant="h6" fontWeight={700}>
          All Notifications
        </Typography>
      </Stack>

      <Divider sx={{ mb: 3 }} />

      <Box sx={{ marginBottom: 3 }}>
        <NotificationFilter value={filter} onChange={handleFilterChange} />
      </Box>

      {loading && (
        <Box display="flex" justifyContent="center" py={6}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && (
        <Alert severity="error">Failed to load notifications: {error}</Alert>
      )}

      {!loading && !error && notifications.length === 0 && (
        <Alert severity="info">No notifications found for this filter.</Alert>
      )}

      {!loading && !error && notifications.length > 0 && (
        <Stack spacing={2}>
          {notifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
              viewed={viewedIds.includes(notification.id)}
              onMarkViewed={() => markViewed(notification.id)}
            />
          ))}
        </Stack>
      )}

      {!loading && !error && (
        <Box display="flex" justifyContent="space-between" mt={4}>
          <Button
            variant="outlined"
            onClick={handlePrevious}
            disabled={page === 1}
          >
            Previous
          </Button>
          <Button variant="outlined" onClick={handleNext} disabled={!hasMore}>
            Next
          </Button>
        </Box>
      )}
    </Box>
  );
}
