
export type Period =
  | "today"
  | "7d"
  | "30d"
  | "90d"
  | "month"
  | "year";

export const ranges: { value: Period; label: string }[] = [
  { value: "today", label: "আজ" },
  { value: "7d", label: "৭ দিন" },
  { value: "30d", label: "৩০ দিন" },
  { value: "90d", label: "৯০ দিন" },
  { value: "month", label: "এই মাস" },
  { value: "year", label: "এই বছর" },
];

export const statusColors: Record<string, string> = {
  PUBLISHED: "#176b45",
  DRAFT: "#d1a44b",
  PENDING: "#4c8db5",
  ARCHIVED: "#9ca3af",
};

export const statusLabels: Record<string, string> = {
  PUBLISHED: "প্রকাশিত",
  DRAFT: "খসড়া",
  PENDING: "পর্যালোচনাধীন",
  ARCHIVED: "আর্কাইভ",
};

export const contentLabels: Record<string, string> = {
  NEWS: "সংবাদ",
  ARTICLE: "আর্টিকেল",
  OPINION: "মতামত",
  EDITORIAL: "সম্পাদকীয়",
  FEATURE: "ফিচার",
  REPORT: "রিপোর্ট",
  INTERVIEW: "সাক্ষাৎকার",
  BLOG: "ব্লগ",
  VIDEO: "ভিডিও",
  BREAKING: "ব্রেকিং নিউজ",
};

export const number = (value: number) =>
  value.toLocaleString("bn-BD");

export const pretty = (value: string) =>
  value
    .toLowerCase()
    .replaceAll("_", " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

export const statusLabel = (value: string) =>
  statusLabels[value] ?? pretty(value);

export const contentLabel = (value: string) =>
  contentLabels[value] ?? pretty(value);

export const dateLabel = (value: string) =>
  new Date(value).toLocaleDateString("bn-BD", {
    day: "numeric",
    month: "short",
  });

export const fullDateLabel = (value: string) =>
  new Date(value).toLocaleDateString("bn-BD", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export const localISO = (date: Date) => {
  const local = new Date(
    date.getTime() - date.getTimezoneOffset() * 60_000,
  );

  return local.toISOString();
};
