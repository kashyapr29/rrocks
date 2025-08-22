"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

const heroSlides = [
  {
    id: 1,
    title: "RROCKS THREAD FACTORY",
    subtitle: "Leading Manufacturer in India",
    description:
      "Premium quality threads with international certifications\nISO 9001:2015 certified manufacturing facility",
    backgroundImage: "https://www.mhthread.com/images/banners/banner-5-2.jpg",
    thumbnail: "https://www.mhthread.com/images/banners/banner-5-2.jpg",
    alt: "RRocks Thread Factory Manufacturing Facility",
    buttonText: "View Our Factory",
    buttonLink: "/about-factory",
    content: (
      <div className="space-y-4">
        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg">
          <h3 className="text-orange-600 font-bold text-lg mb-2">ODM & OEM Services</h3>
          <p className="text-gray-700 text-sm">Custom thread solutions for your business needs</p>
        </div>
        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg">
          <h3 className="text-orange-600 font-bold text-lg mb-2">Quality Certifications</h3>
          <p className="text-gray-700 text-sm">ISO 9001:2015 • OEKO-TEX Standard 100</p>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "HEAVY DUTY THREAD FACTORY",
    subtitle: "Industrial Strength Solutions",
    description: "Send inquiries to get FOB prices\nBulk orders with competitive pricing",
    backgroundImage: "https://www.mhthread.com/images/banners/banner-6.jpg",
    thumbnail: "https://www.mhthread.com/images/banners/banner-6.jpg",
    alt: "Heavy Duty Thread Manufacturing",
    buttonText: "Bonded Nylon Thread",
    buttonLink: "/sewing-thread/nylon-bonded-thread",
    content: (
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-black/70 backdrop-blur-sm rounded-lg p-4 text-white">
          <h4 className="font-bold text-orange-400 mb-1">High Tensile Strength</h4>
          <p className="text-sm">Up to 15kg breaking strength</p>
        </div>
        <div className="bg-black/70 backdrop-blur-sm rounded-lg p-4 text-white">
          <h4 className="font-bold text-orange-400 mb-1">UV Resistant</h4>
          <p className="text-sm">Outdoor applications ready</p>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "LEATHER SEWING THREAD WHOLESALE",
    subtitle: "Premium Leather Crafting Solutions",
    description: "Free samples for verification\nSpecialized threads for leather goods",
    backgroundImage: "https://www.mhthread.com/images/banners/banner-7-1.jpg",
    thumbnail: "https://www.mhthread.com/images/banners/banner-7-1.jpg",
    alt: "Leather Sewing Thread Wholesale",
    buttonText: "Polyester High Tenacity Thread",
    buttonLink: "/sewing-thread/100-polyester-high-tenacity-sewing-thread",
    textShadow: "black",
    content: (
      <div className="space-y-3">
        <div className="bg-orange-500/90 backdrop-blur-sm rounded-lg p-4 text-white">
          <h4 className="font-bold mb-2">✓ Leather Compatible</h4>
          <p className="text-sm">Specially designed for leather thickness</p>
        </div>
        <div className="bg-orange-600/90 backdrop-blur-sm rounded-lg p-4 text-white">
          <h4 className="font-bold mb-2">✓ Color Matching</h4>
          <p className="text-sm">Perfect color coordination with leather tones</p>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "APPAREL SEWING SOLUTIONS",
    subtitle: "Fashion Industry Excellence",
    description: "Rich colors and sizes\nColorfastness to washing ≥ Grade 3\nColorfastness to friction ≥ Grade 3",
    backgroundImage: "https://www.mhthread.com/images/banners/banner-8.jpg",
    thumbnail: "https://www.mhthread.com/images/banners/banner-8.jpg",
    alt: "Apparel Sewing Solutions",
    buttonText: "Spun Polyester Sewing Thread",
    buttonLink: "/sewing-thread/100-spun-polyester-sewing-thread",
    content: (
      <div className="space-y-4">
        <div className="bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg">
          <h4 className="text-orange-600 font-bold text-lg mb-2">400+ Colors Available</h4>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded-full"></div>
            <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
            <div className="w-4 h-4 bg-green-500 rounded-full"></div>
            <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
            <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
            <span className="text-sm text-gray-600 ml-2">+ 395 more colors</span>
          </div>
        </div>
        <div className="bg-orange-500/90 backdrop-blur-sm rounded-lg p-3 text-white">
          <p className="text-sm font-medium">Premium Color Card Available</p>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "APPAREL EMBROIDERING SOLUTIONS",
    subtitle: "Luxury Embroidery Excellence",
    description:
      "Rich Colors and Sizes\nExcellent color fastness\nGreat sheen and lustre (Rayon)\nGreat strength (Polyester)",
    backgroundImage: "https://www.mhthread.com/images/banners/banner-4.jpg",
    thumbnail: "https://www.mhthread.com/images/banners/banner-4.jpg",
    alt: "Apparel Embroidering Solutions",
    buttonText: "Viscose Rayon Embroidery Thread",
    buttonLink: "/embroidery-thread/viscose-rayon-embroidery-thread",
    textShadow: "black",
    content: (
      <div className="space-y-4">
        <div className="bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg">
          <h4 className="text-orange-600 font-bold text-lg mb-3">Premium Embroidery Features</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <span className="text-sm text-gray-700">Superior sheen and lustre</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <span className="text-sm text-gray-700">Excellent wash fastness</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <span className="text-sm text-gray-700">High tensile strength</span>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-3 text-white">
          <p className="text-sm font-medium text-center">400+ Colors • Premium Quality</p>
        </div>
      </div>
    ),
  },
]

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(1)
  const [isAutoplay, setIsAutoplay] = useState(true)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    if (!isAutoplay) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoplay])

  const changeSlide = (newSlide: number) => {
    if (newSlide === currentSlide || isAnimating) return

    setIsAnimating(true)
    setCurrentSlide(newSlide)

    // Reset animation state after transition completes
    setTimeout(() => setIsAnimating(false), 600)
  }

  const nextSlide = () => {
    const newSlide = (currentSlide + 1) % heroSlides.length
    changeSlide(newSlide)
  }

  const prevSlide = () => {
    const newSlide = (currentSlide - 1 + heroSlides.length) % heroSlides.length
    changeSlide(newSlide)
  }

  const goToSlide = (index: number) => {
    changeSlide(index)
  }

  const currentHero = heroSlides[currentSlide]

  return (
    <section className="relative bg-white overflow-hidden" style={{ minHeight: "450px", maxHeight: "700px" }}>
      <div
        className="relative w-full h-full overflow-hidden"
        style={{ aspectRatio: "16 / 9", minHeight: "450px", maxHeight: "700px" }}
        onMouseEnter={() => setIsAutoplay(false)}
        onMouseLeave={() => setIsAutoplay(true)}
      >
        {/* Slideshow Items */}
        <div className="relative w-full h-full">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-500 ${
                index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              {/* Background Image */}
              <Image
                src={slide.backgroundImage || "/placeholder.svg"}
                alt={slide.alt}
                fill
                className="object-cover"
                priority={index === currentSlide}
              />

              {/* Content Overlay */}
              <div className="absolute inset-0 flex items-start justify-start">
                <div className="container mx-auto px-8 py-16 max-w-7xl">
                  <div className="max-w-4xl">
                    <div
                      className={`transition-all duration-700 transform ${
                        index === currentSlide ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                      }`}
                    >
                      {/* Title */}
                      <h1
                        className={`text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 leading-tight transition-all duration-700 delay-100 transform ${
                          index === currentSlide ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"
                        } ${
                          slide.textShadow === "black" ? "text-white" : slide.id === 1 ? "text-red-800" : "text-white"
                        }`}
                        style={{
                          textShadow:
                            slide.textShadow === "black"
                              ? "-2px 0 0 rgba(0, 0, 0, 1)"
                              : slide.id === 1
                                ? "-4px 0 0 rgba(255, 255, 255, 1)"
                                : "-2px 0 0 rgba(255, 255, 255, 1)",
                        }}
                      >
                        {slide.title}
                      </h1>

                      {/* Subtitle */}
                      <div
                        className={`text-xl lg:text-2xl mb-4 font-semibold transition-all duration-700 delay-200 transform ${
                          index === currentSlide ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"
                        } ${slide.id === 1 ? "text-red-800" : "text-white"}`}
                        style={{
                          textShadow:
                            slide.id === 1
                              ? "2px 0 0 rgba(255, 255, 255, 1)"
                              : slide.textShadow === "black"
                                ? "-2px 0 0 rgba(0, 0, 0, 1)"
                                : "-2px 0 0 rgba(255, 255, 255, 1)",
                        }}
                      >
                        {slide.subtitle}
                      </div>

                      {/* Description */}
                      <div
                        className={`text-lg mb-6 whitespace-pre-line transition-all duration-700 delay-300 transform ${
                          index === currentSlide ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"
                        } ${slide.id === 1 ? "text-red-700" : "text-white/90"}`}
                        style={{
                          textShadow:
                            slide.id === 1
                              ? "1px 0 0 rgba(255, 255, 255, 0.8)"
                              : slide.textShadow === "black"
                                ? "-1px 0 0 rgba(0, 0, 0, 0.8)"
                                : "-1px 0 0 rgba(255, 255, 255, 0.8)",
                        }}
                      >
                        {slide.description}
                      </div>

                      {/* Additional Content */}
                      {slide.content && (
                        <div
                          className={`mb-6 transition-all duration-700 delay-400 transform ${
                            index === currentSlide
                              ? "translate-y-0 opacity-100 scale-100"
                              : "translate-y-4 opacity-0 scale-95"
                          }`}
                        >
                          {slide.content}
                        </div>
                      )}

                      {/* Button */}
                      {slide.buttonText && (
                        <div
                          className={`mt-6 transition-all duration-700 delay-500 transform ${
                            index === currentSlide
                              ? "translate-y-0 opacity-100 scale-100"
                              : "translate-y-4 opacity-0 scale-95"
                          }`}
                        >
                          <a
                            href={slide.buttonLink || "#"}
                            className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 transform"
                          >
                            {slide.buttonText}
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows - Hidden on mobile, visible on desktop */}
        <div className="hidden md:block">
          <button
            onClick={prevSlide}
            disabled={isAnimating}
            className="absolute left-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/20 hover:bg-black/40 text-white transition-all duration-200 group disabled:opacity-50"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextSlide}
            disabled={isAnimating}
            className="absolute right-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/20 hover:bg-black/40 text-white transition-all duration-200 group disabled:opacity-50"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Thumbnail Navigation - Hidden on mobile, visible on desktop */}
        <div className="hidden md:block absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
          <ul className="flex gap-2">
            {heroSlides.map((slide, index) => (
              <li key={slide.id}>
                <button
                  onClick={() => goToSlide(index)}
                  className={`block overflow-hidden rounded transition-all duration-200 ${
                    index === currentSlide ? "ring-2 ring-orange-500 ring-offset-2" : "hover:ring-2 hover:ring-white/50"
                  }`}
                  aria-label={`Slide ${index + 1}`}
                >
                  <Image
                    src={slide.thumbnail || "/placeholder.svg"}
                    alt={slide.alt}
                    width={200}
                    height={73}
                    className="w-[200px] h-[73px] object-cover"
                    style={{ aspectRatio: "200 / 73" }}
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Slide Indicators */}
        <div className="md:hidden absolute bottom-4 left-1/2 -translate-x-1/2 z-20">
          <div className="flex gap-2">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentSlide ? "bg-orange-500" : "bg-white/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
