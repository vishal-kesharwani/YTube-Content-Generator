import React from "react";
import { BsImageFill } from "react-icons/bs";
import { IoIosCreate } from "react-icons/io";
import { GoHomeFill } from "react-icons/go";
import { HiOutlineMenu } from "react-icons/hi";
import { useNavigate } from "react-router-dom";

/* Theme colors */
const COLORS = {
  primaryBg: "#FFFFFF",
  secondaryBg: "#F5F5F7",
  primaryAccent: "#1A237E",
  actionCyan: "#00BCD4",
  actionPurple: "#7C4DFF",
  text: "#424242",
};

interface HeaderButtonProps {
  icon: React.ReactNode;
  text: string;
  onClick: () => void;
  bgColor: string;
}

const HeaderButton: React.FC<HeaderButtonProps> = ({
  icon,
  text,
  onClick,
  bgColor,
}) => (
  <button
    onClick={onClick}
    style={{ backgroundColor: bgColor }}
    className="flex items-center gap-2 px-4 py-2 rounded-lg text-white font-semibold shadow-md hover:opacity-90 transition-all"
  >
    {icon}
    <span className="hidden sm:inline">{text}</span>
  </button>
);


const Header = () => {
  const navigate = useNavigate();

  return (
    <header
      className="sticky top-0 z-50 w-full border-b shadow-sm overflow-x-hidden"
      style={{
        backgroundColor: COLORS.primaryBg,
        borderColor: COLORS.secondaryBg,
      }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* LEFT SIDE */}
        <div className="flex items-center gap-4">
          {/* Profile */}
          <div
            className="h-10 w-10 overflow-hidden rounded-full border-2 cursor-pointer"
            style={{ borderColor: COLORS.actionCyan }}
          >
            <img
              src="https://via.placeholder.com/150/00BCD4/FFFFFF?text=P"
              alt="Profile"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Menu */}
          <button
            className="text-2xl transition-colors"
            style={{ color: COLORS.primaryAccent }}
          >
            <HiOutlineMenu />
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3">
          <HeaderButton
            icon={<BsImageFill className="text-xl" />}
            text="Thumbnail"
            bgColor={COLORS.actionCyan}
            onClick={() => console.log("Generate Thumbnail")}
          />

          <HeaderButton
            icon={<IoIosCreate className="text-xl" />}
            text="Script"
            bgColor={COLORS.actionPurple}
            onClick={() => navigate("/generate-script")}
          />

          <button
            onClick={() => navigate("/dashboard")}
            className="p-2 rounded-full shadow-md hover:opacity-90 transition"
            style={{
              backgroundColor: COLORS.primaryAccent,
              color: "#fff",
            }}
            aria-label="Home"
          >
            <GoHomeFill className="text-xl" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
