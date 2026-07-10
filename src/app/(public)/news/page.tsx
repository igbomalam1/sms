import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const articles = [
  { title: "Annual Science Fair 2026", excerpt: "Students showcase innovative projects...", date: "March 15, 2026", category: "Events", image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600" },
  { title: "National Exam Results", excerpt: "Our students achieve 98% pass rate...", date: "February 28, 2026", category: "Achievements", image: "https://images.unsplash.com/photo-1523050854058-8df90110c7f1?w=600" },
  { title: "New E-Learning Platform", excerpt: "Introducing our state-of-the-art digital learning platform...", date: "January 20, 2026", category: "News", image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600" },
  { title: "Sports Day 2026", excerpt: "Annual sports day with record participation...", date: "December 15, 2025", category: "Events", image: "https://images.unsplash.com/photo-1562774053-701939374585?w=600" },
  { title: "Parent-Teacher Conference", excerpt: "Building stronger school-home partnerships...", date: "November 20, 2025", category: "Events", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600" },
  { title: "Community Outreach Program", excerpt: "Students participate in community service...", date: "October 10, 2025", category: "Activities", image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600" },
];

export default function NewsPage() {
  return (
    <>
      <div className="bg-gradient-to-r from-blue-600 to-indigo-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">News & Events</h1>
          <p className="text-blue-100 text-lg">Stay informed with the latest updates</p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <div key={article.title} className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-5">
                  <span className="inline-block px-2.5 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full mb-3">
                    {article.category}
                  </span>
                  <h3 className="font-semibold text-gray-900 mb-2">{article.title}</h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{article.excerpt}</p>
                  <div className="flex items-center text-xs text-gray-500">
                    <Calendar className="h-3 w-3 mr-1" />
                    {article.date}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button variant="outline" size="lg">
              Load More
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
