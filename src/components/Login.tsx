import { useState } from 'react';
import { Mail, Lock, User, LogIn } from 'lucide-react';

export default function Login() {
  const [isSignup, setIsSignup] = useState(false);

  return (
    <section id="login" className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Join NoMissCrew
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Create an account or log in to start exploring events
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
            <div className="flex mb-8 bg-gray-100 rounded-full p-1">
              <button
                onClick={() => setIsSignup(false)}
                className={`flex-1 py-3 rounded-full font-semibold transition-all duration-300 ${
                  !isSignup
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setIsSignup(true)}
                className={`flex-1 py-3 rounded-full font-semibold transition-all duration-300 ${
                  isSignup
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Sign Up
              </button>
            </div>

            <form className="space-y-6">
              {isSignup && (
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                  />
                </div>
              )}

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>{isSignup ? 'Create Account' : 'Login'}</span>
                <LogIn className="w-5 h-5" />
              </button>
            </form>

            <p className="text-center text-sm text-gray-600 mt-6">
              Organizers can log in to post and manage events
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
