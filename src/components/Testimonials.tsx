import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      quote: 'This app changed how we discover campus events — so easy and reliable!',
      name: 'Asha R.',
      role: 'Student - Computer Science',
    },
    {
      quote: 'Organizing events is a breeze now. Analytics helped us improve turnout.',
      name: 'Ravi K.',
      role: 'Club Coordinator',
    },
    {
      quote: 'Clean UI and timely reminders — highly recommend to every student.',
      name: 'Lina P.',
      role: 'Student Ambassador',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted by Students & Organizers</h2>
        <p className="text-gray-600 mb-10 max-w-2xl mx-auto">Real feedback from the campus community.</p>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="p-6 bg-white rounded-2xl shadow-md text-left">
              <div className="flex items-center mb-4">
                <Star className="w-5 h-5 text-yellow-400 mr-2" />
                <Star className="w-5 h-5 text-yellow-400 mr-2" />
                <Star className="w-5 h-5 text-yellow-400 mr-2" />
                <Star className="w-5 h-5 text-yellow-400 mr-2" />
                <Star className="w-5 h-5 text-yellow-400" />
              </div>
              <p className="text-gray-800 mb-4">"{t.quote}"</p>
              <div className="text-sm text-gray-600">{t.name} • {t.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
