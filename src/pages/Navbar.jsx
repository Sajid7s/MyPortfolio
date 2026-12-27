import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Home,
  User,
  Code2,
  Folder,
  FileText,
  Mail,
} from "lucide-react";

import { MagneticDock } from "../components/ui/magnetic-dock";

function getDockConfig() {
  if (typeof window === "undefined") {
    return {
      iconSize: 56,
      maxScale: 1.5,
      magneticDistance: 150,
      showLabels: true,
    };
  }

  const width = window.innerWidth;
  const isFinePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)",
  ).matches;

  if (width < 640) {
    return {
      iconSize: 44,
      maxScale: 1,
      magneticDistance: 0,
      showLabels: false,
    };
  }

  if (width < 1024) {
    return {
      iconSize: 48,
      maxScale: isFinePointer ? 1.25 : 1,
      magneticDistance: 120,
      showLabels: isFinePointer,
    };
  }

  return {
    iconSize: 56,
    maxScale: isFinePointer ? 1.5 : 1,
    magneticDistance: 150,
    showLabels: isFinePointer,
  };
}

function Navbar() {
  const navigate = useNavigate();
  const [dockConfig, setDockConfig] = useState(getDockConfig);

  useEffect(() => {
    const pointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    );
    const updateConfig = () => setDockConfig(getDockConfig());

    window.addEventListener("resize", updateConfig);
    pointerQuery.addEventListener("change", updateConfig);

    return () => {
      window.removeEventListener("resize", updateConfig);
      pointerQuery.removeEventListener("change", updateConfig);
    };
  }, []);

  const iconClassName =
    "h-[18px] w-[18px] sm:h-5 sm:w-5 lg:h-[22px] lg:w-[22px]";

  const items = [
    {
      id: "home",
      label: "Home",
      icon: <Home className={iconClassName} />,
      path: "/",
    },

    {
      id: "skills",
      label: "Skills",
      icon: <Code2 className={iconClassName} />,
      path: "/skills",
    },
    {
      id: "projects",
      label: "Projects",
      icon: <Folder className={iconClassName} />,
      path: "/projects",
    },
    {
      id: "resume",
      label: "Resume",
      icon: <FileText className={iconClassName} />,
      path: "/resume",
    },
    {
      id: "contact",
      label: "Contact",
      icon: <Mail className={iconClassName} />,
      path: "/contact",
    },
  ];

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-50 max-w-[calc(100vw-1rem)] -translate-x-1/2 sm:bottom-6"
    >
      <MagneticDock
        items={items}
        iconSize={dockConfig.iconSize}
        maxScale={dockConfig.maxScale}
        magneticDistance={dockConfig.magneticDistance}
        showLabels={dockConfig.showLabels}
        onItemClick={(item) => navigate(item.path)}
      />
    </nav>
  );
}

export default Navbar;