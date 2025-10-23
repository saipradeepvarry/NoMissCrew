import { CheckCircle, Clock, MessageCircle, BarChart } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: CheckCircle,
      title: 'Improves Participation & Awareness',
      description: 'More students discover and attend events, creating a vibrant campus culture.',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: Clock,
      title: 'Saves Time & Reduces Confusion',
      description: 'No more searching through multiple channels—everything in one place.',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: MessageCircle,
      title: 'Builds Stronger Communication',
      description: 'Direct connection between organizers and participants fosters engagement.',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: BarChart,
      title: 'Helps Track Attendance',
      description: 'Organizers gain insights into event performance and student interests.',
      gradient: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Benefits & Impact
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transforming campus event management for everyone
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${benefit.gradient} rounded-xl flex items-center justify-center mb-6 shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
