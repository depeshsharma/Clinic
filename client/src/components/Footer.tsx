import { Link } from 'wouter';
import { Phone, Mail, MapPin, Leaf } from 'lucide-react';

/**
 * Footer Component
 * Design: Medical Minimalism - Clean footer with contact information and quick links
 * Features: Contact details, quick navigation, professional layout
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-border">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-blue-600">Ease Your Pain</h3>
                <p className="text-xs text-gray-600">Physiotherapy Clinic</p>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              Turn Your Pain Into Power. Professional physiotherapy services for your recovery.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-gray-600 hover:text-blue-600 transition-colors no-underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-gray-600 hover:text-blue-600 transition-colors no-underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-gray-600 hover:text-blue-600 transition-colors no-underline">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/therapy" className="text-sm text-gray-600 hover:text-blue-600 transition-colors no-underline">
                  Therapy
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                  Pain Relief
                </a>
              </li>
              <li>
                <a href="#services" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                  Rehabilitation
                </a>
              </li>
              <li>
                <a href="#services" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                  Sports Injury
                </a>
              </li>
              <li>
                <a href="#services" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                  Fitness Plans
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600">79864-83633</p>
                  <p className="text-sm text-gray-600">73072-99996</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <a href="mailto:ashmpreet.rattan@gmail.com" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                  ashmpreet.rattan@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-600">
                  213/74D, Street No. 10<br />
                  New Kundanpuri, Civil Lines<br />
                  Ludhiana
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-600">
              &copy; {currentYear} Ease Your Pain Advance Physiotherapy Clinic. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
