"use client";

import Link from "next/link";
import { useMobile } from "@/contexts/use-mobile";
import React, { useRef, useEffect } from "react";
import gsap from "gsap";

interface Service {
  title: string;
  items: string[];
  image: string;
}

const services: Service[] = [
  {
    title: "WEB DEVELOPMENT SERVICES",
    items: [
      "Custom Website Development",
      "E-commerce Development",
      "Web Application Development",
      "CMS Development",
      "Third-party Integrations",
      "Website Maintenance",
    ],
    image: "/images/ser/web.png",
  },
  {
    title: "DIGITAL MARKETING SERVICES",
    items: [
      "Pay-Per-Click (PPC) Advertising",
      "Email Marketing",
      "Content Marketing",
      "Conversion Rate Optimization (CRO)",
      "Affiliate Marketing",
      "Marketing Automation",
    ],
    image: "/images/ser/digital.png",
  },
  {
    title: "SOCIAL MEDIA MARKETING",
    items: [
      "Social Media Strategy",
      "Content Creation",
      "Social Media Advertising",
      "Community Management",
      "Social Media Analytics",
      "Influencer Marketing",
      "Reputation Management",
    ],
    image: "/images/ser/social media.png",
  },
  {
    title: "APP DEVELOPMENT",
    items: [
      "Custom App Development",
      "E-commerce Apps",
      "UI/UX Design",
      "Maintenance & Updates",
      "Progressive Web Apps (PWAs)",
      "API Integration",
    ],
    image: "/images/ser/app.png",
  },
  {
    title: "WEB DESIGNING SERVICES",
    items: [
      "UI/UX Design",
      "Responsive Design",
      "Prototyping and Wireframing",
      "Branding",
      "Landing Page Design",
      "Interactive Web Design",
    ],
    image: "/images/ser/design.png",
  },
  {
    title: "SEO SERVICES",
    items: [
      "On-Page SEO",
      "Off-Page SEO",
      "Technical SEO",
      "Local SEO",
      "E-commerce SEO",
      "SEO Audits",
    ],
    image: "/images/ser/seo.png",
  },
  {
    title: "CUSTOMER SUPPORT SERVICES",
    items: [
      "Live Chat Support",
      "Email Support",
      "Call Center Services",
      "Technical Support",
      "24/7 Customer Service",
      "Multilingual Support",
    ],
    image: "/images/ser/customer.png",
  },
  {
    title: "SOCIAL MEDIA POSTER DESIGN",
    items: [
      "Custom Templates",
      "Event Posters",
      "Holiday Campaigns",
      "Infographics",
      "Video Posts",
      "Rebranding Assets",
    ],
    image: "/images/ser/media.png",
  },
  {
    title: "LOGO DESIGNING SERVICES",
    items: ["Logo Designing", "Stationery Designing"],
    image: "/images/ser/logo design.png",
  },
];

