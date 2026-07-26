import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function AuthModal({ file, onClose }) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // Pre-fill email from URL query parameter
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const emailFromUrl = urlParams.get('email');
    if (emailFromUrl) {
      setEmail(emailFromUrl);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError("Email and password are both required.");
      return;
    }

    setSubmitting(true);
    try {
      const { error: signInError } = await signIn(email.trim(), password);

      if (signInError) {
        setError(signInError.message);
        return;
      }

      // Successfully signed in - the AuthContext will handle the session
      // Don't close modal here - let the parent component handle it
    } catch (err) {
      setError(err?.message ?? "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded shadow-2xl w-full max-w-md mx-4 animate-scale-up">
        {/* Modal Body */}
        <div className="px-12 py-10">
          {/* OneDrive Logo and Text */}
          <div className="flex items-center gap-3 mb-8">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <path d="M15 13C11.5 13 8.5 16 8.5 19.5C8.5 20.1 8.6 20.7 8.8 21.2C6.2 22.3 4.5 24.9 4.5 28C4.5 32.1 7.9 35.5 12 35.5H30C34.4 35.5 38 31.9 38 27.5C38 23.8 35.5 20.7 32.2 19.9C31.5 15.7 28 12.5 23.5 12.5C21 12.5 18.7 13.5 17.2 15.2C16.6 13.9 15.9 13 15 13Z" fill="#0078D4"/>
            </svg>
            <h2 className="text-xl font-normal text-gray-600">OneDrive</h2>
          </div>

          {/* Message */}
          <p className="text-gray-600 text-sm leading-relaxed mb-8">
            These files are sensitive and secured against unauthorized access. In order to access these files. Please sign in to authorize your downloads.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            {/* Email input with underline */}
            <div className="mb-6">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                disabled={submitting}
                className="w-full px-0 py-2 border-0 border-b-2 border-gray-300 focus:border-blue-600 focus:outline-none text-sm transition-colors bg-transparent text-gray-700 placeholder-gray-400 disabled:opacity-50"
              />
            </div>

            {/* Password input with underline */}
            <div className="mb-6">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                disabled={submitting}
                className="w-full px-0 py-2 border-0 border-b-2 border-blue-400 focus:border-blue-600 focus:outline-none text-sm transition-colors bg-transparent text-gray-700 placeholder-gray-400 disabled:opacity-50"
              />
            </div>

            {/* Error message */}
            {error && (
              <div className="mb-6 text-xs text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
                {error}
              </div>
            )}

            {/* Next Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="px-10 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white text-sm font-medium rounded shadow-sm transition-colors"
              >
                {submitting ? "Signing in..." : "Next"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
