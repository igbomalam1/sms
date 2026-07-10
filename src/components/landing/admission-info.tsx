import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileText, ClipboardCheck, Calendar, CreditCard } from "lucide-react";

const steps = [
  { icon: FileText, title: "Submit Application", description: "Fill out the online application form with required documents." },
  { icon: ClipboardCheck, title: "Entrance Assessment", description: "Attend scheduled assessment or interview." },
  { icon: Calendar, title: "Review & Confirmation", description: "Receive admission decision within 2 weeks." },
  { icon: CreditCard, title: "Acceptance & Payment", description: "Accept offer and pay required fees to secure placement." },
];

export function AdmissionInfo() {
  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Admission Process
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Join our community of learners. Here&apos;s how to get started.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="relative bg-white p-6 rounded-xl border border-gray-200 text-center">
                <div className="absolute -top-3 -left-3 h-8 w-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>
                <Icon className="h-10 w-10 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.description}</p>
              </div>
            );
          })}
        </div>
        <div className="text-center">
          <Link href="/admission">
            <Button size="lg">
              Start Your Application
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
