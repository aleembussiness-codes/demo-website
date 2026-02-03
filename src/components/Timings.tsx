import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';

export default function Timings() {
  const phoneNumber = '+92 300 1234567';
  const whatsappNumber = '+923001234567';
  const address = 'Plot 123, Street 45, DHA Phase 6, Karachi, Pakistan';

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Visit Us
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We're here to serve you at your convenience
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-2xl p-8 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Clinic Hours</h3>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-teal-200">
                <span className="text-gray-700 font-medium">Monday - Friday</span>
                <span className="text-teal-700 font-semibold">9:00 AM - 8:00 PM</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-teal-200">
                <span className="text-gray-700 font-medium">Saturday</span>
                <span className="text-teal-700 font-semibold">9:00 AM - 5:00 PM</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-gray-700 font-medium">Sunday</span>
                <span className="text-red-600 font-semibold">Closed</span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-white rounded-xl">
              <p className="text-sm text-gray-600 text-center">
                Walk-ins welcome. Appointments preferred for shorter wait times.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl p-8 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Contact Us</h3>
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Phone className="w-5 h-5 text-teal-600" />
                  <span className="text-sm font-semibold text-gray-700">Phone Number</span>
                </div>
                <a
                  href={`tel:${phoneNumber.replace(/\s/g, '')}`}
                  className="text-lg font-semibold text-teal-700 hover:text-teal-800 transition-colors"
                >
                  {phoneNumber}
                </a>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-2">
                  <MessageCircle className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-semibold text-gray-700">WhatsApp</span>
                </div>
                <a
                  href={`https://wa.me/${whatsappNumber.replace(/\+/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-semibold text-green-600 hover:text-green-700 transition-colors"
                >
                  {phoneNumber}
                </a>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-2">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-semibold text-gray-700">Address</span>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  {address}
                </p>
              </div>

              <a
                href={`https://wa.me/${whatsappNumber.replace(/\+/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full mt-6 px-6 py-3 bg-green-600 text-white rounded-xl text-center font-semibold hover:bg-green-700 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
