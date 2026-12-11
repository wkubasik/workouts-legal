/*
 * The legal site's one script (workouts-frontend docs/roadmap/social-plan.md, SOC-30): the pages live on the app's own
 * domain, and every address of the old one leads to its twin there.
 *
 * - A request to a host of MOVED – `wkubasik.pl`, the site's address until SOC-30, which older apps, the stores' fields
 *   and e-mails already sent name – answers a permanent redirect to the same path and query on the new domain, so
 *   `https://wkubasik.pl/privacy-policy.html?lang=pl` lands on `https://wkworkouts.com/privacy-policy.html?lang=pl`.
 * - Any other – the app's own domain, whose routes in wrangler.jsonc hand the site's paths here and leave the rest to
 *   the backend, and the Worker's own preview URLs – is served the files, as Cloudflare serves them with no script.
 *
 * `assets.run_worker_first` sends every request here first: without it the files would be served on the old host
 * before this ran. Kept out of the upload by .assetsignore.
 */

/** The old hosts, each with the address its pages moved to. */
const MOVED = {
  'wkubasik.pl': 'https://wkworkouts.com'
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const target = MOVED[url.hostname.toLowerCase()];
    if (target) {
      return Response.redirect(target + url.pathname + url.search, 301);
    }
    return env.ASSETS.fetch(request);
  }
};
