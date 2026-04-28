export default function Landing() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-teal-50">
      <h1 className="text-6xl font-bold text-teal-700">PrepIQ</h1>
      <p className="mt-2 text-gray-600">
        AI Multi-Agent Interview Preparation System
      </p>

      <div className="mt-6 flex gap-4">
        <a href="/login" className="bg-teal-600 text-white px-6 py-2 rounded">
          Login
        </a>
        <a href="/signup" className="border border-teal-600 px-6 py-2 rounded">
          Signup
        </a>
      </div>
    </div>
  );
}