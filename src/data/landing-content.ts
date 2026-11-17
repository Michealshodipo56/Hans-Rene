/** Public catalogue snapshot, verified 16 November 2026. Prices are not live inventory. */
export const featuredProducts = [
  {
    id: "hazelnut",
    name: "Hazelnut Gelato",
    category: "GELATO",
    price: 4000,
    image: "hazelnut",
    slug: "hazelnut",
    description: "Rich and nutty gelato with sweet, crunchy roasted hazelnuts.",
    available: true,
    note: "A little scoop of bliss.",
    alt: "Hazelnut gelato on a cone",
  },
  {
    id: "loaf",
    name: "Banana Loaf",
    category: "LOAVES",
    price: 15500,
    image: "loaf",
    slug: "banana-loaf",
    description: "A delicious loaf cake made with ripe bananas.",
    available: true,
    note: "Save a slice for later.",
    alt: "Hans and René banana loaf cake",
  },
  {
    id: "brownie",
    name: "Chocolate Brownie",
    category: "PASTRIES",
    price: 3500,
    image: "brownie",
    slug: "brownie",
    description: "Rich, fudgy chocolate brownies that melt in your mouth.",
    available: true,
    note: "For your chocolate mood.",
    alt: "A rich chocolate brownie",
  },
  {
    id: "doughnut",
    name: "Glazed Doughnuts",
    category: "PASTRIES",
    price: 3200,
    image: "doughnut",
    slug: "glazed-doughnuts",
    description: "Fluffy doughnuts finished with an icing-sugar glaze.",
    available: false,
    note: "Good things come around.",
    alt: "Hans and René glazed doughnuts",
  },
] as const;

export type City = "Lagos" | "Abuja";
export type Outlet = {
  id: string;
  city: City;
  name: string;
  area: string;
  address: string;
  phone: string;
  phoneDisplay: string;
  hours: string[];
  type: string;
};
/** Single source: official /store-map-locator/ directory, retrieved 16 November 2026. */
export const outlets: Outlet[] = [
  {
    id: "glover",
    city: "Lagos",
    name: "Glover Retail",
    area: "Ikoyi",
    address: "Glover Road, off Alfred Rewane Road, Ikoyi, Lagos",
    phone: "+2348179458520",
    phoneDisplay: "0817 945 8520",
    hours: ["Mon–Fri · 10am–8pm", "Weekends & public holidays · 10am–9pm"],
    type: "Gelateria",
  },
  {
    id: "radisson",
    city: "Lagos",
    name: "Radisson Blu Anchorage Hotel",
    area: "Victoria Island",
    address: "Ozumba Mbadiwe Avenue, Victoria Island, Lagos",
    phone: "+2347010222222",
    phoneDisplay: "0701 022 2222",
    hours: ["Mon–Fri · 10am–8pm", "Weekends & public holidays · 10am–9pm"],
    type: "Gelateria",
  },
  {
    id: "lennox",
    city: "Lagos",
    name: "Lennox Mall",
    area: "Lekki",
    address: "Admiralty Way, Lekki Phase 1, Lagos",
    phone: "+2349012222534",
    phoneDisplay: "0901 222 2534",
    hours: ["Mon–Fri · 10am–8pm", "Weekends & public holidays · 10am–9pm"],
    type: "Gelateria",
  },
  {
    id: "upbeat",
    city: "Lagos",
    name: "Upbeat Centre",
    area: "Lekki",
    address: "Admiralty Road, Lekki Phase 1, Lagos",
    phone: "+2349091621851",
    phoneDisplay: "0909 162 1851",
    hours: [
      "Tue–Fri · 11am–7pm",
      "Weekends & public holidays · 11am–8pm",
      "Monday hours are not listed; please call.",
    ],
    type: "Gelateria",
  },
  {
    id: "ikeja",
    city: "Lagos",
    name: "Ikeja GRA",
    area: "Ikeja",
    address: "58c Isaac John Street, Ikeja GRA, Lagos",
    phone: "+2348183516297",
    phoneDisplay: "0818 351 6297",
    hours: [
      "Tue–Fri · 11am–7pm",
      "Weekends & public holidays · 11am–8pm",
      "Monday hours are not listed; please call.",
    ],
    type: "Gelateria",
  },
  {
    id: "bakery",
    city: "Lagos",
    name: "The Bakery",
    area: "Victoria Island",
    address: "2 Abimbola Awoniyi Close, Victoria Island, Lagos",
    phone: "+2348087773333",
    phoneDisplay: "0808 777 3333",
    hours: ["Mon–Fri · 8:30am–6pm", "Weekends & public holidays · 10am–3pm"],
    type: "Bakery · pickup only",
  },
  {
    id: "abuja",
    city: "Abuja",
    name: "Wuse 2",
    area: "Abuja",
    address:
      "75 Aminu Kano Crescent, Wuse 2, inside the Delizz Supermarket complex, Abuja",
    phone: "+2348092949123",
    phoneDisplay: "0809 294 9123",
    hours: ["Every day & public holidays · 11am–9pm"],
    type: "Gelateria",
  },
];

export const naira = (value: number) => "₦" + value.toLocaleString("en-NG");
