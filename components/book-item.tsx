"use client"

import { useState } from "react"
import Link from "next/link"

interface BookItemProps {
  title: string
  author: string
  slug: string
}

export function BookItem({ title, author, slug }: BookItemProps) {
  const [hovered, setHovered] = useState(false)

  return (
    <li
      className="flex items-baseline gap-2 cursor-default"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span className="font-mono text-xs text-muted-foreground select-none">
        *
      </span>
      <span className="flex flex-col min-h-[2.5rem] justify-center">
        {hovered ? (
          <Link
            href={`/books/why/${slug}`}
            className="text-sm text-foreground underline underline-offset-4 decoration-muted-foreground/40 hover:decoration-foreground transition-colors"
          >
            Why I love This One
          </Link>
        ) : (
          <>
            <span className="text-sm text-foreground">{title}</span>
            <span className="font-mono text-xs text-muted-foreground">
              {author}
            </span>
          </>
        )}
      </span>
    </li>
  )
}
