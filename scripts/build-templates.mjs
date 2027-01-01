import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import Handlebars from "handlebars";

const entries = readdirSync("views", { recursive: true })
	.map((file) => file.replaceAll("\\", "/"))
	.filter((file) => file.endsWith(".handlebars"))
	.map((file) => {
		const name = JSON.stringify(file.replace(".handlebars", ""));
		const spec = Handlebars.precompile(readFileSync(`views/${file}`, "utf8"));
		return `${name}: Handlebars.template(${spec})`;
	});

writeFileSync(
	"src/templates.ts",
	`// @ts-nocheck
import Handlebars from "handlebars/runtime";

const templates = {${entries.join(",\n")}};

const partials = Object.fromEntries(
	Object.entries(templates)
		.filter(([name]) => name.startsWith("partials/"))
		.map(([name, template]) => [name.slice("partials/".length), template]),
);

export function render(view, data = {}) {
	const body = templates[view](data, { partials });
	return templates["layouts/main"]({ ...data, body }, { partials });
}
`,
);
