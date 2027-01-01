import express from "express";
import type { Request, Response } from "express";
import { render } from "./templates";
import QRCode from "qrcode";
import fs from "node:fs/promises";
import path from "node:path";
import * as history from "./history";
import { httpServerHandler } from "cloudflare:node";

interface FormValues {
	filename: string;
	url: string;
	folder: string;
}

interface ResultData {
	error?: string;
	image?: string;
	savedPath?: string;
	downloadName?: string;
}

const app = express();
const PORT = Number(process.env.PORT) || 3000;
// Compiled files run from dist/, so go up one level
const ROOT = path.join(__dirname, "..");
// All QR codes are saved inside this folder
const BASE_DIR = path.resolve(process.env.QR_BASE_DIR || path.join(ROOT, "qrcodes"));

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(ROOT, "public")));

app.use("/vendor", express.static(path.join(ROOT, "node_modules/chart.js/dist")));

app.get("/", (_req: Request, res: Response) => res.send(render("home", { onHome: true })));

app.get("/stats", async (_req: Request, res: Response) => {
	try {
		const stats = await history.summary();
		res.send(render("stats", { ...stats, onStats: true, chartData: JSON.stringify(stats.days) }));
	} catch (error) {
		console.error(error);
		res.status(500).send("Could not read data/hits.json.");
	}
});

app.post("/generate", async (req: Request, res: Response) => {
	const text = (v: unknown): string => (typeof v === "string" ? v.trim() : "");
	const values: FormValues = {
		filename: text(req.body.filename),
		url: text(req.body.url),
		folder: text(req.body.folder),
	};
	const isAjax = req.get("X-Requested-With") === "fetch";
	const send = (data: ResultData): void =>
		isAjax
			? res.render("partials/result", { ...values, ...data, layout: false })
			: res.render("home", { ...values, ...data, onHome: true });
	const fail = (error: string, status = 400): void => {
		res.status(status);
		send({ error });
	};

	// Only letters, numbers, spaces, - and _ (blocks paths like ../../x)
	const name = values.filename.replace(/\.png$/i, "");
	if (!/^[\w\- ]{1,100}$/.test(name)) {
		return fail("Filename can use letters, numbers, spaces, - and _ only.");
	}

	try {
		if (!["http:", "https:"].includes(new URL(values.url).protocol)) {
			throw new Error();
		}
	} catch {
		return fail("Enter a full link starting with http:// or https://");
	}

	const dir = path.resolve(BASE_DIR, values.folder || ".");
	const relative = path.relative(BASE_DIR, dir);
	if (relative === ".." || relative.startsWith(".." + path.sep) || path.isAbsolute(relative)) {
		return fail("Storage folder must be inside the QR codes folder.");
	}

	try {
		await fs.mkdir(dir, { recursive: true });
		const filePath = path.join(dir, `${name}.png`);
		const options = { width: 300, color: { dark: "#000000", light: "#FFFFFF" } };

		await QRCode.toFile(filePath, values.url, options);
		const image = await QRCode.toDataURL(values.url, options);
		// A tracking problem should not stop the QR code from showing
		await history.record({ name, url: values.url }).catch(console.error);

		send({ image, savedPath: filePath, downloadName: `${name}.png` });
	} catch (error) {
		console.error(error);
		fail("Could not save the QR code. Check the folder name and try a shorter link.", 500);
	}
});
app.listen(PORT);
export default httpServerHandler({ port: PORT });
