"use client";
import Image from "next/image";
import React from "react";

const teamContent = [
  {
    image: "/images/team/team1.png",
    description:
      "We are passionate about creativity, always exploring new ideas, embracing challenges, and turning trends into results.",
    size: "large",
  },
  {
    image: "/images/team/team2.png",
    description:
      "Our team thrives on innovation—testing, learning, and growing to bring the best solutions to life.",
    size: "small",
  },
  {
    image: "/images/team/team3.png",
    description:
      "We love what we do: experimenting, creating, and pushing boundaries to achieve meaningful results.",
    size: "large",
  },
];

function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState(false);
  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return isMobile;
}

export default function TeamSection() {
  const isMobile = useIsMobile();
  const [activeIndex, setActiveIndex] = React.useState(0);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = React.useState(false);

  // Auto-slide for mobile
  React.useEffect(() => {
    if (!isMobile || isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % teamContent.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isMobile, isPaused]);

  // Scroll to active card on mobile
  React.useEffect(() => {
    if (!isMobile || !scrollRef.current) return;
    const container = scrollRef.current;
    const child = container.children[activeIndex] as HTMLElement;
    if (child) {
      container.scrollTo({ left: child.offsetLeft, behavior: "smooth" });
    }
  }, [activeIndex, isMobile]);

  // Pause auto-slide on manual scroll
  React.useEffect(() => {
    if (!isMobile || !scrollRef.current) return;
    const container = scrollRef.current;
    const handleScroll = () => setIsPaused(true);
    container.addEventListener("touchstart", handleScroll);
    container.addEventListener("mousedown", handleScroll);
    return () => {
      container.removeEventListener("touchstart", handleScroll);
      container.removeEventListener("mousedown", handleScroll);
    };
  }, [isMobile]);

  return (
    <section className="pt-[60px] pb-[60px] md:pt-[100px] md:pb-[100px] bg-white font-inter px-2">
      <div className="max-w-[1344px] mx-auto px-2 md:px-4">
        {/* Header */}
        <div className="mb-8">
          <div
            className="inline-flex items-center px-1 py-0.5 
                text-[#006D9F]
                      font-nunito font-extrabold text-[16px] leading-[140%] 
                      tracking-normal uppercase w-auto md:w-[1344px] h-[22px]"
          >
            OUR TEAM
          </div>

          <h2 className="font-nunito font-extrabold text-[22px] sm:text-[27px] lg:text-[48px] leading-[140%] tracking-normal uppercase text-black w-auto md:w-[1344px] h-auto md:h-[67px] mb-6">
            LET'S GET <span className="text-[#006D9F]">ACQUAINTED</span>
          </h2>
        </div>

        {/* Grid */}
        <div
          className="flex flex-row gap-4 sm:gap-6 overflow-x-auto scrollbar-hide lg:grid lg:grid-cols-12 lg:gap-[48px] items-start h-full"
          ref={scrollRef}
          onTouchStart={() => setIsPaused(true)}
          onMouseDown={() => setIsPaused(true)}
        >
          {/* Left Large Image + Text */}
          <div className="min-w-[85vw] sm:min-w-[60vw] lg:min-w-0 lg:col-span-5 flex flex-col justify-between h-[max-content]">
            <div className="relative group">
              <div className="w-full max-w-[546px] h-[220px] sm:h-[300px] md:h-[364px] overflow-hidden rounded-[24px]">
                <Image
                  src={teamContent[0].image}
                  alt="Team working on creativity"
                  width={546}
                  height={364}
                  className="w-full h-full object-cover"
                  quality={95}
                  priority
                />
              </div>
              <p className="font-inter font-medium text-[14px] sm:text-[15px] md:text-[16px] leading-[140%] tracking-normal text-black mt-4 max-w-md">
                {teamContent[0].description}
              </p>
            </div>
          </div>
          {/* Center Larger & Elongated Image + Text */}
          <div className="min-w-[85vw] sm:min-w-[60vw] lg:min-w-0 lg:col-span-2 flex flex-col items-center text-center justify-between h-[320px] sm:h-[400px] md:h-[550px]">
            <p className="font-inter font-medium text-[14px] sm:text-[15px] md:text-[16px] leading-[140%] tracking-normal text-black mb-4 max-w-[450px]">
              {teamContent[1].description}
            </p>
            <div className="relative group w-full max-w-[832px] h-[220px] sm:h-[300px] md:h-[520px] overflow-hidden rounded-[24px]">
              <Image
                src={teamContent[1].image}
                alt="Team innovation"
                fill
                className="object-cover rounded-[24px]"
                quality={95}
                priority
              />
            </div>
          </div>

          {/* Right Large Image + Text */}
          <div className="min-w-[85vw] sm:min-w-[60vw] lg:min-w-0 lg:col-span-5 flex flex-col justify-between h-[max-content]">
            <div className="relative group">
              <div className="w-full max-w-[500px] h-[220px] sm:h-[300px] md:h-[400px] overflow-hidden rounded-[24px]">
                <Image
                  src={teamContent[2].image}
                  alt="Team collaboration"
                  width={500}
                  height={400}
                  className="w-full h-full object-cover rounded-[24px]"
                  quality={95}
                  priority
                />
              </div>
              <p className="font-inter font-medium text-[14px] sm:text-[15px] md:text-[16px] leading-[140%] tracking-normal text-black mt-4 max-w-md">
                {teamContent[2].description}
              </p>
            </div>
          </div>
        </div>
        {/* Progress Dots for mobile */}
        {isMobile && (
          <div className="flex justify-center mt-4 gap-2">
            {teamContent.map((_, idx) => (
              <button
                key={idx}
                className={`h-2 w-6 rounded-full transition-all duration-300 ${
                  activeIndex === idx ? "bg-[#006D9F]" : "bg-gray-300"
                }`}
                onClick={() => {
                  setActiveIndex(idx);
                  setIsPaused(true);
                }}
                aria-label={`Go to team member ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
