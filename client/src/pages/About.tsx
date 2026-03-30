import { Phone, Mail, MapPin, Award, Users, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * About Page
 * Design: Medical Minimalism - Professional about section with doctor info
 * Features: Clinic overview, doctor profile, contact details, values
 */
export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-20 md:py-32">
        <div className="container text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About Us</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Professional physiotherapy services dedicated to your recovery and wellness
          </p>
        </div>
      </section>

      {/* Clinic Overview */}
      <section className="bg-white py-20 md:py-32">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                About Ease Your Pain Clinic
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Ease Your Pain Advance Physiotherapy Clinic is a modern, patient-centered healthcare facility dedicated to providing comprehensive physiotherapy services. We specialize in helping patients recover from injuries, manage chronic pain, and improve their overall quality of life.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our clinic combines advanced medical techniques with compassionate care to deliver personalized treatment plans that address each patient's unique needs. With a focus on evidence-based practice and continuous improvement, we've helped hundreds of patients turn their pain into power.
              </p>

              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
                <div>
                  <p className="text-3xl font-bold text-blue-600">500+</p>
                  <p className="text-sm text-gray-600">Patients Treated</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-green-600">15+</p>
                  <p className="text-sm text-gray-600">Years of Service</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-orange-500">98%</p>
                  <p className="text-sm text-gray-600">Success Rate</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-8 shadow-soft">
                <div className="flex items-center gap-4 mb-4">
                  <Award className="w-8 h-8 text-blue-600" />
                  <h3 className="text-xl font-bold text-gray-900">Our Mission</h3>
                </div>
                <p className="text-gray-600">
                  To provide exceptional physiotherapy services that empower patients to recover, rehabilitate, and reclaim their active lifestyles with confidence and support.
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-8 shadow-soft">
                <div className="flex items-center gap-4 mb-4">
                  <Users className="w-8 h-8 text-green-600" />
                  <h3 className="text-xl font-bold text-gray-900">Our Values</h3>
                </div>
                <ul className="space-y-2 text-gray-600">
                  <li>• Patient-centered care and compassion</li>
                  <li>• Professional excellence and expertise</li>
                  <li>• Evidence-based treatment methods</li>
                  <li>• Continuous learning and improvement</li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-lg p-8 shadow-soft">
                <div className="flex items-center gap-4 mb-4">
                  <Zap className="w-8 h-8 text-orange-500" />
                  <h3 className="text-xl font-bold text-gray-900">Our Approach</h3>
                </div>
                <p className="text-gray-600">
                  We combine modern physiotherapy techniques with personalized treatment plans to ensure optimal recovery and long-term wellness for every patient.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctor Profile Section */}
      <section className="bg-gray-50 py-20 md:py-32">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16">
            Meet Our Expert
          </h2>

          <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-soft overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 md:p-12">
              {/* Doctor Image Placeholder */}
              <div className="flex items-center justify-center">
                <div className="w-full aspect-square bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Award className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                    <p className="text-gray-600 font-medium">Dr. Ashmpreet Kaur</p>
                  </div>
                </div>
              </div>

              {/* Doctor Info */}
              <div className="flex flex-col justify-center space-y-6">
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">
                    Dr. Ashmpreet Kaur
                  </h3>
                  <p className="text-lg text-blue-600 font-semibold">
                    Founder & Chief Physiotherapist
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Qualifications</h4>
                    <p className="text-gray-600">
                      M.P.T (Master of Physiotherapy) - Neurology
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Expertise</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>• Neurological Physiotherapy</li>
                      <li>• Manual Therapy Techniques</li>
                      <li>• Sports Injury Rehabilitation</li>
                      <li>• Post-Surgical Recovery</li>
                      <li>• Chronic Pain Management</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Experience</h4>
                    <p className="text-gray-600">
                      15+ years of professional experience in physiotherapy and patient rehabilitation
                    </p>
                  </div>
                </div>

                <p className="text-gray-600 italic border-l-4 border-blue-600 pl-4">
                  "My passion is helping patients overcome their challenges and reclaim their quality of life through evidence-based physiotherapy."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Details Section */}
      <section className="bg-white py-20 md:py-32">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16">
            Get In Touch
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Phone */}
            <div className="card-medical">
              <div className="flex items-center justify-center w-16 h-16 rounded-lg bg-blue-100 mb-6">
                <Phone className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Phone</h3>
              <p className="text-gray-600 mb-2">79864-83633</p>
              <p className="text-gray-600">73072-99996</p>
            </div>

            {/* Email */}
            <div className="card-medical">
              <div className="flex items-center justify-center w-16 h-16 rounded-lg bg-green-100 mb-6">
                <Mail className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Email</h3>
              <a href="mailto:ashmpreet.rattan@gmail.com" className="text-blue-600 hover:underline">
                ashmpreet.rattan@gmail.com
              </a>
            </div>

            {/* Address */}
            <div className="card-medical">
              <div className="flex items-center justify-center w-16 h-16 rounded-lg bg-orange-100 mb-6">
                <MapPin className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Address</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                213/74D, Street No. 10<br />
                New Kundanpuri, Civil Lines<br />
                Ludhiana
              </p>
            </div>
          </div>

          {/* Clinic Hours */}
          <div className="max-w-2xl mx-auto bg-gray-50 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Clinic Hours</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                <span className="font-medium text-gray-900">Monday - Friday</span>
                <span className="text-gray-600">8:00 AM - 5:00 PM</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                <span className="font-medium text-gray-900">Saturday</span>
                <span className="text-gray-600">By Appointment</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium text-gray-900">Sunday</span>
                <span className="text-gray-600">Closed</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-20 md:py-32">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Begin Your Recovery?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Contact us today to schedule your appointment and start your journey to better health.
          </p>
          <Button className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-6 text-lg h-auto font-semibold">
            Book Your Appointment
          </Button>
        </div>
      </section>
    </div>
  );
}
