import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { GraduationCap, Mail, Lock, LogIn } from 'lucide-react';

export function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'student'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/student');
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-fixed"
      style={{
        backgroundImage: "url('/images/image.jpeg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Decorative blurred circles */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"></div>

      {/* Glass Login Card */}
      <div className="backdrop-blur-xl bg-white/30 border border-white/40 rounded-3xl p-8 w-full max-w-md relative z-10 shadow-2xl">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white shadow-lg">
            <GraduationCap size={32} />
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-white text-2xl font-bold mb-2">
            Student Project Management
          </h1>
          <p className="text-white/80">Login to continue</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-white mb-2">Email</label>
            <div className="relative">
              <Mail
                className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-200"
                size={20}
              />
              <input
                type="email"
                placeholder="your.email@university.edu"
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/70 border border-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-white mb-2">Password</label>
            <div className="relative">
              <Lock
                className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-200"
                size={20}
              />
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/70 border border-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
              />
            </div>
          </div>

          {/* Role Selection */}
          <div>
            <label className="block text-white mb-2">Login as</label>
            <select
              className="w-full px-4 py-3 rounded-xl bg-white/70 border border-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
              value={formData.role}
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value })
              }
            >
              <option value="student">Student</option>
              <option value="admin">Admin (Teacher)</option>
            </select>
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <a
              href="#"
              className="text-sm text-blue-200 hover:text-white transition-colors"
            >
              Forgot Password?
            </a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/40 transition-all flex items-center justify-center gap-2"
          >
            <LogIn size={20} />
            Login
          </button>
        </form>

        {/* Register Link */}
        <div className="mt-6 text-center">
          <p className="text-white/80">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="text-blue-300 font-medium hover:text-white transition-colors"
            >
              Register here
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}