import { CheckCircle2, Zap, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Therapy Page
 * Design: Medical Minimalism - Therapy conditions with checkmarks and treatment details
 * Features: Therapy conditions, treatment methods, success stories
 */
export default function Therapy() {
  const therapies = [
    {
      title: 'PIVD (Prolapsed Intervertebral Disc)',
      description: 'Specialized treatment for disc herniation and nerve compression',
      icon: '🔵',
    },
    {
      title: 'Knee Pain Physiotherapy',
      description: 'Comprehensive treatment for knee pain and mobility issues',
      icon: '🦵',
    },
    {
      title: 'Stroke Physiotherapy Rehabilitation',
      description: 'Specialized rehabilitation for stroke recovery and motor function',
      icon: '🧠',
    },
    {
      title: 'Knee Care',
      description: 'Preventive and therapeutic care for knee health',
      icon: '💪',
    },
  ];

  const treatments = [
    {
      title: 'Spine Mobilization',
      description: 'Advanced techniques to improve spinal mobility and reduce pain through controlled movements and manual therapy.',
      benefits: ['Improved mobility', 'Pain reduction', 'Better posture', 'Enhanced function'],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-20 md:py-32">
        <div className="container text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Therapy & Treatment</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Specialized therapy programs for various conditions and recovery needs
          </p>
        </div>
      </section>

      {/* Therapy Conditions Section */}
      <section className="bg-white py-20 md:py-32">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16">
            Therapy Conditions We Treat
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {therapies.map((therapy, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-8 shadow-soft hover:shadow-soft-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="text-4xl flex-shrink-0">{therapy.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-start gap-3 mb-3">
                      <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                      <h3 className="text-xl font-bold text-gray-900">
                        {therapy.title}
                      </h3>
                    </div>
                    <p className="text-gray-600">
                      {therapy.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="max-w-3xl mx-auto bg-blue-50 rounded-lg p-8 border-l-4 border-blue-600">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Our Approach</h3>
            <p className="text-gray-600 leading-relaxed">
              Each therapy program is customized based on your specific condition, medical history, and recovery goals. Our experienced physiotherapists use evidence-based techniques combined with modern equipment to ensure optimal results and faster recovery.
            </p>
          </div>
        </div>
      </section>

      {/* Treatment Methods Section */}
      <section className="bg-gray-50 py-20 md:py-32">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16">
            Treatment Methods
          </h2>

          {treatments.map((treatment, index) => (
            <div key={index} className="max-w-4xl mx-auto bg-white rounded-lg shadow-soft overflow-hidden mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 md:p-12">
                {/* Left Content */}
                <div className="space-y-6">
                  <h3 className="text-3xl font-bold text-gray-900">
                    {treatment.title}
                  </h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {treatment.description}
                  </p>

                  <div>
                    <h4 className="font-bold text-gray-900 mb-4">Key Benefits</h4>
                    <ul className="space-y-3">
                      {treatment.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-green-600"></div>
                          <span className="text-gray-700">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button className="bg-blue-600 hover:bg-blue-700 text-white w-full md:w-auto">
                    Learn More <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>

                {/* Right Visual */}
                <div className="flex items-center justify-center">
                  <div className="w-full aspect-square bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <Zap className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                      <p className="text-gray-600 font-medium">Spine Mobilization</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="bg-white py-20 md:py-32">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16">
            Patient Success Stories
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Rajesh Kumar',
                condition: 'Back Pain',
                result: 'Recovered from chronic back pain and returned to active lifestyle',
              },
              {
                name: 'Priya Singh',
                condition: 'Knee Injury',
                result: 'Successfully rehabilitated after sports injury with full mobility restored',
              },
              {
                name: 'Amit Patel',
                condition: 'Post-Surgery Recovery',
                result: 'Achieved complete recovery after shoulder surgery in record time',
              },
            ].map((story, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-8 shadow-soft">
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">
                  "{story.result}"
                </p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-bold text-gray-900">{story.name}</p>
                  <p className="text-sm text-gray-600">{story.condition}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Process Section */}
      <section className="bg-gray-50 py-20 md:py-32">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16">
            Our Treatment Process
          </h2>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {[
                {
                  step: '01',
                  title: 'Initial Assessment',
                  description: 'Comprehensive evaluation of your condition, medical history, and recovery goals',
                },
                {
                  step: '02',
                  title: 'Personalized Plan',
                  description: 'Development of a customized treatment plan tailored to your specific needs',
                },
                {
                  step: '03',
                  title: 'Active Treatment',
                  description: 'Regular therapy sessions using proven techniques and modern equipment',
                },
                {
                  step: '04',
                  title: 'Progress Monitoring',
                  description: 'Continuous assessment and adjustment of treatment for optimal results',
                },
                {
                  step: '05',
                  title: 'Recovery & Maintenance',
                  description: 'Guidance on exercises and lifestyle changes for long-term wellness',
                },
              ].map((item, index) => (
                <div key={index} className="flex gap-8 items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-600 text-white font-bold text-lg">
                      {item.step}
                    </div>
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-20 md:py-32">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Start Your Recovery Journey Today
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Schedule a consultation with our expert physiotherapists and discover the right therapy for your condition.
          </p>
          <Button className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-6 text-lg h-auto font-semibold">
            Book Your Therapy Session <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}
