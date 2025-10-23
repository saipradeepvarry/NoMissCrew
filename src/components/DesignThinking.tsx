import { Heart, Target, Lightbulb, Wrench, CheckSquare } from 'lucide-react';

export default function DesignThinking() {
  const phases = [
    {
      icon: Heart,
      title: 'Empathize',
      description: 'Understanding student struggles with missing events and organizer challenges.',
      color: 'from-red-500 to-pink-500',
    },
    {
      icon: Target,
      title: 'Define',
      description: 'Identifying the core problem: lack of centralized event communication.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Lightbulb,
      title: 'Ideate',
      description: 'Brainstorming solutions: notifications, calendars, and personalized feeds.',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Wrench,
      title: 'Prototype',
      description: 'Building the platform with key features and testing user interactions.',
      color: 'from-purple-500 to-indigo-500',
    },
    {
      icon: CheckSquare,
      title: 'Test',
      description: 'Gathering feedback and refining the system based on real user experiences.',
      color: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Our Design Thinking Process
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A user-centered approach to solving real campus problems
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid md:grid-cols-5 gap-6">
          {phases.map((phase, index) => {
            const Icon = phase.icon;
            return (
              <div key={index} className="relative">
                <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center h-full flex flex-col items-center">
                  <div className={`w-16 h-16 bg-gradient-to-r ${phase.color} rounded-full flex items-center justify-center mb-4 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{phase.title}</h3>
                  <p className="text-sm text-gray-600">{phase.description}</p>
                </div>

                {index < phases.length - 1 && (
                  <div className="hidden md:block absolute top-8 -right-3 w-6 h-6">
                    <div className="w-full h-0.5 bg-gradient-to-r from-blue-300 to-purple-300"></div>
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-0 h-0 border-l-8 border-l-purple-300 border-y-4 border-y-transparent"></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
