import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { BookItem } from "@/components/book-item"

export const metadata: Metadata = {
  title: "Non-Fiction — Favourite Books",
  description: "A curated list of non-fiction books across history, mathematics, economics, neuroscience etc.",
}

interface Book {
  title: string
  author: string
  slug: string
}

interface BookCategory {
  label: string
  books: Book[]
}

const categories: BookCategory[] = [
  {
    label: "History",
    books: [
      { title: "The Gallic Wars", author: "Julius Caesar", slug: "the-gallic-wars" },
      { title: "The Gulag Archipelago", author: "Aleksandr Solzhenitsyn", slug: "the-gulag-archipelago" },
    ],
  },
  {
    label: "Neuroscience",
    books: [
      { title: "Models of the Mind", author: "Grace Lindsay", slug: "models-of-the-mind" },
      { title: "A Brief History of Intelligence", author: "Max Bennett", slug: "a-brief-history-of-intelligence" },
    ],
  },
    {
    label: "ai/ml",
    books: [
      { title: "Genius Makers", author: "Cade Metz", slug: "genius-makers" },
    ],
  },
    {
    label: "Journalism, Essays, and Autobiographical Accounts",
    books: [
      { title: "The Road to Wigan Pier", author: "George Orwell", slug: "the-road-to-wigan-pier" },
      { title: "Down and Out In Paris and London", author: "George Orwell", slug: "down-and-out-in-paris-and-london" },
      { title: "The Unicorn and the Lion", author: "George Orwell", slug: "the-unicorn-and-the-lion" },


    ],
  },
]

export default function NonFictionPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-xl px-6 py-16 md:py-24">
        <div className="flex flex-col gap-10">
          {/* Back link */}
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground w-fit"
          >
            <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
            cd ~
          </Link>

          {/* Title */}
          <header>
            <h1 className="font-mono text-sm font-medium text-muted-foreground mb-1">
              ## favourite books
            </h1>
            <p className="text-2xl font-sans font-semibold text-foreground tracking-tight text-balance">
              Non-Fiction
            </p>
          </header>

          <hr className="border-border" />

          {/* Book categories */}
          <article className="flex flex-col gap-10">
            {categories.map((category, i) => (
              <section key={category.label} className="flex flex-col gap-4">
                <h2 className="font-mono text-xs text-muted-foreground">
                  ### {category.label.toLowerCase()}
                </h2>
                <ul className="flex flex-col gap-3 pl-1">
                  {category.books.map((book) => (
                    <BookItem
                      key={book.slug}
                      title={book.title}
                      author={book.author}
                      slug={book.slug}
                    />
                  ))}
                </ul>
                {i < categories.length - 1 && (
                  <hr className="border-border mt-2" />
                )}
              </section>
            ))}
          </article>

          <hr className="border-border" />

          {/* Footer */}
          <footer className="pb-8">
            <p className="font-mono text-xs text-muted-foreground">
              {"// "}
              <Link
                href="/"
                className="underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors"
              >
                back to home
              </Link>
            </p>
          </footer>
        </div>
      </div>
    </main>
  )
}
