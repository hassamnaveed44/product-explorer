import { redirect } from 'next/navigation';

/**
 * SERVER COMPONENT — ROOT LANDING PAGE
 * ------------------------------------
 * Automatically redirects to the product catalogue (/products).
 */
export default function HomePage() {
  redirect('/products');
}
