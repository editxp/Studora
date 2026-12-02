import { app } from "./firebase";

export default function App() {
  return (
    <div className="min-h-screen bg-navy-900 text-white flex flex-col items-center justify-center p-6 text-center">
      <div className="w-20 h-20 rounded-full bg-brand flex items-center justify-center text-3xl font-bold mb-6">
        S
      </div>
      <h1 className="text-3xl font-bold">STUDORA</h1>
      <p className="text-indigo-200 mt-2">Study Together. Grow Together.</p>
      <p className="mt-8 text-sm text-green-300">
        Firebase সংযুক্ত: {app.options.projectId}
      </p>
    </div>
  );
}
