import { Gallery6 } from "@/components/ui/gallery6"

const demoData = {
  heading: "Featured Projects",
  demoUrl: "https://www.shadcnblocks.com",
  items: [
    {
      id: "item-1",
      title: "Heloc Mortgage Calculator",
      summary:
        "Compare your mortgage to a 1st Lien HELOC — see payoff time, interest costs, and potential savings.",
      url: "#",
      image: "img/projects/flh.png",
      // techStack: ["Wordpress Plugin", "Wordpress", "TypeScript"],
    },
    {
      id: "item-2",
      title: "Inventrix - Inventory System",
      summary:
        "It helps organizations track inventory items, movements, suppliers, employees, and discrepancies between different records (like GSO vs. Accounting). It’s designed to ensure accountability and transparency in asset and inventory management.",
      url: "#",
      image: "img/projects/inventrix.jpg",
    },
    {
      id: "item-3",
      title: "AidLokal - local government assistance ",
      summary:
        "It centralizes and organizes different types of assistance programs offered by the local government (financial, livelihood, social services, etc.), making it easier to track, manage, and report them.",
      url: "#",
      image: "img/projects/aidlokal.jpg",
    },
    {
      id: "item-4",
      title: "The Medical City Online",
      summary:
        "Friendly and accessible hospital portal for appointments, services, and care.",
      url: "#",
      image: "img/projects/medicalcity.png",
    },
    {
      id: "item-5",
      title: "Isuzu Philippines",
      summary:
        "Sleek and user-friendly portal featuring models, dealers, and service info.",
      url: "#",
      image: "img/projects/isuzu.jpg",
    },
  ],
};

function Gallery6D() {
  return <Gallery6 {...demoData} />;
}

export { Gallery6D };