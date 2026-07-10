import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";

const news = [
  {
    title: "Annual Science Fair 2026",
    excerpt: "Students showcase innovative projects at this year's science and technology exhibition.",
    date: "March 15, 2026",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400",
    category: "Events",
  },
  {
    title: "National Exam Results Released",
    excerpt: "Our students achieve 98% pass rate in the national examinations.",
    date: "February 28, 2026",
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=400",
    category: "Achievements",
  },
  {
    title: "New E-Learning Platform Launch",
    excerpt: "Introducing our state-of-the-art digital learning platform for students.",
    date: "January 20, 2026",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400",
    category: "News",
  },
];

export function NewsEvents() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              News & Events
            </h2>
            <p className="text-gray-600">Stay updated with the latest happenings</p>
          </div>
          <Link href="/news" className="hidden sm:block">
            <Button variant="outline" size="sm">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {news.map((item) => (
            <div key={item.title} className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5">
                <span className="inline-block px-2.5 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full mb-3">
                  {item.category}
                </span>
                <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.excerpt}</p>
                <div className="flex items-center text-xs text-gray-500">
                  <Calendar className="h-3 w-3 mr-1" />
                  {item.date}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8 sm:hidden">
          <Link href="/news">
            <Button variant="outline">
              View All News
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
