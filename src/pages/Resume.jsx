import React from "react";
import { ScrollBasedVelocity } from "../components/ui/scroll-based-velocity";
import { Download } from "lucide-react";
const Resume = () => {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-8 overflow-x-clip bg-black pt-12 pb-28 text-white sm:gap-10 sm:pb-32">
      <ScrollBasedVelocity
        text="DOWNLOAD RESUME"
        default_velocity={2}
        className="font-display text-center text-3xl font-bold leading-tight tracking-[-0.02em] text-white drop-shadow-sm sm:text-5xl md:text-7xl md:leading-[5rem]"
      />
      <div className="px-4 sm:px-6">
        <a
          href={`${import.meta.env.BASE_URL}RESUME.pdf`}
          download="Sajid-Resume.pdf"
          className="flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full bg-red-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-red-700 sm:px-7 sm:py-3.5 sm:text-base"
        >
          <Download size={18} />
          Download Resume
        </a>
      </div>
    </main>
  );
};

export default Resume;
