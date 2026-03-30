import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Services Page
 * Design: Medical Minimalism - Comprehensive service listing with cards
 * Features: Service categories, detailed descriptions, CTA
 */
export default function Services() {
  const serviceCategories = [
    {
      title: 'Treatment Techniques',
      services: [
        'Advanced Manual Therapy',
        'Electro Therapy',
        'Tapping',
        'Dry Needling',
        'Cupping Therapy',
        'Neural Mobilization',
        'Facial Distortion Model',
      ],
    },
    {
      title: 'Specialized Rehabilitation',
      services: [
        'Stroke Rehabilitation',
        'Supervised Exercise Therapy',
        'Post Surgery Physiotherapy',
        'Sports Injury Rehabilitation',
        'Physiotherapy for Cerebral Palsy',
      ],
    },
    {
      title: 'Pain Management',
      services: [
        'Neck Pain Management',
        'Shoulder Pain Management',
        'Back Pain Management',
        'Knee Pain Management',
        'PIVD (Prolapsed Intervertebral Disc)',
      ],
    },
    {
      title: 'Wellness Programs',
      services: [
        'Exercise / Fitness Plan',
        'Mobility Enhancement',
        'Strength Training',
        'Flexibility Programs',
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-20 md:py-32">
        <div className="container text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Comprehensive physiotherapy services using modern techniques and evidence-based practices
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-white py-20 md:py-32">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {serviceCategories.map((category, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-8 shadow-soft">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <div className="w-1 h-8 bg-blue-600 rounded"></div>
                  {category.title}
                </h3>
                <ul className="space-y-3">
                  {category.services.map((service, serviceIndex) => (
                    <li key={serviceIndex} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{service}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Services Section */}
      <section className="bg-gray-50 py-20 md:py-32">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16">
            Featured Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Manual Therapy */}
            <div className="bg-white rounded-lg overflow-hidden shadow-soft">
              <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl mb-2">🤲</div>
                  <p className="text-blue-600 font-semibold">Manual Therapy</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Advanced Manual Therapy</h3>
                <p className="text-gray-600 mb-4">
                  Hands-on techniques performed by our expert physiotherapists to improve mobility, reduce pain, and restore function. Includes joint mobilization, soft tissue massage, and therapeutic manipulation.
                </p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Learn More
                </Button>
              </div>
            </div>

            {/* Electro Therapy */}
            <div className="bg-white rounded-lg overflow-hidden shadow-soft">
              <div className="h-48 bg-gradient-to-br from-green-100 to-green-50 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl mb-2">⚡</div>
                  <p className="text-green-600 font-semibold">Electro Therapy</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Electro Therapy</h3>
                <p className="text-gray-600 mb-4">
                  Advanced electrical modalities including TENS, EMS, and ultrasound therapy to reduce pain, improve circulation, and accelerate healing. Safe and effective for various conditions.
                </p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Learn More
                </Button>
              </div>
            </div>

            {/* Dry Needling */}
            <div className="bg-white rounded-lg overflow-hidden shadow-soft">
              <div className="h-48 bg-gradient-to-br from-orange-100 to-orange-50 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl mb-2">💉</div>
                  <p className="text-orange-600 font-semibold">Dry Needling</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Dry Needling</h3>
                <p className="text-gray-600 mb-4">
                  A modern technique using thin needles to treat muscle pain and trigger points. Highly effective for chronic pain, muscle tension, and sports injuries.
                </p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Learn More
                </Button>
              </div>
            </div>

            {/* Rehabilitation */}
            <div className="bg-white rounded-lg overflow-hidden shadow-soft">
              <div className="h-48 bg-gradient-to-br from-purple-100 to-purple-50 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl mb-2">💪</div>
                  <p className="text-purple-600 font-semibold">Rehabilitation</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Comprehensive Rehabilitation</h3>
                <p className="text-gray-600 mb-4">
                  Personalized exercise programs and rehabilitation protocols for post-surgical recovery, stroke rehabilitation, and sports injury recovery. Tailored to your specific needs.
                </p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Learn More
                </Button>
              </div>
            </div>

            {/* Cupping Therapy */}
            <div className="bg-white rounded-lg overflow-hidden shadow-soft">
              <div className="h-48 bg-gradient-to-br from-red-100 to-red-50 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl mb-2">🫖</div>
                  <p className="text-red-600 font-semibold">Cupping Therapy</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Cupping Therapy</h3>
                <p className="text-gray-600 mb-4">
                  Traditional therapy technique using cups to improve circulation, reduce muscle tension, and promote healing. Excellent for pain relief and muscle recovery.
                </p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Learn More
                </Button>
              </div>
            </div>

            {/* Fitness Plans */}
            <div className="bg-white rounded-lg overflow-hidden shadow-soft">
              <div className="h-48 bg-gradient-to-br from-teal-100 to-teal-50 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl mb-2">🏃</div>
                  <p className="text-teal-600 font-semibold">Fitness Plans</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Exercise & Fitness Plans</h3>
                <p className="text-gray-600 mb-4">
                  Customized exercise programs designed to improve strength, flexibility, and overall fitness. Suitable for all fitness levels and recovery stages.
                </p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Our Services Section */}
      <section className="bg-white py-20 md:py-32">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16">
            Why Choose Our Services?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✓</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Expert Care</h3>
              <p className="text-gray-600">
                Treated by highly qualified physiotherapists with advanced degrees and extensive experience
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✓</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Modern Equipment</h3>
              <p className="text-gray-600">
                State-of-the-art facilities and equipment for optimal treatment outcomes
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✓</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Personalized Plans</h3>
              <p className="text-gray-600">
                Customized treatment plans tailored to your specific condition and goals
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-20 md:py-32">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Experience Our Services?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Schedule your consultation today and discover how our services can help you recover and thrive.
          </p>
          <Button className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-6 text-lg h-auto font-semibold">
            Book Your Appointment <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}
