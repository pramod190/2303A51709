import { useEffect, useState } from "react";

const STORAGE_KEY = "campus-notifications-viewed";

function loadViewedIds() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveViewedIds(ids) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage errors
  }
}

export function useViewedNotifications() {
  const [viewedIds, setViewedIds] = useState([]);

  useEffect(() => {
    setViewedIds(loadViewedIds());
  }, []);

  const markViewed = (notificationId) => {
    setViewedIds((current) => {
      if (current.includes(notificationId)) {
        return current;
      }
      const next = [...current, notificationId];
      saveViewedIds(next);
      return next;
    });
  };

  return { viewedIds, markViewed };
}
