import { BookOpen, Calculator, FlaskConical, Globe, BookMarked, Palette, Music, Activity } from "lucide-react";

const subjects = [
  { icon: BookOpen, name: "English Studies", description: "Grammar, literature, and creative writing" },
  { icon: Calculator, name: "Mathematics", description: "Arithmetic, algebra, geometry, and statistics" },
  { icon: FlaskConical, name: "Sciences", description: "Biology, chemistry, and physics" },
  { icon: Globe, name: "Social Studies", description: "History, geography, and civics" },
  { icon: BookMarked, name: "Languages", description: "French, Arabic, and indigenous languages" },
  { icon: Palette, name: "Creative Arts", description: "Fine arts, music, and drama" },
  { icon: Music, name: "Music", description: "Instrumental and vocal training" },
  { icon: Activity, name: "Physical Education", description: "Sports, fitness, and health education" },
];

export default function AcademicsPage() {
  return (
    <>
      <div className="bg-gradient-to-r from-blue-600 to-indigo-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Academics</h1>
          <p className="text-blue-100 text-lg">Comprehensive curriculum for holistic development</p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Subjects</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We offer a wide range of subjects designed to provide a well-rounded education.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {subjects.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.name} className="p-6 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
                  <Icon className="h-10 w-10 text-blue-600 mb-4" />
                  <h3 className="font-semibold text-gray-900 mb-2">{s.name}</h3>
                  <p className="text-sm text-gray-600">{s.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Nursery Section</h3>
              <p className="text-gray-600 text-sm mb-4">Ages 3-5 years. Early childhood education focusing on foundational skills through play-based learning.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Pre-reading and numeracy</li>
                <li>• Creative play and arts</li>
                <li>• Social skills development</li>
                <li>• Music and movement</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-xl border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Primary Section</h3>
              <p className="text-gray-600 text-sm mb-4">Grades 1-6. Building strong foundations in core subjects with enrichment programs.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Comprehensive core curriculum</li>
                <li>• ICT and computer skills</li>
                <li>• Sports and physical education</li>
                <li>• Moral and religious studies</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-xl border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Secondary Section</h3>
              <p className="text-gray-600 text-sm mb-4">Grades 7-12. Preparing students for national examinations and higher education.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Sciences and arts tracks</li>
                <li>• Exam preparation (WAEC/NECO)</li>
                <li>• Career guidance counseling</li>
                <li>• Leadership and clubs</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
