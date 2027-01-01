// Chart is loaded by the <script> tag in stats.handlebars
declare const Chart: new (canvas: HTMLCanvasElement, config: object) => unknown;

const canvas = document.getElementById("chart") as HTMLCanvasElement;
const days = JSON.parse(canvas.dataset.days ?? "[]") as Array<{ day: string; count: number }>;

new Chart(canvas, {
	type: "bar",
	data: {
		labels: days.map((d) => d.day),
		datasets: [
			{ label: "QR codes generated", data: days.map((d) => d.count), backgroundColor: "#1d4ed8" },
		],
	},
	options: { scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } },
});
