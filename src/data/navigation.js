export const siteConfig = {
  hotelName: "The Vineyard Hotel",
  tagline: "Where history meets luxury",
  phone: "+27 21 657 4500",
  email: "reservations@vineyard.co.za",
  address: {
    street: "Colinton Road",
    suburb: "Newlands",
    city: "Cape Town",
    country: "South Africa",
    postalCode: "7700",
  },
  coordinates: {
    lat: -33.9735,
    lng: 18.4573,
  },
  socialLinks: {
    facebook: "https://www.facebook.com/vineyardhotel",
    instagram: "https://www.instagram.com/vineyardhotel",
    twitter: "https://www.twitter.com/vineyardhotel",
    tripadvisor: "https://www.tripadvisor.com/vineyard-hotel",
  },
};

export const navigation = {
  mainLinks: [
    {
      label: "Sleep",
      path: "/stay",
      dropdown: [
        { label: "Rooms & Suites", path: "/stay/rooms" },
        { label: "Garden Rooms", path: "/stay/garden-rooms" },
        { label: "Apartments", path: "/stay/apartments" },
        { label: "Special Offers", path: "/stay/special-offers" },
      ],
    },
    {
      label: "Eat",
      path: "/eat-and-drink",
      dropdown: [
        { label: "The Square", path: "/eat-and-drink/the-square" },
        { label: "Morii", path: "/eat-and-drink/morii" },
        { label: "Garden Lounge & Patio", path: "/eat-and-drink/garden-lounge" },
        { label: "Long Café", path: "/eat-and-drink/long-cafe" },
        { label: "Afternoon Tea", path: "/eat-and-drink/afternoon-tea" },
      ],
    },
    {
      label: "Play",
      path: "/relax-and-play",
      dropdown: [
        { label: "Angsana Spa", path: "/relax-and-play/angsana-spa" },
        { label: "Pools & Fitness", path: "/relax-and-play/pools-fitness" },
      ],
    },
    {
      label: "Meet",
      path: "/meetings-and-events",
      dropdown: [
        { label: "Conference Centre", path: "/meetings-and-events/conference" },
        { label: "Weddings", path: "/meetings-and-events/weddings" },
        { label: "Special Occasions", path: "/meetings-and-events/special-occasions" },
      ],
    },
    {
      label: "Gardens & Art",
      path: "/gardens-and-art",
      dropdown: [
        { label: "The Gardens", path: "/gardens-and-art/gardens" },
        { label: "Art Collection", path: "/gardens-and-art/art" },
      ],
    },
    {
      label: "About",
      path: "/about",
      dropdown: [
        { label: "Our Story", path: "/about/our-story" },
        { label: "Sustainability", path: "/about/sustainability" },
        { label: "Awards", path: "/about/awards" },
        { label: "Contact", path: "/contact" },
      ],
    },
  ],
  ctaButton: {
    label: "Book Now",
    path: "/book",
  },
};
