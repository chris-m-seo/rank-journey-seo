// Builds the contact address in the browser so it is not in the page's raw HTML.
// Spam scrapers that only read the HTML never see it.
document.querySelectorAll('.hidden-email').forEach((el) => {
	const address = el.dataset.user + '@' + el.dataset.domain;
	const link = document.createElement('a');
	link.href = 'mailto:' + address;
	link.textContent = address;
	el.replaceWith(link);
});
