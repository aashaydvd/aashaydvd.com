"use client"

import Link from "next/link"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"

interface DropdownItem {
  label: string
  href: string
}

interface DropdownSection {
  value: string
  title: string
  items: DropdownItem[]
}

const sections: DropdownSection[] = [
  {
    value: "study",
    title: "what i like to study",
    items: [
      { label: "Information Theory", href: "/study/information-theory" },
      { label: "Theoretical Neuroscience", href: "/study/theoretical-neuroscience" },
      { label: "ML Theory", href: "/study/ml-theory" },
      { label: "Biophysics", href: "/study/biophysics" },
    ],
  },
  {
    value: "why",
    title: "why i am working on what",
    items: [
      { label: "InstaLearn (2025 - present)", href: "/work/instalearn" },
      { label: "Skyforge System Solutions (2025 - present)", href: "/work/skyforge" },
      { label: "Maya-Connectomics (2024 - 2025)", href: "/work/maya-connectomics" },
      { label: "Thothica (2023 - 2025)", href: "/work/thothica" },
    ],
  },
  {
    value: "books",
    title: "favourite books",
    items: [
      { label: "Non-Fiction", href: "/books/non-fiction" },
      { label: "Fiction", href: "/books/fiction" },
      { label: "Textbooks", href: "/books/textbooks" },
    ],
  },
  {
    value: "blogs",
    title: "blogs",
    items: [
      { label: "All Posts", href: "/blog" },
    ],
  },
]

function BulletLink({ item }: { item: DropdownItem }) {
  return (
    <li>
      <Link
        href={item.href}
        className="group inline-flex items-baseline gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <span className="font-mono text-xs text-border group-hover:text-muted-foreground select-none">
          *
        </span>
        <span className="underline-offset-4 group-hover:underline decoration-border">
          {item.label}
        </span>
      </Link>
    </li>
  )
}

export function SidebarDropdowns() {
  return (
    <aside aria-label="Additional information">
      <Accordion type="multiple" className="w-full">
        {sections.map((section) => (
          <AccordionItem
            key={section.value}
            value={section.value}
            className="border-border"
          >
            <AccordionTrigger className="font-mono text-sm font-medium text-muted-foreground hover:text-foreground hover:no-underline py-3">
              <span>
                <span className="text-border mr-1.5 select-none">{">"}</span>
                {section.title}
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <ul className="flex flex-col gap-2 pl-1">
                {section.items.map((item) => (
                  <BulletLink key={item.href} item={item} />
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </aside>
  )
}
