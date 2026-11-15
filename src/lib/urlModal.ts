/**
 * Open/close URL-driven modals (?create=1, ?edit=<id>) WITHOUT a server
 * round trip.
 *
 * Next.js <Link>/router.push/replace re-render the (dynamic) page on the
 * server, so the modal only appears after the whole page is refetched. The
 * native History API updates the address bar instantly, and Next.js keeps
 * useSearchParams() in sync with it, so the dialog opens/closes immediately
 * while the URL still supports refresh, sharing and redirects.
 */

const buildUrl = (update: Record<string, string | null>) => {
  const url = new URL(window.location.href);
  Object.entries(update).forEach(([key, value]) => {
    if (value === null) url.searchParams.delete(key);
    else url.searchParams.set(key, value);
  });
  return `${url.pathname}${url.search}${url.hash}`;
};

/** Open a modal: adds a history entry so Back closes it. */
export const openUrlModal = (update: Record<string, string>) => {
  window.history.pushState(null, "", buildUrl(update));
};

/** Close a modal: removes the given params in place (no new entry). */
export const closeUrlModal = (keys: string[]) => {
  window.history.replaceState(
    null,
    "",
    buildUrl(Object.fromEntries(keys.map((k) => [k, null]))),
  );
};
