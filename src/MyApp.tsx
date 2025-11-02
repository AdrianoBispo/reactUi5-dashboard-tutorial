// React Router Imports
import { Route, Routes, Navigate, useNavigate } from "react-router-dom";

// Pages Imports
import { Home } from "./Home";
import { Detail } from "./Detail";

// UI5 Web Components React Imports
import { Avatar, ShellBar, ShellBarItem } from "@ui5/webcomponents-react";

// UI5 Icons Imports
import activateIcon from "@ui5/webcomponents-icons/dist/activate.js";

// Assets Imports
import reactLogo from "./assets/reactLogo.png";
import profilePictureExample from "./assets/profilePictureExample.png";

export function MyApp() {
  const navigate = useNavigate();
  const handleLogoClick = () => {
    navigate("./");
  };

  return (
    <div>
      <ShellBar
        logo={<img src={reactLogo} alt="Company Logo" />}
        profile={
          <Avatar>
            <img src={profilePictureExample} alt="User Avatar" />
          </Avatar>
        }
        primaryTitle="My App"
        onLogoClick={handleLogoClick}
      >
        <ShellBarItem icon={activateIcon} text="Activate" />
      </ShellBar>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/detail" element={<Detail />} />
        <Route path="*" element={<Navigate replace to="/home" />} />
      </Routes>
    </div>
  );
}
