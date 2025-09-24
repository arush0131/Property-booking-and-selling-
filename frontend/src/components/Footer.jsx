export default function Footer() {
	return (
		<footer className="mt-16 bg-slate-900 text-slate-200">
			<div className="container mx-auto px-4 py-12">
				<div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
					<div className="space-y-3">
						<div className="flex items-center gap-2">
							<div className="h-8 w-8 rounded bg-blue-500" />
							<div className="text-xl font-semibold">Property Market</div>
						</div>
						<p className="text-slate-400 text-sm leading-6">
							123 Market Ave, Suite 410, Vancouver, BC V6B
							<br />support@propertymarket.app
						</p>
					</div>
					<div>
						<h4 className="text-sm font-semibold tracking-wider text-slate-300">COMPANY</h4>
						<ul className="mt-3 space-y-2 text-sm text-slate-400">
							<li><a className="hover:text-white" href="#">Home</a></li>
							<li><a className="hover:text-white" href="#">About</a></li>
							<li><a className="hover:text-white" href="#">Careers</a></li>
							<li><a className="hover:text-white" href="#">Contact</a></li>
						</ul>
					</div>
					<div>
						<h4 className="text-sm font-semibold tracking-wider text-slate-300">SERVICES</h4>
						<ul className="mt-3 space-y-2 text-sm text-slate-400">
							<li><a className="hover:text-white" href="#">Buy</a></li>
							<li><a className="hover:text-white" href="#">Rent</a></li>
							<li><a className="hover:text-white" href="#">List a Property</a></li>
						</ul>
					</div>
					<div>
						<h4 className="text-sm font-semibold tracking-wider text-slate-300">FOLLOW</h4>
						<div className="mt-3 flex items-center gap-3">
							<a aria-label="Twitter" className="hover:text-white" href="#">{icons.twitter}</a>
							<a aria-label="Facebook" className="hover:text-white" href="#">{icons.facebook}</a>
							<a aria-label="YouTube" className="hover:text-white" href="#">{icons.youtube}</a>
							<a aria-label="Instagram" className="hover:text-white" href="#">{icons.instagram}</a>
						</div>
					</div>
				</div>
				<hr className="my-8 border-slate-700" />
				<div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
					<nav className="flex items-center gap-6">
						<a className="hover:text-white" href="#">Terms & Conditions</a>
						<a className="hover:text-white" href="#">Privacy Policy</a>
						<a className="hover:text-white" href="#">Sitemap</a>
					</nav>
					<p className="whitespace-nowrap">© {new Date().getFullYear()} Property Market</p>
				</div>
			</div>
		</footer>
	)
}

const icons = {
	twitter: (
		<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
			<path d="M19.633 7.997c.013.18.013.36.013.54 0 5.49-4.18 11.82-11.82 11.82-2.35 0-4.53-.69-6.37-1.88.33.04.64.05.98.05 1.94 0 3.72-.66 5.14-1.78-1.81-.04-3.33-1.23-3.86-2.86.25.04.5.06.76.06.37 0 .74-.05 1.09-.14-1.89-.38-3.31-2.05-3.31-4.06v-.05c.55.31 1.18.5 1.84.52-1.1-.74-1.81-1.99-1.81-3.4 0-.75.2-1.45.55-2.05 2 2.46 4.99 4.07 8.36 4.24-.07-.3-.11-.62-.11-.95 0-2.28 1.85-4.13 4.13-4.13 1.19 0 2.27.5 3.03 1.3.94-.19 1.83-.53 2.63-1-.31.97-.97 1.79-1.83 2.31.83-.09 1.61-.32 2.34-.64-.55.82-1.25 1.54-2.06 2.11z" />
		</svg>
	),
	facebook: (
		<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
			<path d="M22 12.07C22 6.49 17.52 2 11.93 2 6.35 2 1.86 6.49 1.86 12.07c0 4.99 3.65 9.13 8.42 9.93v-7.03H7.9v-2.9h2.38v-2.22c0-2.35 1.4-3.65 3.54-3.65 1.03 0 2.11.18 2.11.18v2.32h-1.19c-1.17 0-1.54.73-1.54 1.48v1.89h2.63l-.42 2.9h-2.21V22c4.77-.8 8.42-4.94 8.42-9.93z" />
		</svg>
	),
	youtube: (
		<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
			<path d="M23.5 6.2s-.23-1.67-.95-2.4c-.91-.95-1.93-.95-2.4-1C16.83 2.5 12 2.5 12 2.5h-.01s-4.83 0-8.14.3c-.47.05-1.49.05-2.4 1-.72.73-.95 2.4-.95 2.4S0 8.17 0 10.13v1.75c0 1.96.23 3.93.23 3.93s.23 1.67.95 2.4c.91.95 2.11.92 2.64 1.02 1.92.19 8.18.25 8.18.25s4.84-.01 8.15-.31c.47-.05 1.49-.05 2.4-1 .72-.73.95-2.4.95-2.4s.23-1.96.23-3.93v-1.75c0-1.96-.23-3.93-.23-3.93zM9.54 13.91V7.85l6.27 3.05-6.27 3.01z" />
		</svg>
	),
	instagram: (
		<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
			<path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.95.24 2.66.51.72.28 1.33.66 1.92 1.26.6.59.98 1.2 1.26 1.92.27.71.46 1.49.51 2.66.06 1.27.07 1.64.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.95-.51 2.66-.28.72-.66 1.33-1.26 1.92-.59.6-1.2.98-1.92 1.26-.71.27-1.49.46-2.66.51-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.95-.24-2.66-.51a5.35 5.35 0 0 1-1.92-1.26A5.35 5.35 0 0 1 1.74 19c-.27-.71-.46-1.49-.51-2.66C1.17 15.07 1.16 14.7 1.16 11.5s.01-3.58.07-4.85c.05-1.17.24-1.95.51-2.66.28-.72.66-1.33 1.26-1.92.59-.6 1.2-.98 1.92-1.26.71-.27 1.49-.46 2.66-.51C8.42 2.17 8.8 2.16 12 2.16Zm0 1.78c-3.15 0-3.52.01-4.76.07-.98.05-1.51.21-1.86.35-.47.18-.8.39-1.16.75-.36.36-.57.69-.75 1.16-.14.35-.3.88-.35 1.86-.06 1.24-.07 1.61-.07 4.76s.01 3.52.07 4.76c.05.98.21 1.51.35 1.86.18.47.39.8.75 1.16.36.36.69.57 1.16.75.35.14.88.3 1.86.35 1.24.06 1.61.07 4.76.07s3.52-.01 4.76-.07c.98-.05 1.51-.21 1.86-.35.47-.18.8-.39 1.16-.75.36-.36.57-.69.75-1.16.14-.35.3-.88.35-1.86.06-1.24.07-1.61.07-4.76s-.01-3.52-.07-4.76c-.05-.98-.21-1.51-.35-1.86-.18-.47-.39-.8-.75-1.16-.36-.36-.69-.57-1.16-.75-.35-.14-.88-.3-1.86-.35-1.24-.06-1.61-.07-4.76-.07Zm0 3.25a6.61 6.61 0 1 1 0 13.22 6.61 6.61 0 0 1 0-13.22Zm0 1.78a4.83 4.83 0 1 0 0 9.66 4.83 4.83 0 0 0 0-9.66Zm5.38-2.08a1.55 1.55 0 1 1 0 3.1 1.55 1.55 0 0 1 0-3.1Z" />
		</svg>
	),
}

