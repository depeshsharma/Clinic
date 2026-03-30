import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MapView } from '@/components/Map';

/**
 * Contact Page
 * Design: Medical Minimalism - Contact form, map, and clinic information
 * Features: Contact form, location map, clinic hours, contact details
 */
export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', phone: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-20 md:py-32">
        <div className="container text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Get in touch with us for appointments, inquiries, or more information
          </p>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="bg-white py-20 md:py-32">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Phone */}
            <div className="bg-gray-50 rounded-lg p-8 shadow-soft text-center">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mx-auto mb-6">
                <Phone className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Phone</h3>
              <p className="text-gray-600 mb-2">79864-83633</p>
              <p className="text-gray-600">73072-99996</p>
              <p className="text-sm text-gray-500 mt-4">Mon - Fri: 8AM - 5PM</p>
            </div>

            {/* Email */}
            <div className="bg-gray-50 rounded-lg p-8 shadow-soft text-center">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mx-auto mb-6">
                <Mail className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Email</h3>
              <a href="mailto:ashmpreet.rattan@gmail.com" className="text-blue-600 hover:underline break-all">
                ashmpreet.rattan@gmail.com
              </a>
              <p className="text-sm text-gray-500 mt-4">We respond within 24 hours</p>
            </div>

            {/* Address */}
            <div className="bg-gray-50 rounded-lg p-8 shadow-soft text-center">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-orange-100 mx-auto mb-6">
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
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="bg-gray-50 py-20 md:py-32">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-lg shadow-soft p-8 md:p-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Send us a Message</h2>

              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                  <p className="text-green-700 font-semibold mb-2">Thank you for your message!</p>
                  <p className="text-green-600">We'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Field */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-900 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                      placeholder="Your name"
                    />
                  </div>

                  {/* Phone Field */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-900 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                      placeholder="Your phone number"
                    />
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-900 mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent resize-none"
                      placeholder="Tell us about your inquiry or appointment request"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 h-auto">
                    Send Message <Send className="ml-2 w-4 h-4" />
                  </Button>
                </form>
              )}
            </div>

            {/* Map and Hours */}
            <div className="space-y-8">
              {/* Map */}
              <div className="bg-white rounded-lg shadow-soft overflow-hidden h-96">
                <MapView
                  onMapReady={(map: google.maps.Map) => {
                    // Initialize map with clinic location
                    const clinicLocation = {
                      lat: 30.9010,
                      lng: 75.8573,
                    };
                    map.setCenter(clinicLocation);
                    map.setZoom(15);

                    // Add marker for clinic
                    new window.google.maps.Marker({
                      position: clinicLocation,
                      map: map,
                      title: 'Ease Your Pain Physiotherapy Clinic',
                    });
                  }}
                />
              </div>

              {/* Clinic Hours */}
              <div className="bg-white rounded-lg shadow-soft p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Clock className="w-6 h-6 text-blue-600" />
                  <h3 className="text-2xl font-bold text-gray-900">Clinic Hours</h3>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                    <span className="font-medium text-gray-900">Monday - Friday</span>
                    <span className="text-gray-600">8:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                    <span className="font-medium text-gray-900">Saturday</span>
                    <span className="text-gray-600">By Appointment</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-900">Sunday</span>
                    <span className="text-gray-600">Closed</span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-700">
                    <strong>Note:</strong> For emergency appointments outside regular hours, please call us at 79864-83633
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-20 md:py-32">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16">
            Frequently Asked Questions
          </h2>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: 'How do I book an appointment?',
                answer: 'You can book an appointment by calling us at 79864-83633 or 73072-99996, sending an email to ashmpreet.rattan@gmail.com, or filling out the contact form above.',
              },
              {
                question: 'What should I bring to my first appointment?',
                answer: 'Please bring any relevant medical reports, imaging results, and a list of current medications. Also bring a valid ID and insurance information if applicable.',
              },
              {
                question: 'How long is a typical therapy session?',
                answer: 'A typical physiotherapy session lasts 45-60 minutes, including assessment, treatment, and exercise guidance.',
              },
              {
                question: 'Do you accept insurance?',
                answer: 'We accept most major insurance plans. Please contact us to confirm your specific coverage.',
              },
              {
                question: 'How many sessions will I need?',
                answer: 'The number of sessions depends on your condition and recovery goals. After your initial assessment, we\'ll provide a personalized treatment plan with an estimated duration.',
              },
            ].map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 shadow-soft">
                <h3 className="text-lg font-bold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-20 md:py-32">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Schedule Your Appointment?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Contact us today and take the first step towards your recovery and wellness.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-6 text-lg h-auto font-semibold">
              Call Now: 79864-83633
            </Button>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-6 text-lg h-auto font-semibold">
              Email Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
