import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata: Metadata = {
  title: "InstaLearn — Why I Am Working on This",
  description:
    "AI-driven microlearning combined with social learning for the modern workforce.",
}

export default function InstaLearnPage() {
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
              ## why i am working on
            </h1>
            <p className="text-2xl font-sans font-semibold text-foreground tracking-tight text-balance">
              <a
                href="https://instalearnapp.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors"
              >
                InstaLearn
              </a>
            </p>
            <p className="font-mono text-xs text-muted-foreground mt-1">
              2025 - present
            </p>
          </header>

          <hr className="border-border" />

          {/* Body */}
          <article className="flex flex-col gap-6 text-sm text-foreground leading-relaxed">
            <p>
              I started{" "}
              <a
                href="https://instalearnapp.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors"
              >
                InstaLearn
              </a>{" "}
              in November 2025 with Anuj, who is from an L&D background. I
              believe{" "}
              <a
                href="https://instalearnapp.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors"
              >
                InstaLearn
              </a>{" "}
              is a great bet for the following reasons:
            </p>

            <ul className="flex flex-col gap-4 pl-1">
              <li className="flex items-baseline gap-2">
                <span className="font-mono text-xs text-muted-foreground select-none">*</span>
                <span>
                  We believe that the future of learning and training for the
                  majority of the world{"'"}s workforce will be mobile-first.
                  Traditional Learning Management Systems and classroom-only long
                  form sessions are not suited for most employees because we
                  cannot expect desktop-first experience to be equally effective
                  for frontline and blue-collar workers, in a world dominated by
                  short form content.
                </span>
              </li>
              <li className="flex items-baseline gap-2">
                <span className="font-mono text-xs text-muted-foreground select-none">*</span>
                <span>
                  The future of learning is AI. AI will be fundamental to how
                  people learn and how they discover what to learn, as well as
                  how people create and curate content.
                </span>
              </li>
            </ul>

            <p>
              So we built{" "}
              <a
                href="https://instalearnapp.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors"
              >
                InstaLearn
              </a>
              , which aims to combine AI-driven microlearning with social
              learning, so training spreads through teams the way information
              spreads on WhatsApp.
            </p>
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
