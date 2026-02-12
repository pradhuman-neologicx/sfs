"use client"



export default function MainHero() {
  return (
    <section className="relative w-full flex flex-col">
      {/* Background Image Layer */}
      <div className="relative w-full h-auto">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-auto"
        >
          <source src="/images/Homepage Video V4.mp4" type="video/mp4" />
        </video>
        {/* Optional overlay */}
        <div className="absolute inset-0 bg-white/10" />
      </div>
    </section>
  )
}
