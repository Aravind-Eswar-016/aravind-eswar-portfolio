const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');

function closeNavigation() {
	menuToggle.setAttribute('aria-expanded', 'false');
	menuToggle.setAttribute('aria-label', 'Open navigation');
	primaryNav.classList.remove('is-open');
}

menuToggle.addEventListener('click', () => {
	const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
	menuToggle.setAttribute('aria-expanded', String(!isExpanded));
	menuToggle.setAttribute('aria-label', isExpanded ? 'Open navigation' : 'Close navigation');
	primaryNav.classList.toggle('is-open', !isExpanded);
});

primaryNav.addEventListener('click', (event) => {
	if (event.target.closest('a')) closeNavigation();
});

document.querySelector('#contact-form').addEventListener('submit', (event) => {
	event.preventDefault();

	if (!event.currentTarget.reportValidity()) return;

	window.alert('Submission successful. This demo form does not send or store your message.');
	event.currentTarget.reset();
});
