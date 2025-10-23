import { useState } from 'react';
import Confetti from './Confetti';
import { Calendar, MapPin, Users, Clock, X } from 'lucide-react';

export default function EventShowcase() {
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null);

  const events = [
    {
      id: 1,
      title: 'Tech Workshop: AI & Machine Learning',
      date: 'March 25, 2025',
      time: '10:00 AM - 4:00 PM',
      location: 'Computer Lab, Block A',
      organizer: 'Tech Club',
      contact: 'techclub@college.edu',
      attendees: 120,
      category: 'Technical',
      description: 'Learn the fundamentals of AI and ML with hands-on projects. Industry experts will guide you through real-world applications.',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      id: 2,
      title: 'Annual Cultural Fest 2025',
      date: 'April 10-12, 2025',
      time: '9:00 AM - 8:00 PM',
      location: 'Main Auditorium',
      organizer: 'Cultural Committee',
      contact: 'cultural@college.edu',
      attendees: 500,
      category: 'Cultural',
      description: 'Three days of music, dance, drama, and art. Participate in competitions and witness spectacular performances.',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      id: 3,
      title: 'Hackathon 2025: Code for Change',
      date: 'March 30-31, 2025',
      time: '24 Hours',
      location: 'Innovation Center',
      organizer: 'Coding Club',
      contact: 'codingclub@college.edu',
      attendees: 200,
      category: 'Competition',
      description: '24-hour coding marathon to build solutions for real-world problems. Prizes worth $10,000 to be won!',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      id: 4,
      title: 'Sports Meet 2025',
      date: 'April 5-7, 2025',
      time: 'All Day',
      location: 'Sports Complex',
      organizer: 'Sports Committee',
      contact: 'sports@college.edu',
      attendees: 800,
      category: 'Sports',
      description: 'Inter-college sports championship featuring cricket, football, basketball, and athletics.',
      gradient: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Upcoming Events
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore and register for exciting events happening on campus
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 cursor-pointer transform hover:-translate-y-2"
              onClick={() => setSelectedEvent(event.id)}
            >
              <div className={`h-48 bg-gradient-to-r ${event.gradient} relative`}>
                <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                  <h3 className="text-2xl font-bold text-white text-center px-4">{event.title}</h3>
                </div>
                <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-semibold text-gray-700">
                  {event.category}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center space-x-2 text-gray-600">
                  <Calendar className="w-5 h-5" />
                  <span>{event.date}</span>
                </div>

                <div className="flex items-center space-x-2 text-gray-600">
                  <Clock className="w-5 h-5" />
                  <span>{event.time}</span>
                </div>

                <div className="flex items-center space-x-2 text-gray-600">
                  <MapPin className="w-5 h-5" />
                  <span>{event.location}</span>
                </div>

                <div className="flex items-center space-x-2 text-gray-600">
                  <Users className="w-5 h-5" />
                  <span>{event.attendees} registered</span>
                </div>

                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                  Register Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedEvent(null)}>
          <div className="bg-white rounded-3xl max-w-2xl w-full p-8 relative" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-4 right-4 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {events.filter(e => e.id === selectedEvent).map((event) => (
              <div key={event.id}>
                <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {event.title}
                </h3>

                <div className="space-y-4 mb-6">
                  <div className="flex items-start space-x-3">
                    <Calendar className="w-6 h-6 text-blue-600 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-800">Date</p>
                      <p className="text-gray-600">{event.date}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Clock className="w-6 h-6 text-purple-600 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-800">Time</p>
                      <p className="text-gray-600">{event.time}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <MapPin className="w-6 h-6 text-green-600 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-800">Location</p>
                      <p className="text-gray-600">{event.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Users className="w-6 h-6 text-orange-600 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-800">Organizer</p>
                      <p className="text-gray-600">{event.organizer} - {event.contact}</p>
                    </div>
                  </div>
                </div>

                <p className="text-gray-700 leading-relaxed mb-6">{event.description}</p>

                <RegisterButton eventId={selectedEvent} />
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Confetti will be triggered by the RegisterButton on success */}
    </section>
  );
}

function RegisterButton({ eventId }: { eventId: number | null }) {
  const [active, setActive] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleRegister = () => {
    // simulate registration
    setActive(true);
    setTimeout(() => {
      setSuccess(true);
      setActive(false);
    }, 800);
    // hide success after a short time
    setTimeout(() => setSuccess(false), 2400);
  };

  return (
    <div>
      <button onClick={handleRegister} className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300">
        Register for Event
      </button>
      {active && <div className="mt-4 text-center text-sm text-gray-600">Processing registration...</div>}
      {success && <div className="mt-4 text-center text-green-600 font-semibold">Registered successfully!</div>}
      <Confetti active={success} onComplete={() => { /* no-op */ }} />
    </div>
  );
}
