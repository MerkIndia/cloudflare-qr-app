import fs from "node:fs/promises";
import path from "node:path";

export interface Entry {
	name: string;
	url: string;
}

interface Hit extends Entry {
	time: string;
}

interface CodeStat extends Entry {
	count: number;
	last: string;
}

export interface Summary {
	total: number;
	today: number;
	days: Array<{ day: string; count: number }>;
	codes: Array<CodeStat>;
}

const FILE = path.join(__dirname, "..", "data", "hits.json");
let queue: Promise<void> = Promise.resolve(); // saves one record at a time so none are lost

async function read(): Promise<Array<Hit>> {
	try {
		return JSON.parse(await fs.readFile(FILE, "utf8"));
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
		throw error;
	}
}

export function record(entry: Entry): Promise<void> {
	const task = queue.then(async () => {
		const hits = await read();
		hits.push({ ...entry, time: new Date().toISOString() });
		await fs.mkdir(path.dirname(FILE), { recursive: true });
		await fs.writeFile(FILE, JSON.stringify(hits, null, 2));
	});
	queue = task.catch(() => {});
	return task;
}

// YYYY-MM-DD in the computer's own time zone
const dayOf = (date: Date): string => date.toLocaleDateString("en-CA");

export async function summary(): Promise<Summary> {
	const hits = await read();
	const perDay: Record<string, number> = {};
	const perCode = new Map<string, CodeStat>();

	for (const hit of hits) {
		const day = dayOf(new Date(hit.time));
		perDay[day] = (perDay[day] || 0) + 1;

		const key = JSON.stringify([hit.name, hit.url]);
		const code = perCode.get(key) || { name: hit.name, url: hit.url, count: 0, last: "" };
		code.count += 1;
		code.last = new Date(hit.time).toLocaleString();
		perCode.set(key, code);
	}

	return {
		total: hits.length,
		today: perDay[dayOf(new Date())] || 0,
		days: Object.keys(perDay)
			.sort()
			.map((day) => ({ day, count: perDay[day] })),
		codes: [...perCode.values()].sort((a, b) => b.count - a.count),
	};
}
