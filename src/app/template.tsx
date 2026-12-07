/**
 * Page-enter transition: a short fade-and-rise each time the route changes.
 * Pure CSS (the template remounts per route, restarting the animation), so the
 * server-rendered page paints immediately instead of waiting for JavaScript.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-page-in">{children}</div>;
}
