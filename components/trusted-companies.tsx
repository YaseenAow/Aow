// components/TrustedCompanies.tsx
import Image from "next/image";

const trustedCompanies = [
  { name: "Zoom", logo: "/images/trusted/zoom 1.png" },
  { name: "AWS", logo: "/images/trusted/aws 1.png" },
  { name: "Apple", logo: "/images/trusted/apple 1.png" },
  { name: "Microsoft Azure", logo: "/images/trusted/microsoft_azure 1.png" },
  { name: "Amazon", logo: "/images/trusted/amazon 1.png" },
];

export default function TrustedCompanies() {
  // Create two sets of logos for seamless infinite scroll
  const logos = [...trustedCompanies, ...trustedCompanies];

  return (
    <section
      className="relative overflow-hidden bg-no-repeat bg-cover bg-center"
      style={{
        backgroundImage: 'url("/images/bg image.png")',
        height: "148px",
      }}
    >
      <div className="absolute inset-0 flex items-center">
        <div 
          className="flex animate-marquee whitespace-nowrap"
          style={{
            gap: "80px", // Add consistent spacing between logos
            padding: "0 24px" // Add padding on sides
          }}
        >
          {logos.map((company, i) => {
            let w = 100, h = 100;
            if (company.name === "Apple") [w, h] = [140, 110];
            if (company.name === "Microsoft Azure") [w, h] = [150, 110];
            if (company.name === "Amazon") [w, h] = [140, 110];
            
            return (
              <div
                key={i}
                className="flex-shrink-0 flex items-center justify-center"
                style={{ width: `${w}px`, height: `${h}px` }}
              >
                <Image
                  src={company.logo}
                  alt={company.name + " logo"}
                  width={w}
                  height={h}
                  className="object-contain"
                  quality={95}
                  priority={i < 5} // Prioritize loading first set of images
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
