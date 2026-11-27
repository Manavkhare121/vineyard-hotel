export const relaxAndPlayPage = {
  hero: {
    heading: "Relax & Play",
    subheading: "Rejuvenate body, mind and spirit",
    imageKey: "spa_hero",
  },
  angsanaSpa: {
    eyebrow: "Angsana Spa",
    heading: "Asian Healing Traditions",
    body: "Operated under the renowned Banyan Tree philosophy, Angsana Spa at The Vineyard Hotel offers a transformative wellness journey. Drawing from Asian healing traditions using natural botanical ingredients, our spa provides a deeply restorative experience.",
    features: [
      { icon: "rooms", label: "10 Treatment Rooms" },
      { icon: "rainmist", label: "Signature Rainmist Room" },
      { icon: "botanicals", label: "Natural Botanical Ingredients" },
      { icon: "asian", label: "Asian-inspired Therapies" },
    ],
    treatments: [
      { name: "Angsana Rejuvenation Massage", duration: "60 / 90 min", description: "A deeply relaxing full-body massage using warm aromatic oils." },
      { name: "Rainmist Experience", duration: "45 min", description: "Our signature treatment in the unique Rainmist room." },
      { name: "Botanical Facial", duration: "75 min", description: "A nourishing facial using natural fruit and flower extracts." },
      { name: "Hot Stone Therapy", duration: "90 min", description: "Deep muscle relaxation using heated volcanic stones." },
      { name: "Couple's Journey", duration: "120 min", description: "A shared spa experience designed for two." },
    ],
    imageKey: "spa_angsana",
    cta: { label: "Book a Treatment", path: "/contact" },
  },
  pools: {
    eyebrow: "Pools",
    heading: "Dive Into Relaxation",
    description: "The Vineyard Hotel features two swimming pools — an indoor heated pool for year-round use, and a stunning outdoor pool set within the gardens, perfect for warm Cape Town days.",
    facilities: [
      { name: "Outdoor Pool", description: "Set within our lush garden grounds, the outdoor pool offers a tranquil setting surrounded by indigenous plants and mountain views.", imageKey: "pool_outdoor" },
      { name: "Indoor Heated Pool", description: "Our indoor heated pool is available year-round, offering a temperature-controlled sanctuary whatever the weather.", imageKey: "pool_indoor" },
    ],
  },
  fitness: {
    eyebrow: "Fitness",
    heading: "Stay Active",
    description: "Our fully equipped fitness centre is staffed by Fitco personal trainers, available to assist with fitness programmes, personal training sessions, and tailored workout plans.",
    features: [
      "State-of-the-art cardio equipment",
      "Free weights and resistance machines",
      "Fitco personal trainers on site",
      "Yoga and fitness classes available",
      "Open daily 6:00 – 21:00",
    ],
    imageKey: "fitness_centre",
  },
};
