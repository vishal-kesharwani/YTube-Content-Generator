import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    const finishLogin = async () => {
      const res = await fetch("/api/auth/refresh", {
        method: "POST",
        credentials: "include",
      });

      if (!res.ok) return navigate("/signin");

      const data = await res.json();
      localStorage.setItem("token", data.accessToken);

      navigate("/onboarding");
    };

    finishLogin();
  }, [navigate]);

  return <p>Signing you in...</p>;
}
