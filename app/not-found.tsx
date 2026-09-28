/**
 * @edit-guide
 * Unknown-route response. Edit the 404 message and recovery link here.
 */
import Link from "next/link";
export default function NotFound() {
  return (
    <main id="content" className="not-found">
      <h1>Page not found</h1>
      <p>The page you requested could not be found.</p>
      <Link href="/">Return to Victory’s homepage</Link>
    </main>
  );
}
