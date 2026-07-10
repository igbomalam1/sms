import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Phone } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 md:p-12 text-white text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Join Our School?
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Take the first step towards providing your child with an exceptional education.
            Admissions are now open for the current academic year.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/admission">
              <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50">
                Apply Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                <Phone className="mr-2 h-5 w-5" />
                Contact Us
              </Button>
            </Link>
          </div>
          <div className="mt-8 pt-8 border-t border-white/20">
            <div className="flex flex-wrap justify-center gap-6 text-sm text-blue-100">
              <span className="flex items-center">
                <Phone className="h-4 w-4 mr-2" /> +2349042714164
              </span>
              <span className="flex items-center">
                <Mail className="h-4 w-4 mr-2" /> hello@devicodes.com
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
