export const contactPage = {
  hero: {
    heading: "Contact Us",
    subheading: "We'd love to hear from you",
    imageKey: "contact_hero",
  },
  departments: [
    { name: "Reservations", phone: "+27 21 657 4500", email: "reservations@vineyard.co.za", hours: "24 hours, 7 days" },
    { name: "Restaurant Bookings", phone: "+27 21 657 4545", email: "dining@vineyard.co.za", hours: "8:00 – 22:00 daily" },
    { name: "Spa Bookings", phone: "+27 21 657 4530", email: "spa@vineyard.co.za", hours: "9:00 – 19:00 daily" },
    { name: "Events & Conferences", phone: "+27 21 657 4520", email: "events@vineyard.co.za", hours: "8:00 – 18:00 Mon–Fri" },
    { name: "Weddings", phone: "+27 21 657 4525", email: "weddings@vineyard.co.za", hours: "8:00 – 18:00 Mon–Fri" },
  ],
  directions: {
    heading: "Getting Here",
    byRoad: "From Cape Town city centre, take the M3 south towards Muizenberg. Take the Newlands exit and follow signs for Newlands Avenue. Turn into Colinton Road — The Vineyard Hotel is on your left.",
    byShuttle: "We offer complimentary shuttle services to and from Cape Town International Airport and the V&A Waterfront for our guests.",
    parking: "Complimentary on-site parking is available for all hotel guests.",
  },
  form: {
    heading: "Send Us a Message",
    fields: [
      { name: "firstName", label: "First Name", type: "text", required: true },
      { name: "lastName", label: "Last Name", type: "text", required: true },
      { name: "email", label: "Email Address", type: "email", required: true },
      { name: "phone", label: "Phone Number", type: "tel", required: false },
      { name: "enquiryType", label: "Enquiry Type", type: "select", required: true, options: ["General Enquiry", "Room Reservation", "Restaurant Booking", "Spa Booking", "Event / Conference", "Wedding", "Other"] },
      { name: "checkIn", label: "Check-in Date", type: "date", required: false },
      { name: "checkOut", label: "Check-out Date", type: "date", required: false },
      { name: "guests", label: "Number of Guests", type: "number", required: false },
      { name: "message", label: "Your Message", type: "textarea", required: true },
    ],
  },
};

export const footer = {
  newsletter: { label: "Request the estate newsletter", href: "mailto:reservations@vineyard.co.za?subject=Newsletter%20signup%20request" },
  tagline: "An iconic Cape Town property where history, nature, and luxury converge.",
  quickLinks: [
    { label: "Stay", path: "/stay" },
    { label: "Eat & Drink", path: "/eat-and-drink" },
    { label: "Relax & Play", path: "/relax-and-play" },
    { label: "Meetings & Events", path: "/meetings-and-events" },
    { label: "Gardens & Art", path: "/gardens-and-art" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ],
  policies: [
    { label: "Privacy Policy", path: "/privacy-policy" },
    { label: "Terms & Conditions", path: "/terms" },
    { label: "Cookie Policy", path: "/cookies" },
  ],
  awards: [
    "Fair Trade Tourism Certified",
    "Condé Nast Traveller Top 10",
    "TripAdvisor Travellers' Choice",
  ],
  copyright: `© ${new Date().getFullYear()} The Vineyard Hotel. All Rights Reserved.`,
};

export const legalPages = {
  privacy: {
    heading: "Privacy Policy",
    subheading: "How we protect and manage your personal information",
    lastUpdated: "January 2026",
    sections: [
      {
        title: "1. Information We Collect",
        body: "The Vineyard Hotel collects personal information necessary to process your reservations, dining bookings, spa appointments, and event enquiries. This includes your name, contact details, stay preferences, and payment information.",
      },
      {
        title: "2. How We Use Your Information",
        body: "Your information is used strictly to deliver exceptional hospitality services, confirm reservations, communicate important stay details, and improve our guest experience in compliance with the Protection of Personal Information Act (POPIA).",
      },
      {
        title: "3. Data Security & Retention",
        body: "We implement industry-standard technical and organisational safeguards to protect your personal data against unauthorised access, loss, or disclosure. Information is retained only for as long as necessary to fulfil hospitality and legal obligations.",
      },
      {
        title: "4. Contact Our Information Officer",
        body: "If you wish to access, correct, or request deletion of your personal data, please contact us at reservations@vineyard.co.za or +27 21 657 4500.",
      },
    ],
  },
  terms: {
    heading: "Terms & Conditions",
    subheading: "Booking terms, cancellation policies, and hotel guidelines",
    lastUpdated: "January 2026",
    sections: [
      {
        title: "1. Reservations & Check-In",
        body: "Check-in is available from 14:00 and check-out is until 11:00. Early check-in and late check-out are subject to availability. A valid photo ID and credit card are required upon arrival.",
      },
      {
        title: "2. Cancellation Policy",
        body: "Standard flexible bookings may be modified or cancelled up to 48 hours prior to arrival without penalty, unless otherwise stated under a specific seasonal or promotional package.",
      },
      {
        title: "3. Property & Garden Guidelines",
        body: "The Vineyard Hotel is a non-smoking property indoors. Guests are welcome to enjoy our 8-acre gardens and riverside pathways while respecting local flora, fauna, and fellow guests.",
      },
    ],
  },
  cookies: {
    heading: "Cookie Policy",
    subheading: "How cookies enhance your browsing experience",
    lastUpdated: "January 2026",
    sections: [
      {
        title: "1. Essential Cookies",
        body: "Essential cookies enable core site functionality such as navigation, booking form state, and security preferences.",
      },
      {
        title: "2. Performance & Preferences",
        body: "We use preference cookies to remember your selected dates, guest counts, and browsing preferences to provide a seamless experience across pages.",
      },
      {
        title: "3. Managing Cookies",
        body: "You can control or clear cookies through your browser settings at any time. Disabling certain cookies may affect interactive booking features.",
      },
    ],
  },
};
