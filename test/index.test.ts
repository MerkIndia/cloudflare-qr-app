import { exports } from "cloudflare:workers";
import { expect, test } from "vite-plus/test";

test("pages load", async () => {
	const response = await exports.default.fetch("http://localhost:5173/");
	expect(response.status).toBe(200);

	const response1 = await exports.default.fetch("http://localhost:5173/stats");
	expect(response1.status).toBe(200);
});
