(() => {
	const storageKey = "portfolio-theme";
	const root = document.body;
	const toggleButtons = document.querySelectorAll("[data-theme-toggle]");

	const applyTheme = (theme) => {
		root.setAttribute("data-theme", theme);
		localStorage.setItem(storageKey, theme);
		toggleButtons.forEach((button) => {
			button.setAttribute("aria-pressed", String(theme === "dark"));
		});
	};

	const preferredTheme = localStorage.getItem(storageKey)
		|| (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

	applyTheme(preferredTheme);

	toggleButtons.forEach((button) => {
		button.addEventListener("click", () => {
			const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
			applyTheme(nextTheme);
		});
	});
})();
