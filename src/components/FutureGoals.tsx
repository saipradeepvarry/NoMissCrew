import { Sparkles, Calendar as CalendarIcon, Star, BarChart3 } from 'lucide-react';

export default function FutureGoals() {
  const goals = [
    {
      icon: Sparkles,
      title: 'AI-Based Event Suggestions',
      description: 'Smart recommendations based on your interests, attendance history, and preferences.',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: CalendarIcon,
      title: 'Google Calendar Integration',
      description: 'Seamlessly sync events with your personal calendar for better time management.',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Star,
      title: 'Feedback & Rating System',
      description: 'Rate events and help organizers improve future experiences based on real feedback.',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: BarChart3,
      title: 'Admin Analytics Dashboard',
      description: 'Comprehensive insights on event performance, attendance trends, and student engagement.',
      gradient: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Future Goals
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Exciting features coming soon to enhance your experience
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {goals.map((goal, index) => {
            const Icon = goal.icon;
            return (
              <div
                key={index}
                className="relative bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-gray-100 overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-bl-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>

                <div className="relative z-10">
                  <div className={`w-16 h-16 bg-gradient-to-r ${goal.gradient} rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">{goal.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{goal.description}</p>
                </div>

                <div className="absolute bottom-4 right-4 text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                  Coming Soon
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
