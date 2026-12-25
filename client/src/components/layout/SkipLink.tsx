/** First tab stop on every page. Visible only when focused. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-[100] focus-visible:bg-ink focus-visible:px-4 focus-visible:py-3 focus-visible:text-paper focus-visible:outline-none"
    >
      跳到主要内容<span className="sr-only"> / Skip to main content</span>
    </a>
  );
}
