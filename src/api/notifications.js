const BASE_URL = "http://4.224.186.213/evaluation-service/notifications";

const fallbackNotifications = [
  {
    id: "1",
    title: "Placement drive confirmed",
    message: "The placement drive for computer science students starts next week.",
    category: "Placement",
    date: "2026-06-18T10:00:00Z",
    read: false,
  },
  {
    id: "2",
    title: "Result published for semester 2",
    message: "Semester 2 results are live in the student portal.",
    category: "Result",
    date: "2026-06-15T14:30:00Z",
    read: true,
  },
  {
    id: "3",
    title: "Guest lecture on web development",
    message: "Join the event tomorrow at 11 AM in seminar hall B.",
    category: "Event",
    date: "2026-06-17T08:00:00Z",
    read: false,
  },
  {
    id: "4",
    title: "Placement interview schedule",
    message: "Interview rounds will begin on Monday for shortlisted candidates.",
    category: "Placement",
    date: "2026-06-12T09:00:00Z",
    read: true,
  },
  {
    id: "5",
    title: "Exam result correction",
    message: "If you find any discrepancy in your semester grades, contact exam cell.",
    category: "Result",
    date: "2026-06-11T16:00:00Z",
    read: true,
  },
  {
    id: "6",
    title: "Cultural fest registration open",
    message: "Register your team for the annual cultural fest by Friday.",
    category: "Event",
    date: "2026-06-10T13:00:00Z",
    read: false,
  },
  {
    id: "7",
    title: "Resume workshop",
    message: "A resume building workshop is scheduled for next Wednesday.",
    category: "Placement",
    date: "2026-06-09T11:30:00Z",
    read: true,
  },
  {
    id: "8",
    title: "Revaluation update",
    message: "Revaluation results are expected to be published within three days.",
    category: "Result",
    date: "2026-06-08T15:00:00Z",
    read: false,
  },
  {
    id: "9",
    title: "Annual sports day",
    message: "The college sports day will take place on Saturday at 8 AM.",
    category: "Event",
    date: "2026-06-07T07:30:00Z",
    read: true,
  },
  {
    id: "10",
    title: "Placement application deadline",
    message: "Complete your company applications before the end of this week.",
    category: "Placement",
    date: "2026-06-06T12:00:00Z",
    read: false,
  },
  {
    id: "11",
    title: "Result viewing window",
    message: "The online result portal will remain open for two weeks.",
    category: "Result",
    date: "2026-06-05T10:00:00Z",
    read: true,
  },
  {
    id: "12",
    title: "Guest speaker on innovation",
    message: "Attend the innovation talk in auditorium C this Friday.",
    category: "Event",
    date: "2026-06-04T09:00:00Z",
    read: false,
  },
];

function buildUrl({ page, filter, limit }) {
  const params = new URLSearchParams();
  params.set("limit", limit.toString());
  params.set("page", page.toString());
  if (filter && filter !== "All") {
    params.set("notification_type", filter);
  }

  return `${BASE_URL}?${params.toString()}`;
}

export async function fetchNotifications({ page = 1, filter = "All", limit = 8 } = {}) {
  const url = buildUrl({ page, filter, limit });

  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const json = await response.json();
    const notifications = Array.isArray(json.notifications)
      ? json.notifications.map((item) => ({
          id: item.ID ?? item.id,
          title: item.Title ?? item.title ?? item.Type ?? "Notification",
          message: item.Message ?? item.message ?? "No message available.",
          category: item.Type ?? item.type ?? item.Category ?? item.category ?? "Event",
          date: item.Timestamp ?? item.timestamp ?? item.Date ?? item.date ?? new Date().toISOString(),
          read: false,
        }))
      : [];

    return { notifications };
  } catch (error) {
    console.warn("Notification API unavailable, using local fallback.", error);

    const filtered =
      filter === "All"
        ? fallbackNotifications
        : fallbackNotifications.filter((notification) => notification.category === filter);

    const startIndex = (page - 1) * limit;
    const notifications = filtered.slice(startIndex, startIndex + limit);

    return { notifications };
  }
}