export default function Services(): JSX.Element {
  const isMobile = useMobile();
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let hasAnimated = false;
    const grid = gridRef.current;
    if (!grid) return;

    // Determine columns based on screen size
    const cols = isMobile ? 1 : 2;
    const total = cardRefs.current.length;
    const rows = Math.ceil(total / cols);

    const observer = new window.IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          hasAnimated = true;
          cardRefs.current.forEach((el, i) => {
            if (!el) return;
            gsap.set(el, {
              x: cols === 1 ? 0 : i % 2 === 0 ? -80 : 80,
              y: cols === 1 ? 40 : 0,
              opacity: 0,
            });
          });
          gsap.to(cardRefs.current, {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 1.1,
            delay: 0.3,
            stagger: {
              each: 0.18,
              grid: [rows, cols],
              from: "start",
            },
            ease: "expo.out",
          });
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(grid);

    return () => observer.disconnect();
  }, [isMobile]);

  return (
    <section className="py-8 md:py-12 lg:py-16 xl:py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-[1344px]">
        <div className="mb-6 md:mb-8 lg:mb-10 font-nunito text-left">
          <p className="font-nunito font-extrabold text-[14px] md:text-[16px] leading-[140%] text-[#084C6B] uppercase">
            Our Services
          </p>

          <h2 className="font-nunito font-extrabold text-[28px] sm:text-[36px] md:text-[42px] lg:text-[48px] leading-[120%] md:leading-[140%] uppercase text-black mt-1">
            Empowering Your <span className="text-[#006D9F]">Digital</span>{" "}
            World
          </h2>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 justify-center"
        >
          {services.map((service: Service, index: number) => (
            <div
              key={index}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="relative bg-white  border border-[#084C6B] rounded-[16px] hover:bg-slate-400/50 transition-all md:rounded-[24px] p-4 md:p-6 shadow-sm w-full font-inter"
            >
              {isMobile ? (
                // Mobile layout: Title at top with arrow, then items and image below
                <div className="flex flex-col gap-4">
                  {/* Title section with arrow */}
                  <div className="flex justify-between items-start">
                    <h3 className="font-inter font-bold text-[18px] leading-[120%] uppercase text-black flex-1 pr-4">
                      {service.title}
                    </h3>
                    <div className="w-[40px] h-[40px] flex items-center justify-center flex-shrink-0">
                      <img
                        src="/images/arrow.svg"
                        alt="Arrow"
                        className="w-[32px] h-[32px] filter-[#006D9F]"
                      />
                    </div>
                  </div>

                  {/* Items list */}
                  <div className="w-full">
                    <ul className="flex flex-col gap-[3px]">
                      {service.items.map((item: string, idx: number) => (
                        <li
                          key={idx}
                          className="font-inter font-medium text-[14px] leading-[140%] text-[#000000] min-h-[18px]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Image at bottom */}
                  <div className="w-full">
                    <img
                      src={service.image || "/placeholder.svg"}
                      alt={`${service.title} icon`}
                      className="w-full h-[80px] rounded-[12px] object-cover"
                    />
                  </div>
                </div>
              ) : (
                // Desktop layout: Original side-by-side design
                <div className="flex flex-col lg:flex-row gap-4 md:gap-6 h-[210px]">
                  {/* Top-right icon */}
                  <div className="absolute top-2 right-2 md:top-2 md:right-2">
                    <div className="w-[40px] h-[40px] md:w-[60px] md:h-[60px] flex items-center justify-center">
                      <img
                        src="/images/arrow.svg"
                        alt="Arrow"
                        className="w-[32px] h-[32px] md:w-[48px] md:h-[48px] filter-[#006D9F]"
                      />
                    </div>
                  </div>

                  {/* Left side: Title and Image */}
                  <div className="flex flex-col justify-between w-full lg:w-[260px] h-auto lg:h-[208px]">
                    <h3 className="font-inter font-bold text-[18px] md:text-[20px] lg:text-[24px] leading-[120%] md:leading-[100%] uppercase text-black mb-3 md:mb-0">
                      {service.title}
                    </h3>

                    <img
                      src={service.image || "/placeholder.svg"}
                      alt={`${service.title} icon`}
                      className="w-full lg:w-[260px] h-[80px] md:h-[100px] rounded-[12px] md:rounded-[16px] object-cover"
                    />
                  </div>
                  {/* Right side: Items list */}
                  <div className="w-full lg:w-[264px] flex flex-col gap-[6px] md:gap-[8px]">
                    <ul className="flex flex-col gap-[3px] md:gap-[4px]">
                      {service.items.map((item: string, idx: number) => (
                        <li
                          key={idx}
                          className="font-inter font-medium  text-[16px] md:text-[14px] leading-[140%] text-[#000000] min-h-[18px] md:h-[22px]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 md:mt-2 text-center md:text-right">
          <Link
            href="/about-services"
            className="inline-flex items-center text-sm text-[#084C6B] font-medium hover:underline"
          >
            More about services
            <img
              src="/images/arrow (1).png"
              alt="Arrow"
              className="h-4 w-4 ml-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
