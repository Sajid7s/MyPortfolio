import React from "react";
import { KineticTextReveal } from "../components/ui/kinetic-text-reveal";
const Hero = () => {
  return (
    <main className="flex min-h-dvh w-full items-center justify-center overflow-x-clip px-5 pt-12 pb-28 text-center sm:px-8 sm:pb-32">
      <KineticTextReveal
        text={"Hi, I'm Sajid Shaik\nFull Stack Developer\nI build modern web applications."}
        splitBy="lines"
        direction="right"
        stagger={0.14}
        distance={22}
        className="max-w-4xl items-center text-center text-[clamp(1.5rem,5.2vw,3rem)] font-semibold leading-tight tracking-tight"
      />
    </main>
  );
};

export default Hero;
