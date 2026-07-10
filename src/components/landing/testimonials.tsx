import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Mrs. Sarah Johnson",
    role: "Parent",
    content: "DevI Software Academy has been instrumental in my child's academic and personal growth. The teachers are dedicated and the environment is nurturing.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
  },
  {
    name: "Mr. David Okafor",
    role: "Parent",
    content: "The quality of education here is outstanding. My children have developed strong character and excel in their studies. Highly recommended!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
  },
  {
    name: "Dr. Amina Suleiman",
    role: "Alumni Parent",
    content: "Three of my children graduated from here and all gained admission to top universities. The foundation they received was solid.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
  },
];

export function Testimonials() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-blue-600 to-indigo-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What Parents Say
          </h2>
          <p className="text-blue-200 max-w-2xl mx-auto">
            Hear from parents about their experience with our school.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
              <Quote className="h-8 w-8 text-blue-300 mb-4" />
              <p className="text-blue-100 mb-6 leading-relaxed text-sm">&ldquo;{t.content}&rdquo;</p>
              <div className="flex items-center space-x-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <div className="flex items-center space-x-3">
                <img src={t.image} alt={t.name} className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-blue-300">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
