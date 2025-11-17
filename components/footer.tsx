"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SERVICES } from "./MainSection";
import ConfirmationModal from "./ui/ConfirmationModal";
import { Facebook, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  const [selectedService, setSelectedService] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    subservice: "",
  });

  const handleServiceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const index = SERVICES.findIndex((s) => s.value === e.target.value);
    setSelectedService(index >= 0 ? index : 0);
    setFormData((prev) => ({ ...prev, service: e.target.value }));
  };

  const handleSubServiceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, subservice: e.target.value }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you can add your form submission logic
    console.log("Form submitted:", formData);
    setShowModal(true);
    // Reset form
    setFormData({
      name: "",
      phone: "",
      email: "",
      service: "",
      subservice: "",
    });
  };

  return (
    <footer className="bg-[#0A2328] text-white py-9 px-4 md:px-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-sm">
        {/* Logo + Description */}
        <div>
          <Image
            src="/images/footer/footer logo.png"
            alt="Logo"
            width={160}
            height={50}
            className="mb-4"
          />
          <p className="text-[16px] text-[#FFFFFF] mb-3 leading-relaxed">
            Our social media marketing team crafts custom campaigns aligned with
            your business objectives.
          </p>
          <div className="flex space-x-2 mt-2">
            {[
              // { src: "/images/Vector (9).png", alt: "Twitter" },
              {
                src: "https://www.facebook.com/profile.php?id=61570068478349",
                // alt: "Facebook",
                element: <Facebook />,
              },
              {
                src: "https://www.instagram.com/aow.co.in/",
                element: <Instagram />,
              },
              {
                src: "https://www.linkedin.com/company/aow-information-technology/?viewAsMember=true",
                element: <Linkedin />,
              },
              // { src: "/images/youtube.png", alt: "YouTube" },
              // { src: "/images/whatsapp.png", alt: "Whatsapp" },
            ].map((icon, index) => (
              <div
                key={index}
                className=" border border-gray-400 rounded-sm flex items-center justify-center hover:bg-gray-400 hover:text-white transition-all duration-300"
              >
                <Link href={icon.src} target="_blank" className=" p-2 ">
                  {icon.element}
                </Link>
                {/* <Image src={icon.src} alt={icon.alt} width={12} height={12} /> */}
              </div>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-semibold text-[16px] mb-2">OUR SERVICES</h4>
          <ul className="space-y-1 text-[14px] text-[#FFFFFF]">
            <li>App Development</li>
            <li>Customer Support Services</li>
            <li>Digital Marketing</li>
            <li>Logo Designing</li>
            <li>SEO Services</li>
            <li>Social Media Marketing</li>
            <li>Social Media Poster Design</li>
            <li>Web Designing</li>
            <li>Web Development</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold text-[16px] mb-2">CONTACT US</h4>
          <div className="text-[14px] text-[#FFFFFF] space-y-2">
            <div>
              <span className="font-semibold text-[#FFFFFF]">E-mail</span>
              <br />
              <span className="inline-flex items-center gap-1">
                <Image
                  src="/images/footer/Vector (2).png"
                  alt="Support"
                  width={12}
                  height={12}
                />
                support@aow.co.in
              </span>
            </div>
            <div>
              <span className="font-semibold text-[#FFFFF]F">
                For Sales Queries
              </span>
              <br />
              <span className="inline-flex items-center gap-1">
                <Image
                  src="/images/footer/EnvelopeSimple.png"
                  alt="Sales"
                  width={12}
                  height={12}
                />
                sales@aow.co.in
              </span>
            </div>
            <div>
              <span className="font-semibold text-[#FFFFFF]">
                Jobs & Careers Queries
              </span>
              <br />
              <div>
                <span className="inline-flex items-center gap-1">
                  <Link
                    href="/career"
                    className="text-[#FFFFFF] hover:underline inline-flex items-center gap-1"
                  >
                    Career
                    <Image
                      src="/images/arrow (2).png"
                      alt="Arrow"
                      width={12}
                      height={12}
                    />
                  </Link>
                </span>
              </div>
              <span className="inline-flex items-center gap-1">
                <Image
                  src="/images/footer/SuitcaseSimple.png"
                  alt="HR"
                  width={12}
                  height={12}
                />
                hr@aow.co.in
              </span>
            </div>
          </div>
        </div>

        {/* Get Quotation Form */}
        <div className="">
          <h4 className="text-[14px] font-semibold mb-2">GET QUOTATION</h4>
          <form
            onSubmit={handleSubmit}
            className="border border-[#1B7B8E] rounded-xl p-3 text-[12px] text-white space-y-3"
          >
            <h5 className="text-[#00B8E0] font-medium text-[12px]">
              LET'S DISCUSS YOUR PROJECT!
            </h5>
            <div className="flex space-x-2">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Name*"
                className="w-1/2 p-2 rounded-full bg-[#0A2328] border border-gray-600 placeholder-gray-400 text-white text-[12px]"
                required
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="+91 (111) 123-1234"
                className="w-1/2 p-2 rounded-full bg-[#0A2328] border border-gray-600 placeholder-gray-400 text-white text-[12px]"
                required
              />
            </div>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="example@gmail.com"
              className="w-full p-2 rounded-full bg-[#0A2328] border border-gray-600 placeholder-gray-400 text-white text-[12px]"
              required
            />
            <select
              className="w-full p-2 rounded-full bg-[#0A2328] border border-gray-600 text-white text-[12px] [&>option]:bg-[#0A2328] [&>option]:text-white"
              onChange={handleServiceChange}
              value={formData.service}
              required
            >
              <option value="" className="bg-[#0A2328] text-white">
                Choose service....
              </option>
              {SERVICES.map((service, index) => (
                <option
                  key={index}
                  value={service.value}
                  className="bg-[#0A2328] text-white"
                >
                  {service.label}
                </option>
              ))}
            </select>
            <select
              className="w-full p-2 rounded-full bg-[#0A2328] border border-gray-600 text-white text-[12px] [&>option]:bg-[#0A2328] [&>option]:text-white"
              onChange={handleSubServiceChange}
              value={formData.subservice}
              required
            >
              <option value="" className="bg-[#0A2328] text-white">
                Choose subservice...
              </option>
              {SERVICES[selectedService].sub.map((subservice, index) => (
                <option
                  key={index}
                  value={subservice}
                  className="bg-[#0A2328] text-white"
                >
                  {subservice}
                </option>
              ))}
            </select>
            <div className="text-[#00B8E0] text-[12px] underline cursor-pointer flex items-center space-x-1">
              <span>Drop a file</span>
              <Image
                src="/images/footer/load file.png"
                alt="info"
                width={12}
                height={12}
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="w-full lg:w-[120px] py-2 bg-[#607179] text-[#A7BDCB] rounded-full text-[12px] font-medium"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="mt-6 text-center text-[12px] text-gray-400">
        © 2025 AOW Information Technology Private Limited. All rights reserved.
      </div>
      <ConfirmationModal
        open={showModal}
        onClose={() => setShowModal(false)}
        headline="THANK YOU!"
        body="Your form has been successfully submitted. We will get back to you shortly."
        buttonText="OK"
      />
    </footer>
  );
}
