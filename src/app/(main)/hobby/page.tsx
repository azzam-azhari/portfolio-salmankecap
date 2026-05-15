"use client"

import * as React from "react"

import { FadeUp } from "@/components/main/fade-up"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { X, ZoomIn, Palette, Pencil, ImageIcon, ChevronLeft, ChevronRight } from "lucide-react"

/* ------------------------------------------------------------------ */
/*  Data — replace src with your own image paths                        */
/* ------------------------------------------------------------------ */
const categories = ["All", "Sketch", "Painting", "Digital Art"]

const artworks = [
  {
    id: 1,
    title: "Still Life – Apples & Grapes",
    category: "Painting",
    medium: "Acrylic on wall",
    year: "2025",
    description: "My first still life painting using oil paint on a 30×40 cm canvas.",
    src: "/hobby/mural-sd.jpg", // leave empty → uses placeholder
    aspect: "landscape",
  },
  {
    id: 2,
    title: "Self Portrait",
    category: "Sketch",
    medium: "Pencil 2B–6B",
    year: "2024",
    description: "Self portrait practice using pencil with hatching technique.",
    src: "",
    aspect: "portrait",
  },
  {
    id: 3,
    title: "Sunset Landscape",
    category: "Painting",
    medium: "Watercolor",
    year: "2023",
    description: "Exploring warm tones of a sunset reflected over water.",
    src: "",
    aspect: "landscape",
  },
  {
    id: 4,
    title: "Abstract Geometry",
    category: "Digital Art",
    medium: "Procreate",
    year: "2024",
    description: "Exploring geometric shapes with a complementary color palette.",
    src: "",
    aspect: "square",
  },
  {
    id: 5,
    title: "Sunflower",
    category: "Sketch",
    medium: "Ink & Pen",
    year: "2023",
    description: "Detailed sunflower sketch using stippling / pointillism technique.",
    src: "",
    aspect: "portrait",
  },
  {
    id: 6,
    title: "City at Night",
    category: "Digital Art",
    medium: "Procreate",
    year: "2024",
    description: "City skyline at night with glowing neon light effects.",
    src: "",
    aspect: "landscape",
  },
]

/* ------------------------------------------------------------------ */
/*  Helper – aspect ratio class                                         */
/* ------------------------------------------------------------------ */
function aspectClass(aspect: string) {
  if (aspect === "portrait") return "aspect-[3/4]"
  if (aspect === "square") return "aspect-square"
  return "aspect-[4/3]"
}

