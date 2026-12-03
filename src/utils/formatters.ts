import { format, parseISO } from 'date-fns';

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function formatShortDate(isoDate: string): string {
  try {
    return format(parseISO(isoDate), 'MMM dd, yyyy');
  } catch {
    return isoDate;
  }
}

export function calculateDiscountPercent(price: number, originalPrice?: number): number | null {
  if (!originalPrice || originalPrice <= price || originalPrice <= 0) return null;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function generateBookId(title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 28);
  const rand = Math.random().toString(36).slice(2, 6);
  return `bk-${slug || 'book'}-${rand}`;
}

export function createMailtoUrl(params: {
  email: string;
  bookTitle: string;
  price: number;
  sellerName: string;
  location: string;
}): string {
  const subject = encodeURIComponent(`SwapShelf Inquiry: ${params.bookTitle}`);
  const body = encodeURIComponent(
    `Hi ${params.sellerName},\n\nI saw your listing for "${params.bookTitle}" ($${params.price.toFixed(
      2
    )}) on SwapShelf. Is it still available for pickup or exchange at ${params.location}?\n\nThanks!`
  );
  return `mailto:${params.email}?subject=${subject}&body=${body}`;
}
