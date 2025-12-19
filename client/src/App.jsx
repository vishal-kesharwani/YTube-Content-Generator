import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from "./Pages/Register";
import SignIn from "./Pages/SignIn";
import Onboarding from "./Pages/Onboarding";
import Dashboard from "./Pages/Dashboard";
import GenerateScript from "./Pages/GenerateScript";
import ScriptList from "./Pages/ScriptList";
import AuthSuccess from "./Pages/AuthSuccess";

import Layout from "./layouts/Layout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes (NO header) */}
        <Route path="/" element={<Register />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/auth/success" element={<AuthSuccess />} />

        {/* Routes WITH header */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/generate-script" element={<GenerateScript />} />
          <Route path="/scripts" element={<ScriptList />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
