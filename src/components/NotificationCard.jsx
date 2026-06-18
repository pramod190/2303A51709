import { Box, ButtonBase, Chip, Paper, Stack, Typography } from "@mui/material";

const categoryColor = {
  Placement: "primary",
  Result: "success",
  Event: "secondary",
};

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function NotificationCard({ notification, viewed, onMarkViewed }) {
  const statusLabel = notification.read ? "Read" : viewed ? "Viewed" : "New";
  const statusColor = notification.read ? "default" : viewed ? "warning" : "error";

  return (
    <ButtonBase
      onClick={onMarkViewed}
      sx={{ display: "block", textAlign: "inherit", width: "100%", borderRadius: 2 }}
    >
      <Paper
        elevation={2}
        sx={{
          p: 2,
          borderRadius: 2,
          width: "100%",
          transition: "transform 150ms ease",
          '&:hover': {
            transform: "translateY(-2px)",
          },
        }}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
          <Typography variant="subtitle1" fontWeight={700}>
            {notification.title}
          </Typography>
          <Chip
            label={notification.category}
            color={categoryColor[notification.category] ?? "default"}
            size="small"
          />
        </Stack>

        <Typography variant="body2" color="text.secondary" mb={1}>
          {notification.message}
        </Typography>

        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="caption" color="text.secondary">
            {formatDate(notification.date)}
          </Typography>
          <Chip
            label={statusLabel}
            color={statusColor}
            size="small"
            sx={{ textTransform: "none" }}
          />
        </Box>
      </Paper>
    </ButtonBase>
  );
}
