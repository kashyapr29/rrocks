import Image from "next/image"
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">RR</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">RRocks Thread</h3>
                <p className="text-gray-400 text-sm">Quality Thread Manufacturer</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Leading manufacturer of high-quality sewing and embroidery threads with over 20 years of experience in the
              textile industry, proudly serving from India.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, index) => (
                <button
                  key={index}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-orange-500 transition-colors duration-200"
                >
                  <Icon className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>

          {/* Products */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-orange-400">Products</h4>
            <ul className="space-y-3">
              {[
                "Sewing Thread",
                "Embroidery Thread",
                "Industrial Thread",
                "Specialty Thread",
                "Bonded Nylon Thread",
                "Viscose Rayon Thread",
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-300 hover:text-orange-400 transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-orange-400">Services</h4>
            <ul className="space-y-3">
              {[
                "OEM & ODM Service",
                "Digital Color Matching",
                "Quality Testing",
                "Custom Solutions",
                "Technical Support",
                "Global Shipping",
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-300 hover:text-orange-400 transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-orange-400">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">123 Industrial Zone</p>
                  <p className="text-gray-300">Mumbai, India 400001</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orange-400 flex-shrink-0" />
                <p className="text-gray-300">+91 22 1234 5678</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-orange-400 flex-shrink-0" />
                <p className="text-gray-300">info@rrocksthread.com</p>
              </div>
            </div>

            {/* Certifications */}
            <div className="pt-4">
              <p className="text-sm text-gray-400 mb-3">Certified by:</p>
              <div className="flex gap-3">
                {["ISO 9001", "OEKO-TEX", "GRS"].map((cert) => (
                  <div key={cert} className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center">
                    <Image
                      src={`/placeholder.svg?height=32&width=32&query=${cert} logo`}
                      alt={cert}
                      width={32}
                      height={32}
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Updated copyright text */}
            <p className="text-gray-400 text-sm">© 2024 RRocks Thread Factory. All rights reserved.</p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-200">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
