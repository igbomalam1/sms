import { Laptop, GraduationCap, Shield, BookOpen, Award, Users } from "lucide-react";

const features = [
  { icon: Laptop, title: "E-Learning Platform", description: "Access courses, videos, and study materials online anytime, anywhere." },
  { icon: Shield, title: "CBT System", description: "Computer-based testing with instant results and performance analytics." },
  { icon: GraduationCap, title: "Expert Teachers", description: "Highly qualified and experienced educators dedicated to student success." },
  { icon: BookOpen, title: "Rich Curriculum", description: "Comprehensive curriculum covering academics, sports, and arts." },
  { icon: Award, title: "Excellence Record", description: "Consistently high performance in national and international examinations." },
  { icon: Users, title: "Community", description: "Strong partnership between school, parents, and the community." },
];

export function Features() {
  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Us
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide a comprehensive educational experience that prepares students for the future.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-md transition-shadow">
                <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-600">{f.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
