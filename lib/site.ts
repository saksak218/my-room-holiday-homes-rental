export const siteName = "My Room Holiday Homes Rental";
export const maxComparison = 4;
export const pageSize = 6;
export const enquiryContacts = {
  alex: { name: "Alex Morgan", email: "alex@example.com" },
  sam: { name: "Sam Taylor", email: "sam@example.com" },
} as const;

export const staffIdentities = {
  manager: { name: "Demo Manager", email: "manager@example.com" },
  enquiry: { name: "Demo Enquiry Staff", email: "enquiries@example.com" },
} as const;

export function formatRent(fils: number) {
  return new Intl.NumberFormat("en-AE", { maximumFractionDigits: 2 }).format(fils / 100);
}

export function dubaiToday() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dubai", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(new Date());
}

export function formatDate(day: string) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC", day: "numeric", month: "short", year: "numeric",
  }).format(new Date(day + "T00:00:00Z"));
}
