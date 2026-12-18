# Cloudflare Worker Preview Isolation

Cloudflare Workers Builds preview deployments are build-validation environments, not production replicas.

- Preview Wrangler configuration must include a `previews` block so `wrangler preview` can run.
- Preview builds use an empty preview binding set; they must not inherit production KV namespaces, secrets, or service credentials.
- Production bindings remain configured on the production Worker and are deployed through the production build command.
- Features requiring `LIFEENGINE_KV`, `AUTH_SECRET`, or the Gemini API key are not expected to work in an unconfigured preview. Do not add production credentials to a pull-request preview.
- The GitHub build check validates the OpenNext bundle and preview deployment. It is not evidence that production secrets or live integrations are present in preview.

This isolation is intentional: pull-request builds must not read or mutate production user data.
