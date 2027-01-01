// @ts-nocheck
import Handlebars from "handlebars/runtime";

const templates = {
	home: Handlebars.template({
		compiler: [8, ">= 4.3.0"],
		main(container, depth0, helpers, partials, data) {
			var stack1,
				helper,
				alias1 = depth0 != null ? depth0 : container.nullContext || {},
				alias2 = container.hooks.helperMissing,
				alias3 = "function",
				alias4 = container.escapeExpression,
				lookupProperty =
					container.lookupProperty ||
					function (parent, propertyName) {
						if (Object.prototype.hasOwnProperty.call(parent, propertyName)) {
							return parent[propertyName];
						}
						return undefined;
					};

			return (
				'<h1>Make a QR code</h1>\n\n<form action="/generate" method="post">\n  <label for="filename">Filename</label>\n  <input id="filename" name="filename" value="' +
				alias4(
					((helper =
						(helper =
							lookupProperty(helpers, "filename") ||
							(depth0 != null ? lookupProperty(depth0, "filename") : depth0)) != null
							? helper
							: alias2),
					typeof helper === alias3
						? helper.call(alias1, {
								name: "filename",
								hash: {},
								data: data,
								loc: { start: { line: 5, column: 46 }, end: { line: 5, column: 58 } },
							})
						: helper),
				) +
				'" placeholder="my-qrcode" required>\n\n  <label for="url">Drive link or URL</label>\n  <input id="url" name="url" type="url" value="' +
				alias4(
					((helper =
						(helper =
							lookupProperty(helpers, "url") ||
							(depth0 != null ? lookupProperty(depth0, "url") : depth0)) != null
							? helper
							: alias2),
					typeof helper === alias3
						? helper.call(alias1, {
								name: "url",
								hash: {},
								data: data,
								loc: { start: { line: 8, column: 47 }, end: { line: 8, column: 54 } },
							})
						: helper),
				) +
				'" placeholder="https://drive.google.com/drive/folders/..." required>\n\n  <label for="folder">Storage folder (optional)</label>\n  <input id="folder" name="folder" value="' +
				alias4(
					((helper =
						(helper =
							lookupProperty(helpers, "folder") ||
							(depth0 != null ? lookupProperty(depth0, "folder") : depth0)) != null
							? helper
							: alias2),
					typeof helper === alias3
						? helper.call(alias1, {
								name: "folder",
								hash: {},
								data: data,
								loc: { start: { line: 11, column: 42 }, end: { line: 11, column: 52 } },
							})
						: helper),
				) +
				'" placeholder="projects/2026">\n\n  <button type="submit">Generate QR code</button>\n</form>\n\n<div id="result" aria-live="polite">\n' +
				((stack1 = container.invokePartial(lookupProperty(partials, "result"), depth0, {
					name: "result",
					data: data,
					indent: "  ",
					helpers: helpers,
					partials: partials,
					decorators: container.decorators,
				})) != null
					? stack1
					: "") +
				'</div>\n\n\u003Cscript src="/script.js">\u003C/script>\n'
			);
		},
		usePartial: true,
		useData: true,
	}),
	stats: Handlebars.template({
		"0"(container, depth0, helpers, partials, data) {
			var stack1,
				helper,
				alias1 = depth0 != null ? depth0 : container.nullContext || {},
				lookupProperty =
					container.lookupProperty ||
					function (parent, propertyName) {
						if (Object.prototype.hasOwnProperty.call(parent, propertyName)) {
							return parent[propertyName];
						}
						return undefined;
					};

			return (
				'\t<canvas\n\t\tid="chart"\n\t\tdata-days="' +
				container.escapeExpression(
					((helper =
						(helper =
							lookupProperty(helpers, "chartData") ||
							(depth0 != null ? lookupProperty(depth0, "chartData") : depth0)) != null
							? helper
							: container.hooks.helperMissing),
					typeof helper === "function"
						? helper.call(alias1, {
								name: "chartData",
								hash: {},
								data: data,
								loc: { start: { line: 7, column: 13 }, end: { line: 7, column: 26 } },
							})
						: helper),
				) +
				'"\n\t\taria-label="QR codes generated per day"\n\t\trole="img"\n\t></canvas>\n\n\t<h2>Each QR code</h2>\n\t<div class="scroll">\n\t\t<table>\n\t\t\t<tr><th>Filename</th><th>Link</th><th>Times</th><th>Last generated</th></tr>\n' +
				((stack1 = lookupProperty(helpers, "each").call(
					alias1,
					depth0 != null ? lookupProperty(depth0, "codes") : depth0,
					{
						name: "each",
						hash: {},
						fn: container.program(1, data, 0),
						inverse: container.noop,
						data: data,
						loc: { start: { line: 16, column: 3 }, end: { line: 18, column: 12 } },
					},
				)) != null
					? stack1
					: "") +
				'\t\t</table>\n\t</div>\n\n\t\u003Cscript src="/vendor/chart.umd.js">\u003C/script>\n\t\u003Cscript src="/chart-page.js">\u003C/script>\n'
			);
		},
		"1"(container, depth0, helpers, partials, data) {
			var helper,
				alias1 = depth0 != null ? depth0 : container.nullContext || {},
				alias2 = container.hooks.helperMissing,
				alias3 = "function",
				alias4 = container.escapeExpression,
				lookupProperty =
					container.lookupProperty ||
					function (parent, propertyName) {
						if (Object.prototype.hasOwnProperty.call(parent, propertyName)) {
							return parent[propertyName];
						}
						return undefined;
					};

			return (
				"\t\t\t\t<tr><td>" +
				alias4(
					((helper =
						(helper =
							lookupProperty(helpers, "name") ||
							(depth0 != null ? lookupProperty(depth0, "name") : depth0)) != null
							? helper
							: alias2),
					typeof helper === alias3
						? helper.call(alias1, {
								name: "name",
								hash: {},
								data: data,
								loc: { start: { line: 17, column: 12 }, end: { line: 17, column: 20 } },
							})
						: helper),
				) +
				"</td><td><code>" +
				alias4(
					((helper =
						(helper =
							lookupProperty(helpers, "url") ||
							(depth0 != null ? lookupProperty(depth0, "url") : depth0)) != null
							? helper
							: alias2),
					typeof helper === alias3
						? helper.call(alias1, {
								name: "url",
								hash: {},
								data: data,
								loc: { start: { line: 17, column: 35 }, end: { line: 17, column: 42 } },
							})
						: helper),
				) +
				"</code></td><td>" +
				alias4(
					((helper =
						(helper =
							lookupProperty(helpers, "count") ||
							(depth0 != null ? lookupProperty(depth0, "count") : depth0)) != null
							? helper
							: alias2),
					typeof helper === alias3
						? helper.call(alias1, {
								name: "count",
								hash: {},
								data: data,
								loc: { start: { line: 17, column: 58 }, end: { line: 17, column: 67 } },
							})
						: helper),
				) +
				"</td><td>" +
				alias4(
					((helper =
						(helper =
							lookupProperty(helpers, "last") ||
							(depth0 != null ? lookupProperty(depth0, "last") : depth0)) != null
							? helper
							: alias2),
					typeof helper === alias3
						? helper.call(alias1, {
								name: "last",
								hash: {},
								data: data,
								loc: { start: { line: 17, column: 76 }, end: { line: 17, column: 84 } },
							})
						: helper),
				) +
				"</td></tr>\n"
			);
		},
		"2"(container, depth0, helpers, partials, data) {
			return '\t<p>No records yet. <a href="/">Generate your first QR code.</a></p>\n';
		},
		compiler: [8, ">= 4.3.0"],
		main(container, depth0, helpers, partials, data) {
			var stack1,
				helper,
				alias1 = depth0 != null ? depth0 : container.nullContext || {},
				alias2 = container.hooks.helperMissing,
				alias3 = "function",
				alias4 = container.escapeExpression,
				lookupProperty =
					container.lookupProperty ||
					function (parent, propertyName) {
						if (Object.prototype.hasOwnProperty.call(parent, propertyName)) {
							return parent[propertyName];
						}
						return undefined;
					};

			return (
				"<h1>History and chart</h1>\n<p>Total: <strong>" +
				alias4(
					((helper =
						(helper =
							lookupProperty(helpers, "total") ||
							(depth0 != null ? lookupProperty(depth0, "total") : depth0)) != null
							? helper
							: alias2),
					typeof helper === alias3
						? helper.call(alias1, {
								name: "total",
								hash: {},
								data: data,
								loc: { start: { line: 2, column: 18 }, end: { line: 2, column: 27 } },
							})
						: helper),
				) +
				"</strong>. Today: <strong>" +
				alias4(
					((helper =
						(helper =
							lookupProperty(helpers, "today") ||
							(depth0 != null ? lookupProperty(depth0, "today") : depth0)) != null
							? helper
							: alias2),
					typeof helper === alias3
						? helper.call(alias1, {
								name: "today",
								hash: {},
								data: data,
								loc: { start: { line: 2, column: 53 }, end: { line: 2, column: 62 } },
							})
						: helper),
				) +
				"</strong>.</p>\n\n" +
				((stack1 = lookupProperty(helpers, "if").call(
					alias1,
					depth0 != null ? lookupProperty(depth0, "total") : depth0,
					{
						name: "if",
						hash: {},
						fn: container.program(0, data, 0),
						inverse: container.program(2, data, 0),
						data: data,
						loc: { start: { line: 4, column: 0 }, end: { line: 26, column: 7 } },
					},
				)) != null
					? stack1
					: "")
			);
		},
		useData: true,
	}),
	"layouts/main": Handlebars.template({
		"0"(container, depth0, helpers, partials, data) {
			return 'aria-current="page"';
		},
		compiler: [8, ">= 4.3.0"],
		main(container, depth0, helpers, partials, data) {
			var stack1,
				helper,
				alias1 = depth0 != null ? depth0 : container.nullContext || {},
				lookupProperty =
					container.lookupProperty ||
					function (parent, propertyName) {
						if (Object.prototype.hasOwnProperty.call(parent, propertyName)) {
							return parent[propertyName];
						}
						return undefined;
					};

			return (
				'<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>QR code generator</title>\n  <link rel="stylesheet" href="/style.css">\n</head>\n<body>\n  <nav>\n    <a href="/" ' +
				((stack1 = lookupProperty(helpers, "if").call(
					alias1,
					depth0 != null ? lookupProperty(depth0, "onHome") : depth0,
					{
						name: "if",
						hash: {},
						fn: container.program(0, data, 0),
						inverse: container.noop,
						data: data,
						loc: { start: { line: 11, column: 16 }, end: { line: 11, column: 56 } },
					},
				)) != null
					? stack1
					: "") +
				'>Make QR code</a>\n    <a href="/stats" ' +
				((stack1 = lookupProperty(helpers, "if").call(
					alias1,
					depth0 != null ? lookupProperty(depth0, "onStats") : depth0,
					{
						name: "if",
						hash: {},
						fn: container.program(0, data, 0),
						inverse: container.noop,
						data: data,
						loc: { start: { line: 12, column: 21 }, end: { line: 12, column: 62 } },
					},
				)) != null
					? stack1
					: "") +
				">History and chart</a>\n  </nav>\n  <main>" +
				((stack1 =
					((helper =
						(helper =
							lookupProperty(helpers, "body") ||
							(depth0 != null ? lookupProperty(depth0, "body") : depth0)) != null
							? helper
							: container.hooks.helperMissing),
					typeof helper === "function"
						? helper.call(alias1, {
								name: "body",
								hash: {},
								data: data,
								loc: { start: { line: 14, column: 8 }, end: { line: 14, column: 18 } },
							})
						: helper)) != null
					? stack1
					: "") +
				"</main>\n</body>\n</html>\n"
			);
		},
		useData: true,
	}),
	"partials/result": Handlebars.template({
		"0"(container, depth0, helpers, partials, data) {
			var helper,
				lookupProperty =
					container.lookupProperty ||
					function (parent, propertyName) {
						if (Object.prototype.hasOwnProperty.call(parent, propertyName)) {
							return parent[propertyName];
						}
						return undefined;
					};

			return (
				'\t<p class="error" role="alert">' +
				container.escapeExpression(
					((helper =
						(helper =
							lookupProperty(helpers, "error") ||
							(depth0 != null ? lookupProperty(depth0, "error") : depth0)) != null
							? helper
							: container.hooks.helperMissing),
					typeof helper === "function"
						? helper.call(depth0 != null ? depth0 : container.nullContext || {}, {
								name: "error",
								hash: {},
								data: data,
								loc: { start: { line: 2, column: 31 }, end: { line: 2, column: 40 } },
							})
						: helper),
				) +
				"</p>\n"
			);
		},
		"1"(container, depth0, helpers, partials, data) {
			var helper,
				alias1 = depth0 != null ? depth0 : container.nullContext || {},
				alias2 = container.hooks.helperMissing,
				alias3 = "function",
				alias4 = container.escapeExpression,
				lookupProperty =
					container.lookupProperty ||
					function (parent, propertyName) {
						if (Object.prototype.hasOwnProperty.call(parent, propertyName)) {
							return parent[propertyName];
						}
						return undefined;
					};

			return (
				'\t<section>\n\t\t<img src="' +
				alias4(
					((helper =
						(helper =
							lookupProperty(helpers, "image") ||
							(depth0 != null ? lookupProperty(depth0, "image") : depth0)) != null
							? helper
							: alias2),
					typeof helper === alias3
						? helper.call(alias1, {
								name: "image",
								hash: {},
								data: data,
								loc: { start: { line: 7, column: 12 }, end: { line: 7, column: 21 } },
							})
						: helper),
				) +
				'" alt="QR code for ' +
				alias4(
					((helper =
						(helper =
							lookupProperty(helpers, "url") ||
							(depth0 != null ? lookupProperty(depth0, "url") : depth0)) != null
							? helper
							: alias2),
					typeof helper === alias3
						? helper.call(alias1, {
								name: "url",
								hash: {},
								data: data,
								loc: { start: { line: 7, column: 40 }, end: { line: 7, column: 47 } },
							})
						: helper),
				) +
				'" width="300" height="300" />\n\t\t<a class="download" href="' +
				alias4(
					((helper =
						(helper =
							lookupProperty(helpers, "image") ||
							(depth0 != null ? lookupProperty(depth0, "image") : depth0)) != null
							? helper
							: alias2),
					typeof helper === alias3
						? helper.call(alias1, {
								name: "image",
								hash: {},
								data: data,
								loc: { start: { line: 8, column: 28 }, end: { line: 8, column: 37 } },
							})
						: helper),
				) +
				'" download="' +
				alias4(
					((helper =
						(helper =
							lookupProperty(helpers, "downloadName") ||
							(depth0 != null ? lookupProperty(depth0, "downloadName") : depth0)) != null
							? helper
							: alias2),
					typeof helper === alias3
						? helper.call(alias1, {
								name: "downloadName",
								hash: {},
								data: data,
								loc: { start: { line: 8, column: 49 }, end: { line: 8, column: 65 } },
							})
						: helper),
				) +
				'">Download QR code</a>\n\t\t<p>Saved to <code>' +
				alias4(
					((helper =
						(helper =
							lookupProperty(helpers, "savedPath") ||
							(depth0 != null ? lookupProperty(depth0, "savedPath") : depth0)) != null
							? helper
							: alias2),
					typeof helper === alias3
						? helper.call(alias1, {
								name: "savedPath",
								hash: {},
								data: data,
								loc: { start: { line: 9, column: 20 }, end: { line: 9, column: 33 } },
							})
						: helper),
				) +
				"</code></p>\n\t</section>\n"
			);
		},
		compiler: [8, ">= 4.3.0"],
		main(container, depth0, helpers, partials, data) {
			var stack1,
				alias1 = depth0 != null ? depth0 : container.nullContext || {},
				lookupProperty =
					container.lookupProperty ||
					function (parent, propertyName) {
						if (Object.prototype.hasOwnProperty.call(parent, propertyName)) {
							return parent[propertyName];
						}
						return undefined;
					};

			return (
				((stack1 = lookupProperty(helpers, "if").call(
					alias1,
					depth0 != null ? lookupProperty(depth0, "error") : depth0,
					{
						name: "if",
						hash: {},
						fn: container.program(0, data, 0),
						inverse: container.noop,
						data: data,
						loc: { start: { line: 1, column: 0 }, end: { line: 3, column: 7 } },
					},
				)) != null
					? stack1
					: "") +
				"\n" +
				((stack1 = lookupProperty(helpers, "if").call(
					alias1,
					depth0 != null ? lookupProperty(depth0, "image") : depth0,
					{
						name: "if",
						hash: {},
						fn: container.program(1, data, 0),
						inverse: container.noop,
						data: data,
						loc: { start: { line: 5, column: 0 }, end: { line: 11, column: 7 } },
					},
				)) != null
					? stack1
					: "")
			);
		},
		useData: true,
	}),
};

const partials = Object.fromEntries(
	Object.entries(templates)
		.filter(([name]) => name.startsWith("partials/"))
		.map(([name, template]) => [name.slice("partials/".length), template]),
);

export function render(view, data = {}) {
	const body = templates[view](data, { partials });
	return templates["layouts/main"]({ ...data, body }, { partials });
}
