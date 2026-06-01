// 🏠 Home Page

import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl p-8 md:p-12">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            🚀 Welcome to User Management
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            A MERN Stack Learning Project
          </p>
          
          <div className="space-y-4 mb-8">
            <p className="text-gray-700">
              This is a complete user management system built with:
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-lg">
              <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full">MongoDB</span>
              <span className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full">Express</span>
              <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full">React</span>
              <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full">Node.js</span>
            </div>
          </div>

          <div className="space-y-4">
            {isAuthenticated ? (
              <Link
                to="/profile"
                className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
              >
                Go to Profile
              </Link>
            ) : (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/login"
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-purple-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-purple-700 transition"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          <div className="mt-12 text-left bg-gray-50 p-6 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">✨ Features</h2>
            <ul className="space-y-2 text-gray-700">
              <li>✅ User Registration & Login</li>
              <li>✅ JWT Authentication</li>
              <li>✅ Profile Management</li>
              <li>✅ Avatar Upload</li>
              <li>✅ Protected Routes</li>
              <li>✅ Responsive Design</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
