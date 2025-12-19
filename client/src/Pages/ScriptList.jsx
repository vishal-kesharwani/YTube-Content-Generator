import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ScriptCard from "../components/ScriptCard";

export default function ScriptList() {
  const [scripts, setScripts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchScripts = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/"); // redirect to SignIn
        return;
      }

      try {
        const res = await fetch("http://localhost:5000/api/scripts", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.status === 401 || res.status === 403) {
          // Token invalid or expired
          localStorage.removeItem("token");
          navigate("/");
          return;
        }

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch scripts");
        }

        setScripts(data.scripts || []);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchScripts();
  }, [navigate]);

  if (loading)
    return (
      <p className="text-center text-white mt-10">Loading your scripts...</p>
    );

  if (error)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white">
        <p className="text-lg font-semibold mb-4">{error}</p>
        <button
          onClick={() => navigate("/")}
          className="bg-white text-purple-600 px-6 py-2 rounded-lg font-semibold hover:bg-purple-100 transition"
        >
          Go to Login
        </button>
      </div>
    );

  return (
    <div className="p-6 bg-white min-h-screen w-screen">
      <h1 className="text-3xl font-bold text-black text-center mb-6">
        Your Scripts
      </h1>

      {scripts.length === 0 ? (
        <p className="text-center text-black text-lg mt-10">
          No scripts found. Try creating one!
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {scripts.map((s) => (
            <ScriptCard key={s.id} script={s} />
          ))}
        </div>
      )}
    </div>
  );
}
