"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  // ChevronLeft,
  // ChevronRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
// import MultiStepForm from "./MultiStepForm"
import MultiStepForm from "./HomeHero-MultiStepform";
import gsap from "gsap";

// Service slides data
const slides = [
  {
    id: 1,
    title: "WEB",
    highlight: "DEVELOPMENT",
    subtitle: "",
    description:
      "Partnering with us for end-to-end web development is easier. From concept to execution, we are aligned with your vision in building impactful applications that reach the right users to drive success.",
    features: [
      "Cross-Platform",
      "Scalable Solutions",
      "User-Centric Design",
      "Performance Optimized",
    ],
    image: "/images/home page/with_gradiant/app-dev.png",
    service: "App Development Services",
  },
  {
    id: 2,
    title: "DIGITAL",
    highlight: "MARKETING",
    subtitle: "SERVICES",
    description:
      "Partnering with us for end-to-end digital marketing services is easier. From strategies to execution, we are aligned with your vision in building impactful campaigns that reach the right audience to drive success.",
    features: [
      "For Startups",
      "Booming companies",
      "Upliftment of business organizations",
      "Comparative growth",
    ],
    image: "/images/home page/with_gradiant/Digital-marketing.png",
    service: "Digital Marketing Services",
  },
  {
    id: 3,
    title: "UI/UX",
    highlight: "DESIGNING",
    subtitle: "SERVICES",
    description:
      "Partnering with us for comprehensive UI/UX design services is easier. From wireframes to execution, we are aligned with your vision in building impactful designs that reach the right users to drive engagement.",
    features: [
      "User Research",
      "Intuitive Interfaces",
      "Design Systems",
      "Accessibility Focus",
    ],
    image: "/images/home page/with_gradiant/UI-UX.png",
    service: "UI/UX Design Services",
  },
  {
    id: 4,
    title: "SEO",
    highlight: "SERVICES",
    subtitle: "",
    description:
      "Partnering with us for comprehensive SEO services is easier. From keyword research to execution, we are aligned with your vision in building impactful strategies that reach the right audience to drive organic growth.",
    features: [
      "Keyword Optimization",
      "Technical SEO",
      "Content Strategy",
      "Ranking Improvement",
    ],
    image: "/images/home page/with_gradiant/seo.png",
    service: "SEO Services",
  },
  {
    id: 5,
    title: "PERFORMANCE",
    highlight: "",
    subtitle: "MARKETING",
    description:
      "Partnering with us for data-driven performance marketing is easier. From campaign setup to execution, we are aligned with your vision in building impactful strategies that reach the right audience to drive measurable ROI.",
    features: [
      "ROI Focused",
      "Data-Driven Insights",
      "Conversion Optimization",
      "Campaign Management",
    ],
    image: "/images/home page/with_gradiant/performance-marketing.png",
    service: "Performance Marketing Services",
  },
];

