import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: '2025-11-30-cloudflare-kv-rate-limit',
		compatibilityDate: '2025-11-28',
		entrypoint: 'src/index.ts',
		observability: {
			enabled: true,
		},
		env: {
			KV_STORE: bindings.kv({
				id: 'e739eb2bf7b24b22b180dcf71500f521',
			}),
			RATE_LIMITER: bindings.rateLimit({
				namespace: '1001',
				simple: {
					limit: 1,
					period: 10,
				},
			}),
		},
	},
});
