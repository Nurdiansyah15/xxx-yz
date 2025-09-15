import dayjs from "dayjs";

export function formatDate(
  date: string | null | undefined,
  format = "YYYY-MM-DD"
): string {
  if (!date) return "";
  return dayjs(date).format(format);
}

export function formatDateTime(
  date: string | null | undefined,
  format = "YYYY-MM-DD HH:mm:ss"
): string {
  if (!date) return "";
  return dayjs(date).format(format);
}
