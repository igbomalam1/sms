import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Users, Trophy, Globe } from "lucide-react";

const stats = [
  { icon: Users, value: "500+", label: "Students" },
  { icon: BookOpen, value: "50+", label: "Qualified Teachers" },
  { icon: Trophy, value: "98%", label: "Pass Rate" },
  { icon: Globe, value: "15+", label: "Years of Excellence" },
];

export function AboutSummary() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Welcome to DevI Software Academy
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              At DevI Software Academy, we believe in nurturing the whole child. Our
              comprehensive curriculum combines academic rigor with character development,
              preparing students for success in an ever-changing world.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              With over 15 years of educational excellence, we have consistently produced
              outstanding students who excel in national and international examinations.
            </p>
            <Link href="/about">
              <Button variant="outline">
                Read More About Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400"
              alt="School building"
              className="rounded-xl w-full h-48 object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1523050854058-8df90110c7f1?w=400"
              alt="Students in class"
              className="rounded-xl w-full h-48 object-cover mt-6"
            />
            <img
              src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=400"
              alt="Library"
              className="rounded-xl w-full h-48 object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1562774053-701939374585?w=400"
              alt="Sports"
              className="rounded-xl w-full h-48 object-cover mt-6"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="text-center p-6 bg-blue-50 rounded-xl">
                <Icon className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
