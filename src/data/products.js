import glutathioneImage from "../../assets/l-glutathione-product.jpg";

// Product catalogue: add new products here; the portfolio UI is generated from this list.
export const products = [
  {
    id: "l-glutathione",
    number: "01",
    name: "L-Glutathione",
    category: "Nutrition supplement",
    subtitle: "60 capsules",
    mrp: { amount: 1799, currency: "NPR" },
    description:
      "NutriPeak L-Glutathione 500 mg comes in a 60-capsule box. Formulated for radiant, glowing and brighter-looking skin, with support for cellular health. Suitable for both men and women.",
    highlights: [
      "L-Glutathione 500 mg",
      "60 capsules per box",
      "Formulated for radiant, glowing and brighter-looking skin",
      "Supports cellular health",
      "Suitable for both men and women",
    ],
    image: glutathioneImage,
    imageAlt: "NutriPeak L-Glutathione 500 mg, 60 capsules, bottle and box",
    status: "available",
    enquiry:
      "https://wa.me/9779717421130?text=Hello%20Nutripeak%2C%20I%27d%20like%20more%20information%20about%20L-Glutathione.",
  },
  {
    id: "daily-wellness",
    number: "02",
    name: "Daily Wellness",
    category: "Everyday nutrition",
    subtitle: "A new essential is on the way",
    description:
      "We are preparing another thoughtful addition to the Nutripeak range. Product details will be shared here soon.",
    status: "coming-soon",
    art: "02",
  },
  {
    id: "active-life",
    number: "03",
    name: "Active Life",
    category: "Wellness essentials",
    subtitle: "Something good is growing",
    description:
      "A future Nutripeak product is in the works. Check back for updates and more information.",
    status: "coming-soon",
    art: "03",
  },
];
