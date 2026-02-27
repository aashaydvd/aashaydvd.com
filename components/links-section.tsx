interface LinkItem {
  label: string
  href: string
}

const links: LinkItem[] = [
  { label: "x/twitter", href: "https://x.com/aashaydvd" },
  { label: "email", href: "mailto:hi@aashaydvd.com" },
]

export function LinksSection() {
  return (
    <section aria-labelledby="links-heading">
      <h2
        id="links-heading"
        className="font-mono text-sm font-medium text-muted-foreground mb-3"
      >
        ## links
      </h2>
      <ul className="flex flex-col gap-1.5">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground transition-colors font-mono"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
