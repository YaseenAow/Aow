"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useMobile } from "../contexts/use-mobile";

// Define the interface for a portfolio item
interface PortfolioItem {
  title: string;
  category: string;
  imageSrc: string;
  tagline: string;
  subtitle: string;
  description: string;
}

const Portfolio = () => {
  // Define the three portfolio items with different images
  const portfolioItems: PortfolioItem[] = [
    {
      title: "AUTOSQUARE",
      category: "AUTO PARTS EXPERT",
      imageSrc: "/images/portfolio/auto-square.png",
      tagline: "WEB DEVELOPMENT",
      subtitle: "ECOMMERCE WEBSITE",
      description: "Used Auto Parts Store",
    },
    {
      title: "SKILL KWIZ",
      category: "Sports Organization",
      imageSrc: "/images/portfolio/portfolio.png",
      tagline: "WEB DEVELOPMENT",
      subtitle: "QUIZ PLATFORM",
      description: "Sports Organization Portal",
    },
    {
      title: "BHARAT SPORTS FOUNDATION",
      category: "Educational Platform",
      imageSrc: "/images/portfolio/bharat-sport.png",
      tagline: "WEB DEVELOPMENT",
      subtitle: "EDUCATIONAL WEBSITE",
      description: "Foundation Learning Portal",
    },
  ];

  const [activeIndex, setActiveIndex] = React.useState(0);
  const isMobile = useMobile();
  const [showOverlay, setShowOverlay] = React.useState(false);
  const [isPaused, setIsPaused] = React.useState(false);

  // Auto-slide for mobile view
  React.useEffect(() => {
    if (!isMobile || isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % portfolioItems.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isMobile, isPaused, portfolioItems.length]);

  return (
    <section
      id="portfolio"
      className="pt-[60px] pb-[60px] md:pt-[100px] md:pb-[120px] bg-gray-50 bg-[url('/images/portfolio/bg-101.png')] bg-cover bg-center bg-no-repeat"
    >
      <div className="max-w-[1344px] mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <div className="inline-flex items-center  px-2 py-0.5 mb-1  text-[#084C6B] uppercase font-nunito font-extrabold text-[16px] leading-[140%]">
              PORTFOLIO
            </div>

            <h2 className="font-nunito font-extrabold text-[32px] md:text-[48px] leading-[140%] uppercase text-black">
              SHOWCASING <span className="text-[#084C6B]">EXCELLENCE</span>
            </h2>
          </div>
          {!isMobile && (
            <Link
              href="/portfolio"
              className="text-[#084C6B] text-sm font-medium transition-colors flex items-center mt-12 hover:underline"
            >
              More projects <ArrowUpRight className="ml-1 w-5 h-5" />
            </Link>
          )}
        </div>

        {/* Portfolio Grid */}
        <div className="mb-6">
          {isMobile ? (
            <div
              className="relative group overflow-hidden rounded-2xl shadow-lg"
              onTouchStart={() => {
                setShowOverlay(true);
                setIsPaused(true);
              }}
              onTouchEnd={() => {
                setShowOverlay(false);
                setIsPaused(false);
              }}
              onTouchCancel={() => {
                setShowOverlay(false);
                setIsPaused(false);
              }}
              onMouseEnter={() => {
                setShowOverlay(true);
                setIsPaused(true);
              }}
              onMouseLeave={() => {
                setShowOverlay(false);
                setIsPaused(false);
              }}
            >
              <Image
                src={portfolioItems[activeIndex].imageSrc || "/placeholder.svg"}
                alt={portfolioItems[activeIndex].title}
                width={400}
                height={350}
                className="w-full h-full object-contain"
                quality={90}
              />
              {/* Overlay on touch/hold */}
              {showOverlay && (
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#084C6B]/90 to-transparent p-6 transition-transform duration-300 ease-in-out">
                  <div className="absolute top-2 right-2">
                    <div className="w-[30px] h-[30px] flex items-center justify-center">
                      <img
                        src="/images/arrow.svg"
                        alt="Arrow"
                        className="w-[32px] h-[32px] filter-[#006D9F]"
                      />
                    </div>
                  </div>
                  <div className="mb-2">
                    <span className="inline-block px-4 py-1 border border-white rounded-full text-white text-xs font-semibold mb-2">
                      {portfolioItems[activeIndex].tagline}
                    </span>
                  </div>
                  <h3 className="text-white text-2xl font-extrabold mb-1">
                    {portfolioItems[activeIndex].subtitle}
                  </h3>
                  <p className="text-white text-sm">
                    {portfolioItems[activeIndex].description}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-[40px]">
              {portfolioItems.map((item, index) => (
                <div
                  key={index}
                  className="relative group overflow-hidden rounded-2xl shadow-lg cursor-pointer"
                  onMouseEnter={() => setActiveIndex(index)}
                >
                  <Image
                    src={item.imageSrc || "/placeholder.svg"}
                    alt={item.title}
                    width={400}
                    height={350}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                    quality={90}
                  />
                  {/* Overlay */}
                  <div
                    className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#084C6B]/90 to-transparent p-6
                                  translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out"
                  >
                    {/* Arrow Icon */}
                    {/* <span className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ArrowUpRight className="w-7 h-7 text-white" />
                    </span> */}
                    {/* <img
                      src="/images/arrow (1).png"
                      alt="Arrow"
                      className="h-8 w-8 ml-1 absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    /> */}
                    <div className="absolute top-2 right-2 md:top-2 md:right-2">
                      <div className="w-[30px] h-[30px] md:w-[50px] md:h-[50px] flex items-center justify-center">
                        <img
                          src="/images/arrow.svg"
                          alt="Arrow"
                          className="w-[32px] h-[32px] md:w-[48px] md:h-[48px] filter-[#006D9F]"
                        />
                      </div>
                    </div>
                    <div className="mb-2">
                      <span className="inline-block px-4 py-1 border border-white rounded-full text-white text-xs font-semibold mb-2">
                        {item.tagline}
                      </span>
                    </div>
                    <h3 className="text-white text-2xl font-extrabold mb-1">
                      {item.subtitle}
                    </h3>
                    <p className="text-white text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center">
          <div className="flex gap-2">
            {portfolioItems.map((_, index) => (
              <div
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-[8px] rounded-full transition-all duration-300 cursor-pointer ${
                  index === activeIndex
                    ? "w-16 bg-[#084C6B]"
                    : "w-8 md:w-[350px] bg-gray-300"
                }`}
              ></div>
            ))}
          </div>
        </div>

        {isMobile && (
          <div className="flex justify-center mt-8">
            <Link
              href="/portfolio"
              className="text-[#084C6B] text-sm font-medium transition-colors flex items-center hover:underline"
            >
              More projects <ArrowUpRight className="ml-1 w-5 h-5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;
