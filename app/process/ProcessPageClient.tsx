"use client";

import Link from "next/link";
import { useMobile } from "../../contexts/use-mobile";

const processSteps = [
  {
    title: "INNOVATION & EXECUTION",
    description:
      "Our expertise professionals give life to creativity and technical brilliance in every project.",
  },
  {
    title: "CLIENT APPROACH",
    description:
      "We customize the requirements of a business organization and meet the client's needs.",
  },
  {
    title: "SUPPORT",
    description:
      "End-to-end support is provided from our end enabling round-the-clock availability of customer support over the phone or live chat.",
  },
  {
    title: "ORDER A CONSULTATION",
    description:
      "This is the first step where the client can schedule a consultation to discuss their needs.",
  },
  {
    title: "DISCUSS YOUR REQUIREMENTS",
    description:
      "In this stage, we will analyze your needs and customize a solution.",
  },
  {
    title: "RECEIVE A TAILORED PROPOSAL",
    description: "Based on your requirements, we provide a detailed proposal.",
  },
];

export default function ProcessPageClient() {
  const isMobile = useMobile();

  return (
    <section
      className={`bg-gradient-to-br from-blue-50 to-blue-100 bg-cover bg-center px-2 ${
        isMobile ? "py-16 px-2" : "pt-[120px] pb-[20px] pr-[75px] pl-[35px]"
      }`}
      style={{ backgroundImage: "url('/images/bg.png')" }}
    >
      <div className="container mx-auto max-w-[1344px] font-nunito px-2">
        <div className="mb-6 text-left px-2">
          <h2 className="font-extrabold text-[16px] leading-[140%] uppercase mb-2 text-[#006D9F] tracking-normal">
            NEXT PROCESS
          </h2>
          <h3
            className={`font-extrabold tracking-normal text-gray-900 uppercase ${
              isMobile
                ? "text-[25px] leading-[110%]"
                : "text-[48px] leading-[140%]"
            }`}
          >
            OUR STEP-BY-STEP <br className="md:hidden" />
            <span className="text-[#006D9F]">PROCESS</span>
          </h3>
        </div>

        <div
          className={`grid gap-[40px] w-full max-w-[1344px] font-inter pl-2 ${
            isMobile
              ? "grid-cols-1 h-auto"
              : "grid-cols-3 grid-rows-2 h-[457px]"
          }`}
        >
          {processSteps.map((step, index) => (
            <div className="flex items-start space-x-4" key={index}>
              <div
                className={` md:text-5xl font-bold text-[#084C6B] leading-none ${
                  isMobile ? "text-5xl" : "text-4xl"
                }`}
              >
                {index + 1}
              </div>
              <div className="flex-1 ">
                <h3
                  className={`font-inter font-bold leading-[120%] uppercase tracking-normal text-black mb-2 ${
                    isMobile
                      ? "w-full h-auto text-[18px] pt-1"
                      : "w-[386px] h-[29px] text-[22px] pt-2"
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`font-inter font-medium text-[16px] leading-[140%] tracking-normal text-black ${
                    isMobile ? "w-full h-auto" : "w-[386px] h-[44px]"
                  }`}
                >
                  {step.description}
                </p>

                {index === 0 && (
                  <div className="mt-4">
                    <Link
                      href="/submit-request"
                      className="inline-flex items-center justify-center bg-[#084C6B] font-medium 
                                w-[240px] h-[48px] px-[24px] py-[8px] rounded-[24px] gap-[8px] text-white"
                    >
                      Submit Request
                    </Link>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
