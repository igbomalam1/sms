import { Eye, Target } from "lucide-react";

export function VisionMission() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Vision & Mission
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Guided by our core values, we strive to create an environment where every student can thrive.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-xl border border-blue-100">
            <div className="h-12 w-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
              <Eye className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To be a world-class institution that produces well-rounded, innovative,
              and morally upright leaders who will make positive impacts in their
              communities and the world at large.
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-xl border border-green-100">
            <div className="h-12 w-12 bg-green-600 rounded-xl flex items-center justify-center mb-4">
              <Target className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To provide quality education that nurtures talent, builds character,
              and prepares students for global challenges through innovative teaching
              methods and a supportive learning environment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
