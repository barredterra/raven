const ravenBase = import.meta.env.VITE_BASE_NAME
	? `/${import.meta.env.VITE_BASE_NAME}`
	: ""

export const isOutOfScopeHref = (href: string | undefined) => {
	if (!href) return false

	let url: URL
	try {
		url = new URL(href, window.location.origin)
	} catch {
		return false
	}

	if (url.protocol !== "http:" && url.protocol !== "https:") return false
	return !isInRavenScope(url)
}

/**
 * Chrome keeps same-window navigations in the PWA even when they are outside
 * manifest scope (it only shows an address bar). Open those in a new browsing
 * context so they leave the standalone window.
 */
export const openOutOfScopeLinksInBrowser = () => {
	if (!isStandalonePwa()) return

	document.addEventListener("click", onClick, true)
}

const onClick = (event: MouseEvent) => {
	if (event.defaultPrevented || event.button !== 0) return
	if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

	const anchor = (event.target as Element | null)?.closest?.("a")
	if (!anchor || !anchor.href || anchor.hasAttribute("download")) return
	if (!isOutOfScopeHref(anchor.href)) return

	event.preventDefault()
	window.open(anchor.href, "_blank", "noopener,noreferrer")
}

const isStandalonePwa = () =>
	window.matchMedia("(display-mode: standalone)").matches
	|| window.matchMedia("(display-mode: window-controls-overlay)").matches
	|| ("standalone" in navigator && Boolean((navigator as { standalone?: boolean }).standalone))

const isInRavenScope = (url: URL) => {
	if (url.origin !== window.location.origin) return false
	return url.pathname === ravenBase || url.pathname.startsWith(`${ravenBase}/`)
}
