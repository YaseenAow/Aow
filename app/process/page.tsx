import ProcessPageClient from "./ProcessPageClient";

export const metadata = {
  title: "Our Process - NOW UI/UX Design Agency",
  description: "Learn about our proven UI/UX design process that delivers exceptional results for our clients.",
};

export default function ProcessPage() {
  return (
    <>
      <ProcessPageClient />
    </>
  );
}

const processSteps = [
  {
    title: "INNOVATION & EXECUTION",
    description: "Our expertise professionals give life to creativity and technical brilliance in every project.",
  },
  {
    title: "CLIENT APPROACH",
    description: "We customize the requirements of a business organization and meet the client's needs.",
  },
  {
    title: "SUPPORT",
    description: "End-to-end support is provided from our end enabling round-the-clock availability of customer support over the phone or live chat.",
  },
  {
    title: "ORDER A CONSULTATION",
    description: "This is the first step where the client can schedule a consultation to discuss their needs.",
  },
  {
    title: "DISCUSS YOUR REQUIREMENTS",
    description: "In this stage, we will analyze your needs and customize a solution.",
  },
  {
    title: "RECEIVE A TAILORED PROPOSAL",
    description: "Based on your requirements, we provide a detailed proposal.",
  },
];
