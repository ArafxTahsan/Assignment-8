const KEY = "hero-installed-apps";

export function getInstalledApps() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export function saveInstalledApp(app) {
  const installed = getInstalledApps();
  if (installed.some((item) => item.id === app.id)) return installed;
  const next = [...installed, app];
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export function removeInstalledApp(id) {
  const next = getInstalledApps().filter((app) => app.id !== id);
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export function isAppInstalled(id) {
  return getInstalledApps().some((app) => app.id === id);
}
