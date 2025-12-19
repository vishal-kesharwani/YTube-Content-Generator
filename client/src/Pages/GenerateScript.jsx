import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Listbox } from "@headlessui/react";

const TYPES = ["Short", "Long"];

export default function GenerateScript() {
  const [idea, setIdea] = useState("");
  const [output, setOutput] = useState("");
  const [type, setType] = useState("Short");
  const [duration, setDuration] = useState("");
  const [tone, setTone] = useState("");
  const [recentScripts, setRecentScripts] = useState([]);
  const [loadingScripts, setLoadingScripts] = useState(true);

  const navigate = useNavigate();

  /* ---------------- RECENT SCRIPTS ---------------- */
  useEffect(() => {
    const fetchRecentScripts = async () => {
      const token = localStorage.getItem("token");

      const res = await fetch("/api/scripts", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setRecentScripts(data.slice(0, 5));
      setLoadingScripts(false);
    };

    fetchRecentScripts();
  }, []);

  /* ---------------- GENERATE ---------------- */
  const generate = async () => {
    if (!idea.trim()) return;

    const token = localStorage.getItem("token");

    const res = await fetch("/api/scripts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        idea,
        type,
        duration: duration ? Number(duration) : undefined,
      }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error("API ERROR:", errorText);
      alert("Script generation failed");
      return;
    }

    const data = await res.json();
    setOutput(data.output);
  };

  return (
    <div className="w-screen h-screen px-1.5 py-8">
      {/* INPUT + OUTPUT SECTION */}
      <div
        className="border border-gray-300 rounded-xl p-6 mb-8 shadow-sm w-2/3 mx-auto"
        style={{ background: "#F5F5F7" }}
      >
        {/* IDEA INPUT */}
        <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Describe your video idea..."
          className="w-full min-h-[120px] resize-none outline-none text-lg mb-4"
        />

        {/* OPTIONS ROW */}
        <div className="flex gap-4 mb-4">
          {/* TYPE DROPDOWN */}
          <div className="w-40">
            <Listbox value={type} onChange={setType}>
              <Listbox.Button className="w-full bg-white border rounded-md px-3 py-2 text-left">
                {type}
              </Listbox.Button>
              <Listbox.Options className="mt-1 bg-white border rounded-md shadow-md">
                {TYPES.map((t) => (
                  <Listbox.Option
                    key={t}
                    value={t}
                    className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                  >
                    {t}
                  </Listbox.Option>
                ))}
              </Listbox.Options>
            </Listbox>
          </div>

          {/* DURATION INPUT */}
          <input
            type="number"
            placeholder="Duration (sec)"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="w-40 border rounded-md px-3 py-2 outline-none"
          />

          <input
            type="string"
            placeholder="Tone"
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="w-40 border rounded-md px-3 py-2 outline-none"
          />
        </div>

        {/* OUTPUT */}
        {output && (
          <div className="border-t pt-4 text-gray-800 whitespace-pre-wrap">
            {output}
          </div>
        )}

        {/* ACTION BUTTONS */}
        <div className="flex justify-end gap-3 pt-4">
          {!output ? (
            <button
              onClick={generate}
              className="text-white px-5 py-2 rounded-lg"
              style={{ background: "#7C4DFF" }}
            >
              Generate
            </button>
          ) : (
            <>
              <button
                disabled
                className="border px-4 py-2 rounded-lg opacity-50"
              >
                Generate Thumbnail
              </button>

              <button
                onClick={generate}
                className="bg-black text-white px-5 py-2 rounded-lg"
              >
                Regenerate
              </button>
            </>
          )}
        </div>
      </div>

      {/* RECENT SCRIPTS */}
      <div className="space-y-4 mx-auto w-11/12 flex flex-col">
        <div className="relative">
          <h2 className="text-xl font-semibold text-center my-6">
            Recent Scripts
          </h2>
          <button
            className="text-sm underline absolute right-2 top-1"
            style={{ color: "blue" }}
            onClick={() => navigate("/scripts")}
          >
            View all
          </button>
        </div>

        <div className="min-h-[200px] flex items-center justify-center">
          {loadingScripts ? (
            <p className="text-gray-500">Loading...</p>
          ) : recentScripts.length === 0 ? (
            <p className="text-gray-500">No scripts yet</p>
          ) : (
            <div className="grid gap-3 w-full">
              {recentScripts.map((script) => (
                <div
                  key={script.id}
                  className="bg-white border rounded-xl p-6 shadow-sm"
                >
                  <p className="font-medium">{script.idea}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(script.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
