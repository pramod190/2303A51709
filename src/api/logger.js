const LOG_URL = "http://4.224.186.213/evaluation-service/logs";

export async function logEvent(stack, level, packageName, message) {
  const body = { stack, level, package: packageName, message };
  const response = await fetch(LOG_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Log API failed with status ${response.status}: ${text}`);
  }

  return response.json();
}
