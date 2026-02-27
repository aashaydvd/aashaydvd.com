import Image from "next/image"

export function ProfileHeader() {
  return (
    <header className="flex flex-col items-start gap-5">
      <Image
        src="/images/ahd1.jpeg"
        alt="Profile photo of Aashay Dwivedi"
        width={96}
        height={96}
        className="rounded-full object-cover border-2 border-border"
        priority
      />
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold tracking-tight text-foreground font-mono">
          Aashay Dwivedi
        </h1>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Entrepreneur
        </p>
      </div>
    </header>
  )
}
