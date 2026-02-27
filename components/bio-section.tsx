export function BioSection() {
  return (
    <section aria-labelledby="about-heading">
      <h2
        id="about-heading"
        className="font-mono text-sm font-medium text-muted-foreground mb-3"
      >
        ## about
      </h2>
      <div className="flex flex-col gap-4 text-foreground text-sm leading-relaxed">
        <p>
          I am a serial entrepreneur. I have founded and led  multiple
          start-ups, one hardware, others software- in future maybe 
          something else. Talk to me if you would like to test out an idea
          in the real world.
        </p>
        <p>
          I enjoy working multiple hats and managing risk, I believe
          having your skin-in-the-game is the fastest and the best way
          to truly learn about how ideas and people fit into the real 
          word. Coming from someone like me, this is not just talk but
          my whole life is a testament to this.

        </p>
      </div>
    </section>
  )
}
