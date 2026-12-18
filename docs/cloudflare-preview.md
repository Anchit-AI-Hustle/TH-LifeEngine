# Cloudflare Worker Preview Isolation

**Current policy:** Cloudflare Workers Builds preview deployments are disabled for this Worker until an isolated preview KV namespace and fresh preview trigger are configured.

- Production deployment remains enabled on the configured production branch.
- Production bindings, including `LIFEENGINE_KV`, `AUTH_SECRET`, and the Gemini API key, remain on the production Worker only.
- Do not copy production KV namespaces, secrets, or service credentials into pull-request previews.
- The stored preview build template now includes the required `previews: {}` Wrangler block. It is not active while previews are disabled.
- Re-enable previews only after a dedicated preview KV namespace is provisioned, the preview trigger is recreated with the updated template, and a test deployment confirms that it cannot access production data.

The repository's CI and build-and-deploy checks continue to validate code, tests, and the production build. They do not claim that a pull-request preview is deployed or that preview-only integrations are live.
