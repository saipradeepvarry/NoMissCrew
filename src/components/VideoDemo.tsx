import { Play } from 'lucide-react';
import FlowSVG from './FlowSVG';

export default function VideoDemo() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            See It In Action
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Watch how our platform works and how it can transform your event experience
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-3xl shadow-2xl overflow-hidden aspect-video group cursor-pointer">
            <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                <Play className="w-12 h-12 text-blue-600 ml-1" />
              </div>
            </div>

            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20 backdrop-blur-sm">
              <div className="h-full flex flex-col items-center justify-center p-8 text-white">
                <h3 className="text-3xl font-bold mb-4">Application Demo Video</h3>
                <p className="text-lg text-center max-w-2xl mb-8">
                  See how students discover events, register seamlessly, and receive timely notifications. Watch organizers manage events effortlessly through our intuitive platform.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    User Registration
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    Event Discovery
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    Notifications
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    Organizer Portal
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    Analytics &amp; Reports
                  </div>
                </div>

                <div className="mt-8">
                  <FlowSVG />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl text-center">
              <p className="text-3xl font-bold text-blue-600 mb-2">3:45</p>
              <p className="text-gray-700">Duration</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl text-center">
              <p className="text-3xl font-bold text-purple-600 mb-2">1080p</p>
              <p className="text-gray-700">HD Quality</p>
            </div>
            <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-6 rounded-xl text-center">
              <p className="text-3xl font-bold text-pink-600 mb-2">10+</p>
              <p className="text-gray-700">Features Covered</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