export default function HomeHero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // GSAP refs for staggered animation
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const descRef = useRef(null);
  const featuresRef = useRef(null);
  const formRef = useRef(null);

  // GSAP animation on slide change (excluding form)
  useEffect(() => {
    const elements = [
      titleRef.current,
      subtitleRef.current,
      descRef.current,
      featuresRef.current,
    ];
    gsap.set(elements, { x: -80, opacity: 0 });
    gsap.to(elements, {
      x: 0,
      opacity: 1,
      duration: 0.6,
      stagger: 0.12,
      ease: "power3.out",
    });
    return () => {
      gsap.killTweensOf(elements);
    };
  }, [currentSlide]);

  // GSAP animation for form (only on mount)
  useEffect(() => {
    if (formRef.current) {
      gsap.set(formRef.current, { x: -80, opacity: 0 });
      gsap.to(formRef.current, {
        x: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
        delay: 0.5,
      });
    }
    // No cleanup needed for one-time animation
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  const current = slides[currentSlide];

  return (
    <section className="relative w-full min-h-[520px] sm:min-h-[600px] md:h-auto overflow-hidden px-2">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        {slides.map((slide, index) => (
          <Image
            key={slide.id}
            src={slide.image}
            alt={`${slide.title} ${slide.highlight}`}
            fill
            className={`object-cover transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
            priority={index === 0}
            sizes="100vw"
            style={{ objectPosition: "top center" }}
            quality={95}
          />
        ))}
      </div>

      {/* Content Container - Updated container classes */}
      <div className="relative z-20 max-w-[1344px] mx-auto h-full flex flex-col lg:flex-row items-start px-2 sm:px-4 md:px-6 lg:px-8 pb-2 sm:pb-4 lg:gap-8 -mt-1 sm:-mt-3">
        {/* Left Side: Content + Form - Updated width and padding */}
        <div className="w-full lg:w-[45%] flex flex-col gap-2 sm:gap-3">
          <div className="-mt-5">
            <h1
              ref={titleRef}
              className={`text-[28px] sm:text-[32px] md:text-[40px] font-extrabold leading-snug mt-8 sm:mt-10 md:mt-12 font-nunito h-auto flex flex-col justify-center ${
                current.id === 1 || current.id === 4
                  ? "pt-8 sm:pt-10 md:pt-14"
                  : ""
              }`}
            >
              <span className="block">
                <span className="text-[#006D9F]">{current.title}</span>
                <span className="text-black"> {current.highlight}</span>
              </span>
              {/* {current.subtitle && current.subtitle.trim() !== "" && ( */}
              <span className="block text-black" ref={subtitleRef}>
                {current.subtitle}
              </span>
            </h1>

            <p
              className="text-[14px] sm:text-[15px] md:text-[16px] text-[#000000] font-inter mb-3 sm:mb-4 md:mb-5 leading-relaxed max-w-full sm:max-w-[90%] font-medium"
              ref={descRef}
            >
              {current.description}
            </p>

            {/* Features with tick marks */}
            <div
              className="flex flex-col gap-1 sm:gap-2 mb-3 sm:mb-5"
              ref={featuresRef}
            >
              <div className="flex gap-3 sm:gap-6">
                {current.features.slice(0, 2).map((feature, index) => (
                  <div key={index} className="flex items-center gap-1">
                    <img
                      src="/images/about/check.png"
                      alt="tick mark"
                      className="w-4 h-4 flex-shrink-0"
                    />
                    <span className="text-[13px] sm:text-[14px] text-[#000000] font-inter font-semibod font-medium">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex gap-3 sm:gap-6">
                {current.features.slice(2, 4).map((feature, index) => (
                  <div key={index + 2} className="flex items-center gap-1">
                    <img
                      src="/images/about/check.png"
                      alt="tick mark"
                      className="w-4 h-4 flex-shrink-0"
                    />
                    <span className="text-[13px] sm:text-[14px] text-[#000000] font-inter font-semibod font-medium">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Form Container */}
            <div
              className="border border-[#006D9F] rounded-xl p-2 sm:p-3 flex flex-col gap-1 sm:gap-2 mt-1 mb-6 sm:mb-10 w-full min-h-[80px] sm:min-h-[100px]"
              ref={formRef}
            >
              <MultiStepForm />
            </div>
          </div>

          {/* Bottom Navigation */}
          <div className="flex justify-between items-center mt-8 sm:mt-10 md:mt-14">
            <span className="cursor-pointer hover:underline text-base text-[#006D9F] font-inter flex items-center gap-1">
              View service <ArrowUpRight className="w-6 h-6" />
            </span>
            <div className="flex items-center gap-2 font-aldrich">
              <button
                onClick={prevSlide}
                className="p-1 hover:bg-blue-100 rounded transition-colors"
              >
                <ArrowLeft className="w-4 h-4 text-[#A7BDCB]" />
              </button>
              <span className="text-[20px] sm:text-[22px] md:text-[24px] text-[#006D9F] font-aldrich uppercase font-normal leading-[120%]">
                {String(currentSlide + 1).padStart(2, "0")}
              </span>
              <span className="w-[22px] sm:w-[26px] h-[24px] sm:h-[29px] text-[14px] sm:text-[16px] text-[#A7BDCB] font-aldrich">
                /{String(slides.length).padStart(2, "0")}
              </span>
              <button
                onClick={nextSlide}
                className="p-1 hover:bg-blue-100 rounded transition-colors"
              >
                <ArrowRight className="w-6 h-6 text-[#006D9F]" />
              </button>
            </div>
          </div>

          {/* Slide Indicators */}
          {/* <div className="flex gap-1.5 mt-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  index === currentSlide ? "bg-[#006D9F]" : "bg-gray-300"
                }`}
              />
            ))}
          </div> */}
        </div>

        {/* Right Side: Reserved space */}
        <div className="hidden lg:block w-[55%] h-full"></div>
      </div>
    </section>
  );
}
