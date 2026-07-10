import Link from "next/link";
import { SITE_NAME } from "@/lib/constants";
import { Mail, Phone, MapPin, Globe, MessageCircle, Camera, Video } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
            <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">D</span>
            </div>
              <span className="font-bold text-xl text-white">{SITE_NAME}</span>
            </div>
            <p className="text-sm leading-relaxed">
              Providing quality education and nurturing young minds for a brighter future.
            </p>
            <div className="flex space-x-3 mt-4">
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-blue-600 transition-colors">
                <Globe className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-blue-600 transition-colors">
                <MessageCircle className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-blue-600 transition-colors">
                <Camera className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-blue-600 transition-colors">
                <Video className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link href="/admission" className="hover:text-blue-400 transition-colors">Admission</Link></li>
              <li><Link href="/academics" className="hover:text-blue-400 transition-colors">Academics</Link></li>
              <li><Link href="/gallery" className="hover:text-blue-400 transition-colors">Gallery</Link></li>
              <li><Link href="/news" className="hover:text-blue-400 transition-colors">News & Events</Link></li>
              <li><Link href="/contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Portals</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/auth/login?role=admin" className="hover:text-blue-400 transition-colors">Admin Portal</Link></li>
              <li><Link href="/auth/login?role=student" className="hover:text-blue-400 transition-colors">Student Portal</Link></li>
              <li><Link href="/auth/login?role=teacher" className="hover:text-blue-400 transition-colors">Teacher Portal</Link></li>
              <li><Link href="/auth/login?role=parent" className="hover:text-blue-400 transition-colors">Parent Portal</Link></li>
              <li><Link href="/result-checker" className="hover:text-blue-400 transition-colors">Result Checker</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-0.5 text-blue-400 shrink-0" />
                <span>DevI Software Academy, Nigeria</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-blue-400 shrink-0" />
                <span>+2349042714164</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-blue-400 shrink-0" />
                <span>hello@devicodes.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
