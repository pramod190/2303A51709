import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications";

export function useNotifications({ page = 1, filter = "All", limit = 8 } = {}) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isCancelled = false;

    const load = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchNotifications({ page, filter, limit });
        if (isCancelled) {
          return;
        }

        setNotifications(data.notifications ?? []);
      } catch (err) {
        if (!isCancelled) {
          setError(err?.message ?? "Unable to load notifications.");
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      isCancelled = true;
    };
  }, [page, filter, limit]);

  const hasMore = notifications.length === limit;

  return { notifications, loading, error, hasMore };
}
