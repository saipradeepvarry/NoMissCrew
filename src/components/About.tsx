import { AlertCircle, CheckCircle, Target } from 'lucide-react';

export default function About() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            About Our Project
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-red-50 to-red-100 p-8 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300">
            <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mb-6 mx-auto">
              <AlertCircle className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">The Problem</h3>
            <p className="text-gray-700 leading-relaxed">
              Students frequently miss important college events like workshops, fests, seminars, and competitions due to
              poor communication channels, scattered announcements, and lack of centralized information. This leads to
              decreased participation and missed opportunities for growth.
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mb-6 mx-auto">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Our Solution</h3>
            <p className="text-gray-700 leading-relaxed">
              A centralized event awareness platform that brings all college events to one place. Students can view,
              register, and receive timely notifications about events they're interested in. Organizers can easily
              manage and promote events to reach the right audience.
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-6 mx-auto">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">The Impact</h3>
            <p className="text-gray-700 leading-relaxed">
              By streamlining event communication, we enhance student engagement, improve participation rates, and
              create a more connected campus community. No more missed opportunities—every student stays informed
              and engaged with campus life.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
