import RegisterPageImage from "../assets/RegisterPageImageHD.png"
import GoogleButton from "react-google-button";

export default function Register() {
  const handleGoogleSignup = () => {
    window.location.href = "/api/auth/google";
  };

  return (
    <div className="h-screen w-screen bg-white flex gap-4 overflow-x-hidden overflow-y-scroll">
      <div
        className="w-3/5 bg-white bg-cover bg-center"
        style={{ backgroundImage: `url(${RegisterPageImage})` }}
      ></div>
      <div className="w-2/5 flex flex-col items-center justify-center">
        <h2 className="font-bold text-2xl mb-4">Sign Up to Continue</h2>
        <GoogleButton
          onClick={handleGoogleSignup}
        />
      </div>
    </div>
  );
}
