/**
 * Return a real 404 for legacy WordPress query-string URLs.
 *
 * The static 404 page already covers old path-based WordPress URLs. This
 * middleware covers the other common form, such as `/?p=123` and
 * `/?page_id=2`, which would otherwise resolve to the home page with HTTP 200.
 *
 * Keep this list limited to WordPress-specific parameters so normal campaign
 * and analytics query strings continue to work.
 */
const LEGACY_WORDPRESS_QUERY_KEYS = new Set([
  "p",
  "page_id",
  "cat",
  "tag",
  "author",
  "m",
  "s",
  "attachment_id",
  "preview",
  "feed",
  "replytocom",
  "post_type",
  "paged",
]);

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const isLegacyWordPressUrl = [...url.searchParams.keys()].some((key) =>
    LEGACY_WORDPRESS_QUERY_KEYS.has(key),
  );

  if (!isLegacyWordPressUrl) {
    return context.next();
  }

  const notFound = await context.env.ASSETS.fetch(
    new Request(new URL("/404.html", url)),
  );

  return new Response(notFound.body, {
    status: 404,
    headers: notFound.headers,
  });
}
