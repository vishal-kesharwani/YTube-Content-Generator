import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Onboarding() {
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔐 Protect route
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/signin");
    }
  }, [navigate]);

  const addTag = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();

      const value = input.trim().toLowerCase();
      if (!value) return;

      if (tags.includes(value)) {
        setInput("");
        return;
      }

      if (tags.length >= 5) {
        setError("You can add up to 5 tags only");
        return;
      }

      setTags([...tags, value]);
      setInput("");
      setError("");
    }
  };

  const removeTag = (tag) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const submitOnboarding = async () => {
    if (!tags.length) {
      setError("Please add at least one tag");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");

      const res = await fetch("/api/user/onboarding", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ tags }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data?.message || "Onboarding failed");
      }

      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-xl bg-white rounded-3xl p-8">
        <h1 className="text-3xl font-bold text-center mb-2">
          What type of content do you create?
        </h1>

        <p className="text-gray-600 text-center mb-6">
          Add topics that best describe your content
        </p>

        {/* Tag input */}
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={addTag}
          placeholder="e.g. fitness, tech, reels"
          className="w-full p-4 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600"
        />

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="flex items-center gap-2 bg-purple-600 text-white px-4 py-1 rounded-full text-sm font-semibold"
            >
              #{tag}
              <button
                onClick={() => removeTag(tag)}
                className="text-white hover:text-gray-200"
              >
                ✕
              </button>
            </span>
          ))}
        </div>

        {/* Error */}
        {error && (
          <p className="text-red-600 text-sm mt-4 text-center">{error}</p>
        )}

        {/* Submit */}
        <button
          onClick={submitOnboarding}
          disabled={loading}
          className="mt-8 w-full py-3 bg-purple-600 text-white rounded-xl font-bold text-lg hover:bg-purple-700 transition disabled:opacity-60"
        >
          {loading ? "Saving..." : "Continue"}
        </button>
      </div>
    </div>
  );
}
