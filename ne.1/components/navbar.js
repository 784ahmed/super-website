class CustomNavbar extends HTMLElement {
	connectedCallback() {
		this.innerHTML = `
			<nav class="navbar">
				<div class="nav-container">
					<a class="nav-brand" href="index.html">PixelPioneer</a>
					<button class="nav-toggle" aria-label="Toggle navigation" aria-expanded="false">
						<span class="hamburger"></span>
					</button>
					<ul class="nav-links" role="menubar">
						<li class="nav-item" role="none"><a role="menuitem" href="index.html#home">Home</a></li>
						<li class="nav-item" role="none"><a role="menuitem" href="index.html#work">My Work</a></li>
						<li class="nav-item" role="none"><a role="menuitem" href="index.html#about">About Me</a></li>
						<li class="nav-item" role="none"><a role="menuitem" href="index.html#contact">Contact</a></li>
					</ul>
				</div>
			</nav>
		`;

		const toggle = this.querySelector('.nav-toggle');
		const links = this.querySelector('.nav-links');

		toggle.addEventListener('click', () => {
			const open = links.classList.toggle('open');
			toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
		});

		// Close mobile menu when a link is clicked
		this.querySelectorAll('.nav-links a').forEach(a => {
			a.addEventListener('click', () => {
				links.classList.remove('open');
				toggle.setAttribute('aria-expanded', 'false');
			});
		});

		// Replace feather icons if present (safe if feather loaded earlier)
		if (window.feather && typeof window.feather.replace === 'function') {
			window.feather.replace();
		}
	}
}

customElements.define('custom-navbar', CustomNavbar);
