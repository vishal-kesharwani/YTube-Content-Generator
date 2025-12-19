import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-screen bg-gray-50">
      

      {/* Page Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-white rounded-xl shadow-sm p-8 text-gray-500">
          Dashboard content goes here
        </div>
      </div>
    </div>
  );
}
