export function formatCardNumber(value: string) {
  return value.replace(/(.{4})/g, "$1 ").trim();
}

export function formatExpiry(value: string | Date) {
  const date = new Date(value);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = String(date.getFullYear()).slice(-2);
  return `${month}/${year}`;
}
