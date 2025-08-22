import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Calendar, MapPin, Phone, Mail } from "lucide-react"

export default function MarketsPage() {
  const marketArticles = [
    {
      id: 1,
      date: "16 April 2025",
      title: "Popular RRocks Thread in Mumbai",
      description:
        "Popular RRocks Thread in Mumbai Market. RRocks Mumbai office is at Andheri East, providing premium quality threads for textile manufacturers across Maharashtra. Our Mumbai facility serves over 500+ garment manufacturers with specialized embroidery threads, industrial sewing threads, and custom color matching services. The strategic location allows us to efficiently serve the entire Western India textile corridor.",
      image: "https://www.amann.com/fileadmin/user_upload/AMANN_apparel_tile_landing_page.jpg",
      location: "Mumbai, Maharashtra",
    },
    {
      id: 2,
      date: "12 April 2025",
      title: "RRocks Thread Expansion in Delhi",
      description:
        "RRocks Thread establishes strong presence in Delhi NCR region, serving major garment manufacturers with high-quality embroidery and sewing threads. Our Delhi distribution center covers the entire North Indian market, providing same-day delivery to local manufacturers and next-day delivery across Punjab, Haryana, and Uttar Pradesh. We specialize in bulk orders for export-oriented garment units.",
      image: "https://www.amann.com/fileadmin/user_upload/AMANN_apparel_tile_landing_page.jpg",
      location: "Delhi, NCR",
    },
    {
      id: 3,
      date: "08 April 2025",
      title: "Bangalore Textile Market Growth",
      description:
        "RRocks Thread captures significant market share in Bangalore's growing textile industry, providing innovative thread solutions for modern manufacturers. Our Bangalore operations focus on high-tech textile applications, serving IT city's growing fashion industry and traditional silk manufacturers. We offer specialized threads for both contemporary fashion brands and heritage textile artisans.",
      image: "https://www.amann.com/fileadmin/user_upload/AMANN_apparel_tile_landing_page.jpg",
      location: "Bangalore, Karnataka",
    },
    {
      id: 4,
      date: "05 April 2025",
      title: "Chennai Market Expansion",
      description:
        "RRocks Thread strengthens its position in Chennai's textile hub, offering comprehensive thread solutions for South Indian manufacturers. Our Chennai facility specializes in cotton threads for traditional South Indian textiles, serving handloom weavers, power loom manufacturers, and modern garment exporters. We maintain strong partnerships with Tamil Nadu's cooperative textile societies.",
      image: "https://www.amann.com/fileadmin/user_upload/AMANN_apparel_tile_landing_page.jpg",
      location: "Chennai, Tamil Nadu",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <Header />

      {/* Page Title */}
      <div className="py-16 text-center pt-32">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">Markets</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Discover RRocks Thread's presence across major textile markets in India
        </p>
      </div>

      {/* Market Articles Grid */}
      <div className="container mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {marketArticles.map((article, index) => (
            <div
              key={article.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:scale-105"
            >
              <div className="relative overflow-hidden">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  {article.location}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                  <Calendar className="w-4 h-4" />
                  {article.date}
                </div>

                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-orange-600 transition-colors duration-200">
                  {article.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">{article.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-700 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Expand Your Market with RRocks Thread</h2>
          <p className="text-orange-100 text-lg mb-8 max-w-2xl mx-auto">
            Join our growing network of partners across India. Contact us to explore opportunities in your region.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <div className="flex items-center gap-2 text-white">
              <Phone className="w-5 h-5" />
              <span>+91-98765-43210</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <Mail className="w-5 h-5" />
              <span>markets@rrocksthread.com</span>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