/* ------------------------------------------------------------------ */
/*  Placeholder (shown when no image is available yet)                  */
/* ------------------------------------------------------------------ */
function ArtPlaceholder({ title, category }: { title: string; category: string }) {
  const gradients: Record<string, string> = {
    "Sketch": "from-stone-800 to-stone-950",
    "Painting": "from-amber-900/60 to-stone-950",
    "Digital Art": "from-violet-900/60 to-stone-950",
  }
  const gradient = gradients[category] ?? "from-stone-800 to-stone-950"

  return (
    <div className={`w-full h-full bg-gradient-to-br ${gradient} flex flex-col items-center justify-center gap-3 p-4`}>
      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
        {category === "Sketch" && <Pencil className="w-5 h-5 text-primary/70" />}
        {category === "Painting" && <Palette className="w-5 h-5 text-primary/70" />}
        {category === "Digital Art" && <ImageIcon className="w-5 h-5 text-primary/70" />}
      </div>
      <span className="text-muted-foreground/50 text-xs text-center font-medium leading-snug">{title}</span>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Lightbox                                                            */
/* ------------------------------------------------------------------ */
function Lightbox({
  artwork,
  total,
  onClose,
  onPrev,
  onNext,
}: {
  artwork: (typeof artworks)[0]
  total: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  // Close with ESC
  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft") onPrev()
      if (e.key === "ArrowRight") onNext()
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [onClose, onPrev, onNext])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 md:p-8"
      onClick={onClose}
    >
      {/* Dialog */}
      <div
        className="relative w-full max-w-4xl bg-card border border-border rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image panel */}
        <div className="flex-1 min-h-[260px] md:min-h-[420px] bg-secondary/30 relative">
          {artwork.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={artwork.src} alt={artwork.title} className="w-full h-full object-contain" />
          ) : (
            <ArtPlaceholder title={artwork.title} category={artwork.category} />
          )}
        </div>

        {/* Info panel */}
        <div className="md:w-72 p-6 md:p-8 flex flex-col gap-4 border-t md:border-t-0 md:border-l border-border/50 overflow-y-auto">
          <div>
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 mb-3">
              {artwork.category}
            </Badge>
            <h2 className="font-heading font-bold text-xl text-foreground leading-tight">{artwork.title}</h2>
          </div>
          <dl className="space-y-2 text-sm">
            <div>
              <dt className="text-muted-foreground/60 text-xs uppercase tracking-wider">Medium</dt>
              <dd className="text-foreground mt-0.5">{artwork.medium}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground/60 text-xs uppercase tracking-wider">Year</dt>
              <dd className="text-foreground mt-0.5">{artwork.year}</dd>
            </div>
          </dl>
          <p className="text-muted-foreground text-sm leading-relaxed border-t border-border/30 pt-4">
            {artwork.description}
          </p>

          {/* Upload hint */}
          {!artwork.src && (
            <p className="text-muted-foreground/40 text-xs italic mt-auto">
              Image not yet available — set the <code className="text-primary/60">src</code> property in the artworks data.
            </p>
          )}
        </div>

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-background/60 backdrop-blur text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Prev / Next */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev() }}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/60 backdrop-blur text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); onNext() }}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/60 backdrop-blur text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Main Page                                                           */
/* ------------------------------------------------------------------ */
export default function HobbyPage() {
  const [activeCategory, setActiveCategory] = React.useState("All")
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null)

  const filtered = activeCategory === "All"
    ? artworks
    : artworks.filter((a) => a.category === activeCategory)

  const openLightbox = (id: number) => {
    const idx = filtered.findIndex((a) => a.id === id)
    setLightboxIdx(idx)
  }
  const closeLightbox = () => setLightboxIdx(null)
  const prevArtwork = () =>
    setLightboxIdx((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length))
  const nextArtwork = () =>
    setLightboxIdx((i) => (i === null ? null : (i + 1) % filtered.length))

  return (
    <div className="relative min-h-screen bg-background selection:bg-primary/30 pt-24 pb-16">
      {/* Ambient glow */}
      <div className="fixed top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 max-w-6xl">

        {/* ── Header ── */}
        <FadeUp delay={0.05}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
              <Palette className="w-5 h-5" />
            </div>
            <span className="text-muted-foreground/60 text-xs font-medium uppercase tracking-widest">Hobby</span>
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight text-foreground leading-[1.1] mb-4">
            Drawing &{" "}
            <span className="text-primary">Painting</span>
          </h1>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl mb-12">
            Outside the world of coding, I enjoy spending time drawing and painting —
            from pencil sketches and watercolors to digital art. This is my most
            personal space for creative expression.
          </p>
        </FadeUp>

        {/* ── Stats ── */}
        <FadeUp delay={0.25}>
          <div className="flex flex-wrap gap-6 mb-12">
            {[
              { label: "Total Works", value: artworks.length },
              { label: "Sketches", value: artworks.filter(a => a.category === "Sketch").length },
              { label: "Paintings", value: artworks.filter(a => a.category === "Painting").length },
              { label: "Digital Art", value: artworks.filter(a => a.category === "Digital Art").length },
            ].map((s) => (
              <div key={s.label} className="bg-card border border-border/50 rounded-2xl px-6 py-4 text-center min-w-[90px]">
                <p className="font-heading font-bold text-2xl text-primary">{s.value}</p>
                <p className="text-muted-foreground text-xs mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* ── Category Filter ── */}
        <FadeUp delay={0.3}>
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <Button
                key={cat}
                size="sm"
                variant={activeCategory === cat ? "default" : "outline"}
                onClick={() => setActiveCategory(cat)}
                className="rounded-full h-9 px-5 text-sm transition-all"
              >
                {cat}
              </Button>
            ))}
          </div>
        </FadeUp>

        {/* ── Gallery Grid ── */}
        <div
          className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5"
        >
          <>
            {filtered.map((artwork, idx) => (
              <div
                key={artwork.id}
                className="break-inside-avoid mb-5"
              >
                <button
                  onClick={() => openLightbox(artwork.id)}
                  className="group relative w-full overflow-hidden rounded-2xl border border-border/50 bg-card shadow-sm hover:shadow-xl hover:shadow-primary/10 hover:border-primary/30 transition-all duration-300 block text-left"
                >
                  {/* Artwork image / placeholder */}
                  <div className={`w-full ${aspectClass(artwork.aspect)} relative overflow-hidden`}>
                    {artwork.src ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={artwork.src}
                        alt={artwork.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <ArtPlaceholder title={artwork.title} category={artwork.category} />
                    )}

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <ZoomIn className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Card info */}
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-heading font-semibold text-sm text-foreground leading-snug">{artwork.title}</h3>
                      <span className="text-muted-foreground/50 text-xs shrink-0">{artwork.year}</span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="outline" className="text-[10px] bg-primary/5 border-primary/20 text-primary/80 px-2 py-0">
                        {artwork.category}
                      </Badge>
                      <span className="text-muted-foreground/60 text-[11px]">{artwork.medium}</span>
                    </div>
                  </div>
                </button>
              </div>
            ))}
          </>
        </div>

        {/* ── Empty state ── */}
        {filtered.length === 0 && (
          <div className="text-center py-24 text-muted-foreground">
            <ImageIcon className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p>No artworks found in this category.</p>
          </div>
        )}

        {/* ── Upload hint banner ── */}
        <FadeUp delay={0.4}>
          <div className="mt-16 p-6 md:p-8 rounded-3xl border border-dashed border-primary/30 bg-primary/5 text-center space-y-2">
            <Palette className="w-8 h-8 mx-auto text-primary/50" />
            <p className="font-heading font-semibold text-foreground">Add a New Artwork</p>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">
              Place your image file in the <code className="text-primary/80">/public/hobby/</code> folder, then add a new entry to the <code className="text-primary/80">artworks</code> array in this file.
            </p>
          </div>
        </FadeUp>

      </div>

      {/* ── Lightbox ── */}
      <>
        {lightboxIdx !== null && (
          <Lightbox
            artwork={filtered[lightboxIdx]}
            total={filtered.length}
            onClose={closeLightbox}
            onPrev={prevArtwork}
            onNext={nextArtwork}
          />
        )}
      </>
    </div>
  )
}
