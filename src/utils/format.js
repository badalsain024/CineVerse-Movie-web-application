export const formatRuntime = (minutes) => {
  if (!minutes) return '—';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m}m`;
};

export const formatYear = (dateStr) => (dateStr ? dateStr.slice(0, 4) : '—');

export const formatRating = (vote) => (vote ? vote.toFixed(1) : '—');

export const truncate = (str, len = 160) =>
  !str ? '' : str.length > len ? `${str.slice(0, len).trim()}…` : str;
