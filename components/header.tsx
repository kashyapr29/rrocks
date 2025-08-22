"use client"
import Link from "next/link"
import { ChevronDown, Globe, Search, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const menuItems = {
    "Sewing Thread": [
      "Spun Polyester Thread",
      "Core Spun Thread",
      "Rayon Embroidery Thread",
      "Polyester Embroidery Thread",
      "Nylon Bond Thread",
      "Cotton Thread",
      "Silk Thread",
    ],
    "Embroidery Thread": [
      "Rayon Embroidery Thread",
      "Polyester Embroidery Thread",
      "Metallic Thread",
      "Specialty Threads",
      "Multi-Color Thread",
      "Variegated Thread",
      "Glow in Dark Thread",
    ],
  }

  const renderDropdownMenu = (menuKey: string, menuItems: string[]) => (
    <div
      className="relative group"
      onMouseEnter={() => setHoveredMenu(menuKey)}
      onMouseLeave={() => setHoveredMenu(null)}
    >
      <button className="flex items-center gap-1 hover:text-orange-600 transition-colors duration-200 group py-2">
        {menuKey} <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform duration-200" />
      </button>

      {hoveredMenu === menuKey && (
        <div className="absolute top-full left-0 mt-1 w-64 bg-white/95 backdrop-blur-md shadow-2xl rounded-lg border border-orange-100 z-50 animate-in slide-in-from-top-2 duration-200">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              href={`/${menuKey.toLowerCase().replace(" ", "-")}/${item.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
              className="block px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors duration-150 border-b border-orange-50 last:border-b-0 first:rounded-t-lg last:rounded-b-lg"
            >
              {item}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
  
  return (
    <>
      {/* Top Info Bar - Not Fixed */}
      <div
        className={`bg-gradient-to-r from-orange-50 via-orange-100 to-orange-50 py-2 transition-all duration-300 ${
          isScrolled ? "py-1" : "py-2"
        }`}
      >
        <div className="container mx-auto px-4 flex justify-end items-center gap-6 text-sm">
          <div className="flex items-center gap-2 text-gray-700 hover:text-orange-600 transition-all duration-200 hover:scale-105">
            <Globe className="w-4 h-4" />
            <span>WhatsApp: +86-0571-86171</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700 hover:text-orange-600 transition-all duration-200 hover:scale-105">
            <Search className="w-4 h-4" />
            <span>Free Inspection Service</span>
          </div>
        </div>
      </div>
      
      {/* Main Navbar - Fixed */}
      <header
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-white shadow-sm"
        }`}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center group">
              <div className="bg-gradient-to-r from-orange-500 via-orange-600 to-orange-500 text-white px-6 py-3 rounded-xl font-bold text-xl shadow-lg transform group-hover:scale-110 transition-all duration-300 group-hover:shadow-2xl group-hover:rotate-1">
                rr
              </div>
            </Link>

            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-orange-600 font-medium relative group py-2">
                Home
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-orange-600"></span>
              </Link>

              {Object.entries(menuItems).map(([menuKey, items]) => renderDropdownMenu(menuKey, items))}

              {["Markets", "Applications", "Quality", "About", "Blog", "Contact"].map((item) => (
                <Link
                  key={item}
                  href={`/${item.toLowerCase()}`}
                  className="hover:text-orange-600 transition-all duration-200 relative group py-2 hover:scale-105"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-600 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </nav>

            <Button
              variant="outline"
              className="md:hidden bg-transparent border-2 border-orange-300 hover:bg-orange-50 hover:border-orange-500 transition-all duration-200 hover:scale-105"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-orange-600" />
              ) : (
                <Menu className="w-5 h-5 text-orange-600" />
              )}
            </Button>
          </div>

          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 py-4 border-t-2 border-orange-200 animate-in slide-in-from-top-2 duration-300 bg-gradient-to-b from-orange-50 to-white rounded-lg">
              <nav className="flex flex-col space-y-2">
                <Link
                  href="/"
                  className="text-orange-600 font-medium py-3 px-4 rounded-lg hover:bg-orange-100 transition-all duration-200 border-l-4 border-orange-600"
                >
                  Home
                </Link>
                {Object.keys(menuItems).map((menuKey) => (
                  <Link
                    key={menuKey}
                    href={`/${menuKey.toLowerCase().replace(" ", "-")}`}
                    className="py-3 px-4 rounded-lg hover:bg-orange-100 transition-all duration-200 hover:border-l-4 hover:border-orange-400"
                  >
                    {menuKey}
                  </Link>
                ))}
                {["Markets", "Applications", "Quality", "About", "Blog", "Contact"].map((item) => (
                  <Link
                    key={item}
                    href={`/${item.toLowerCase()}`}
                    className="py-3 px-4 rounded-lg hover:bg-orange-100 transition-all duration-200 hover:border-l-4 hover:border-orange-400"
                  >
                    {item}
                  </Link>
                ))}
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  )
}
