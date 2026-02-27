import { ProfileHeader } from "@/components/profile-header"
import { BioSection } from "@/components/bio-section"
import { WorkHistory } from "@/components/work-history"
import { LinksSection } from "@/components/links-section"
import { SidebarDropdowns } from "@/components/sidebar-dropdowns"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <div className="flex flex-col lg:flex-row lg:gap-16 gap-12">
          {/* Left column — identity & career */}
          <div className="flex flex-col gap-10 lg:w-1/2 lg:max-w-md">
            <ProfileHeader />

            <hr className="border-border" />

            <BioSection />

            <hr className="border-border" />

            <WorkHistory />

            <hr className="border-border" />

            <LinksSection />

            {/* <hr className="border-border" /> */}

            {/* <footer className="pb-8">
              <p className="font-mono text-xs text-muted-foreground">
                {"// "}built with next.js — {new Date().getFullYear()}
              </p>
            </footer> */}
          </div>

          {/* Right column — dropdowns */}
          <div className="lg:w-1/2 lg:pt-0 lg:sticky lg:top-24 lg:self-start">
            <SidebarDropdowns />
          </div>
        </div>
      </div>
    </main>
  )
}
