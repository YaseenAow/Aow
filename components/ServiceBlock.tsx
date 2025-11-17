"use client"
import React from "react"
import Image from "next/image"
import Accordion, { AccordionItem } from "./Accordion"
import { useRouter } from "next/navigation"
import { useMobile } from "../contexts/use-mobile"

interface ServiceBlockProps {
  title: string
  description: string
  imageSrc: string
  accordionItems: AccordionItem[]
  reverse?: boolean
}

const ServiceBlock: React.FC<ServiceBlockProps> = ({
  title,
  description,
  imageSrc,
  accordionItems,
  reverse,
}) => {
  const router = useRouter()
  const isMobile = useMobile()

  const handleSeeMore = () => {
    if (title === "App Development") {
      router.push("/sub-services/service-v")
    }
  }

  return (
    <section
      className={`my-12 mx-3 flex flex-col md:flex-row ${
        reverse ? "md:flex-row-reverse" : ""
      } items-start gap-6`}
    >
      {/* Image */}
      <div className="w-full md:w-1/2 flex-shrink-0 flex items-start group">
        <Image
          src={imageSrc}
          alt={`${title} illustration`}
          width={400}
          height={400}
          className="w-full h-[320px] md:h-[400px] object-cover rounded-lg shadow-md aspect-square transition-transform duration-300 group-hover:scale-105"
          quality={90}
          priority
        />
      </div>

      {/* Text & Accordion */}
      <div className="w-full md:w-1/2 flex flex-col justify-start">
        <h2 className="text-2xl md:text-3xl font-bold font-nunito text-black mb-2 ml-3">{title}</h2>
        <p className="text-sm font-inter  text-[#000000] mb-4 ml-3 font-medium">{description}</p>
        <Accordion  items={accordionItems} />

        {/* See More Button (static for all, navigates only for App Development) */}
        <div
          className={`mt-2 flex ${
            isMobile ? "" : reverse ? "justify-start" : "justify-end"
          } `}
        >
          <button
            onClick={handleSeeMore}
            className={`bg-[#004e63] text-white rounded-full px-6 py-2 font-inter font-semibold text-base shadow hover:bg-[#003b4e] transition-all duration-300 flex items-center gap-2 group ${
              isMobile ? "w-full justify-between" : "ml-4"
            }`}
            type="button"
          >
            See more
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="16" 
              height="28" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="#FFFFFF" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
              className="ml-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            >
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

export default ServiceBlock
