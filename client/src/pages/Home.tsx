import { Button } from '@/components/ui/button';
import { ArrowRight, Heart, Zap, Leaf } from 'lucide-react';
import { Link } from 'wouter';

/**
 * Home Page
 * Design: Medical Minimalism - Clean hero section with service highlights
 * Features: Hero with CTA, service cards, clinic intro, testimonial section
 */
export default function Home() {
  const services = [
    {
      icon: Heart,
      title: 'Pain Relief',
      description: 'Advanced techniques to reduce pain and improve mobility',
    },
    {
      icon: Zap,
      title: 'Rehabilitation',
      description: 'Comprehensive recovery programs tailored to your needs',
    },
    {
      icon: Leaf,
      title: 'Fitness Plans',
      description: 'Personalized exercise programs for strength and wellness',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="container py-20 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                  Ease Your Pain
                </h1>
                <p className="text-2xl text-blue-600 font-semibold">
                  Advance Physiotherapy Clinic
                </p>
              </div>

              <p className="text-lg text-gray-600 leading-relaxed">
                Turn Your Pain Into Power. We provide professional physiotherapy services using modern techniques and personalized care to help you recover and reclaim your active lifestyle.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg h-auto">
                  Book Appointment
                </Button>
                <Link href="/services" className="inline-flex items-center justify-center px-8 py-6 text-lg font-medium border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors no-underline">
                  Explore Services <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
                <div>
                  <p className="text-3xl font-bold text-blue-600">500+</p>
                  <p className="text-sm text-gray-600">Happy Patients</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-green-600">15+</p>
                  <p className="text-sm text-gray-600">Years Experience</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-coral-600">98%</p>
                  <p className="text-sm text-gray-600">Success Rate</p>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="rounded-lg overflow-hidden shadow-soft-lg">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663403318671/YP2vbxsYiUNTBiwUXUmykE/hero-main-dHumKHdH5zRTXhxeEGefdv.webp"
                  alt="Professional physiotherapy treatment"
                  className="w-full h-auto object-cover"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-green-100 rounded-full opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlight Section */}
      <section className="bg-gray-50 py-20 md:py-32">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive physiotherapy services designed to help you recover, rehabilitate, and reclaim your active lifestyle
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="card-medical bg-white"
                >
                  <div className="flex items-center justify-center w-16 h-16 rounded-lg bg-gradient-to-br from-blue-100 to-blue-50 mb-6">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="inline-flex items-center justify-center px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors no-underline">
              View All Services <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white py-20 md:py-32">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Image */}
            <div className="order-2 md:order-1">
              <div className="rounded-lg overflow-hidden shadow-soft-lg">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663403318671/YP2vbxsYiUNTBiwUXUmykE/service-highlight-2-kciTS3tKwCMK5fDCi9F4J6.webp"
                  alt="Physiotherapy rehabilitation exercises"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            {/* Right Content */}
            <div className="order-1 md:order-2 space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                Why Choose Us?
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                At Ease Your Pain Advance Physiotherapy Clinic, we combine modern medical techniques with personalized patient care to deliver exceptional results.
              </p>

              <ul className="space-y-4">
                {[
                  'Expert physiotherapists with advanced qualifications',
                  'State-of-the-art equipment and modern techniques',
                  'Personalized treatment plans for each patient',
                  'Proven track record of successful recoveries',
                  'Compassionate, patient-centered care',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mt-1">
                      <span className="text-green-600 font-bold">✓</span>
                    </div>
                    <span className="text-gray-700 text-lg">{item}</span>
                  </li>
                ))}
              </ul>

              <Link href="/about" className="inline-flex items-center justify-center px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors no-underline mt-6">
                Learn More About Us <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-20 md:py-32">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Start Your Recovery?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Book your appointment today and take the first step towards turning your pain into power.
          </p>
          <Button className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-6 text-lg h-auto font-semibold">
            Book Your Appointment Now
          </Button>
        </div>
      </section>
    </div>
  );
}
