import { MapPin, Navigation } from 'lucide-react';

export default function GoogleMaps() {
  const googleMapsEmbedUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.5661804347973!2d67.06073931500243!3d24.8607343842573!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e06651d4bbf%3A0x9cf92f44555a0c23!2sDHA%20Phase%206%2C%20Karachi!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s';
  const googleMapsDirectionsUrl = 'https://www.google.com/maps/place/DHA+Phase+6,+Karachi';

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Find Us on Map
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Conveniently located in the heart of DHA Phase 6
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="relative w-full h-96 md:h-[500px]">
            <iframe
              src={googleMapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sehat Medical Clinic Location"
              className="w-full h-full"
            ></iframe>
          </div>

          <div className="p-6 md:p-8 bg-gradient-to-r from-teal-50 to-blue-50">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    Sehat Medical Clinic
                  </h3>
                  <p className="text-gray-600">
                    Plot 123, Street 45, DHA Phase 6, Karachi, Pakistan
                  </p>
                </div>
              </div>

              <a
                href={googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto px-6 py-3 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                <Navigation className="w-5 h-5" />
                Get Directions
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 grid sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-6 shadow-md text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <MapPin className="w-6 h-6 text-blue-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Easy to Find</h4>
            <p className="text-sm text-gray-600">Main DHA Phase 6 location</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Navigation className="w-6 h-6 text-green-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Accessible</h4>
            <p className="text-sm text-gray-600">Ample parking available</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md text-center">
            <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <MapPin className="w-6 h-6 text-teal-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Premium Location</h4>
            <p className="text-sm text-gray-600">Safe & secure DHA area</p>
          </div>
        </div>
      </div>
    </section>
  );
}
