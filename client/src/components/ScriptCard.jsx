export default function ScriptCard({ script }) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-5 hover:scale-105 transition-transform">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">
        {script.idea}
      </h2>
      <p className="text-sm text-gray-500 mb-2">
        Type: {script.type} | Tone: {script.tone} | Duration: {script.duration}s
      </p>
      <p className="text-gray-700 line-clamp-4">{script.output}</p>
    </div>
  );
}
