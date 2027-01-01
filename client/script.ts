const form = document.querySelector("form") as HTMLFormElement;
const result = document.getElementById("result") as HTMLDivElement;
const button = form.querySelector("button") as HTMLButtonElement;

form.addEventListener("submit", async (event) => {
	event.preventDefault();
	button.disabled = true;
	result.innerHTML = "";

	try {
		const response = await fetch(form.action, {
			method: "POST",
			headers: { "X-Requested-With": "fetch" },
			body: new URLSearchParams(new FormData(form) as unknown as Record<string, string>),
		});
		result.innerHTML = await response.text();
	} catch {
		result.innerHTML =
			'<p class="error" role="alert">Could not reach the server. Check that it is running.</p>';
	} finally {
		button.disabled = false;
	}
});

// Hide an old QR code once any input changes
form.addEventListener("input", () => {
	result.innerHTML = "";
});
