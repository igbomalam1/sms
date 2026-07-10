import { Button } from "@/components/ui/button";

const categories = ["All", "Events", "Activities", "Achievements", "Sports", "Cultural"];

const images = [
  { src: "https://images.unsplash.com/photo-1523050854058-8df90110c7f1?w=600", title: "Graduation Day 2025", category: "Events" },
  { src: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600", title: "Science Fair", category: "Events" },
  { src: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600", title: "Library Session", category: "Activities" },
  { src: "https://images.unsplash.com/photo-1562774053-701939374585?w=600", title: "Sports Day", category: "Sports" },
  { src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600", title: "Inter-House Competition", category: "Sports" },
  { src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600", title: "Cultural Day", category: "Cultural" },
  { src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600", title: "Prize Giving Day", category: "Achievements" },
  { src: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600", title: "Debate Competition", category: "Activities" },
  { src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600", title: "Study Group", category: "Activities" },
];

export default function GalleryPage() {
  return (
    <>
      <div className="bg-gradient-to-r from-blue-600 to-indigo-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Gallery</h1>
          <p className="text-blue-100 text-lg">Moments captured at our school</p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                className="px-4 py-2 text-sm font-medium rounded-lg border border-gray-300 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-colors"
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((img) => (
              <div key={img.title} className="group relative rounded-xl overflow-hidden bg-gray-100">
                <img src={img.src} alt={img.title} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform">
                  <h3 className="font-semibold">{img.title}</h3>
                  <span className="text-xs text-gray-300">{img.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
