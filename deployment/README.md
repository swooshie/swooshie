# Portfolio hosting

Handwritten HTML, CSS and JavaScript. Use Node 22 or newer to run `node build.mjs` from the repository root. Serve only `dist/` over HTTP. No package installation or environment variables are needed. Google Fonts, Anime.js, PDF.js and EmailJS load in the browser. Keep the existing EmailJS public identifier and verify allowed origins and the account's remaining quota before testing delivery. Never add private credentials to the site.

## GitHub and Amplify

1. After approval, create a review branch from current main. Copy the portfolio source and build files from swooshie, preserving the profile README and excluding logs, secrets and generated output. The branches have separate histories. Review the public documents and notes before merging. Avoid force pushes.
2. Select **Amplify Gen 3, Basic ($0)**. Stop if unavailable or if an upgrade is requested. Connect the GitHub app only to swooshie/swooshie. Set production to main with automatic deployment on pushes. Disable branch previews. Use static hosting, repository root, install command `node --version`, build command `node build.mjs`, output `dist`. No backend or SPA rewrite. Directory URLs use their own index.html.
3. On the generated HTTPS *.amplify.app URL, reload every sitemap path directly, including /experience/?focus=gemss. Check both themes, mobile navigation, animations, résumé preview/download, transcripts, chat and contact form. Confirm /api/chat.php, /logs/portfolio-bot.log and /.git/config return 404. Get permission before sending test mail or changing DNS.

## Costs and chat

[AWS plan limits](https://docs.aws.amazon.com/amplify/latest/userguide/pricing.html) are shared across the account. Basic includes 5 vCPU-hours and 400 GB-hours of memory including builds, 1 million CDN requests and 100 GB transfer per billing cycle. Basic has no paid overage. Builds or serving may stop at limits. Monitor Amplify usage. Leave CloudWatch log delivery off and avoid Route 53, extra WAF rules, paid plans and separately billed resources. Domain renewal and existing external services are separate.

The static widget searches five public Markdown files embedded in its script. It has no provider quota, generation, conversation reasoning or server logging. Review all notes for publication. The project card describes the original Gemini implementation. The original PHP version remains available in source for rollback and requires server-only GEMINI_API_KEY or ignored api/chat.config.php. Never set that key in the static build. Do not retire Hostinger until cutover succeeds.

## Cloudflare cutover after separate approval

Save current DNS values. Associate adityajhaveri.com and www with the verified production environment using external DNS and a managed certificate. Add the exact validation CNAMEs from AWS as DNS only and keep them for renewal. Once validated, replace only conflicting website records with DNS-only CNAMEs for @ and www using the respective AWS targets. Cloudflare flattens the apex automatically. Keep nameservers, mail and unrelated records unchanged. Verify valid HTTPS on both hosts and deep links before redirecting www to the apex if desired. Restore saved website records if checks fail.
