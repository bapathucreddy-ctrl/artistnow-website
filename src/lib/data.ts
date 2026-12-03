export type Service = {
  id: string;
  name: string;
  short: string;
  about: string;
  cover: string;
  gallery: string[];
  needs: string[];
  accent: string;
  remote?: boolean;
};

const p = (name: string) => `/photos/${name}.webp`;

export const services: Service[] = [
  {
    id: "photography",
    name: "Photography",
    short: "Portraits, events, products",
    about: "Portraits, weddings, events and product shoots by photographers whose style you can see first.",
    cover: p("wedding-photography"),
    gallery: [p("wedding-photography"), p("portrait-photography"), p("product-photography")],
    needs: ["Weddings", "Portraits", "Products", "Events"],
    accent: "#f4c25b",
  },
  {
    id: "makeup",
    name: "Makeup",
    short: "Bridal, party, festive, themed",
    about: "Bridal, party, festive and themed looks from artists who come ready for your occasion.",
    cover: p("bridal-makeup"),
    gallery: [p("bridal-makeup"), p("party-makeup"), p("festive-makeup")],
    needs: ["Bridal", "Party", "Festive", "Halloween"],
    accent: "#ff5c8a",
  },
  {
    id: "hair",
    name: "Hairstyling",
    short: "Occasions, shoots, stage",
    about: "Styling for weddings, parties, shoots and stage, matched to your look and timing.",
    cover: p("party-hair"),
    gallery: [p("party-hair"), p("bridal-hair")],
    needs: ["Bridal", "Party", "Shoots", "Performances"],
    accent: "#ff8a3d",
  },
  {
    id: "costume",
    name: "Costume styling",
    short: "Outfits, accessories, full looks",
    about: "Outfits, colours and accessories coordinated into one complete look for any occasion.",
    cover: p("festive-makeup"),
    gallery: [p("festive-makeup"), p("bridal-hair"), p("portrait-photography")],
    needs: ["Occasions", "Shoots", "Content", "Productions"],
    accent: "#8b6cff",
  },
  {
    id: "video",
    name: "Video editing",
    short: "Reels, event films, promos",
    about: "Raw footage turned into reels, event films and promos. Works remotely, no travel needed.",
    cover: p("video-editing"),
    gallery: [p("video-editing"), p("reel-editing")],
    needs: ["Reels", "Event films", "Promos", "Creative"],
    accent: "#4fd1c5",
    remote: true,
  },
  {
    id: "content",
    name: "Content creation",
    short: "Plan & produce your content",
    about: "Plan and produce content that fits your brand, from concept to finished posts.",
    cover: p("brand-content"),
    gallery: [p("brand-content"), p("event-reels")],
    needs: ["Creators", "Brands", "Launches", "Socials"],
    accent: "#7dd3fc",
  },
];

export type Artist = {
  name: string;
  role: string;
  serviceId: string;
  photo: string;
  distance: string;
  rating: number;
  from: number;
  slots: string[];
};

// Sample profiles for demonstration only.
export const artists: Artist[] = [
  { name: "Ananya R.", role: "Bridal makeup", serviceId: "makeup", photo: p("bridal-makeup"), distance: "1.2 km", rating: 4.9, from: 4500, slots: ["10:00", "13:30", "17:00"] },
  { name: "Meera K.", role: "Party makeup", serviceId: "makeup", photo: p("party-makeup"), distance: "2.8 km", rating: 4.8, from: 2500, slots: ["11:00", "15:00"] },
  { name: "Rohan S.", role: "Wedding photographer", serviceId: "photography", photo: p("wedding-photography"), distance: "3.1 km", rating: 4.9, from: 12000, slots: ["09:00", "16:00"] },
  { name: "Kavya P.", role: "Portrait photographer", serviceId: "photography", photo: p("portrait-photography"), distance: "0.9 km", rating: 4.7, from: 3500, slots: ["10:30", "14:00", "18:00"] },
  { name: "Divya M.", role: "Hairstylist", serviceId: "hair", photo: p("party-hair"), distance: "1.6 km", rating: 4.8, from: 1800, slots: ["09:30", "12:00", "16:30"] },
  { name: "Sneha T.", role: "Bridal hair", serviceId: "hair", photo: p("bridal-hair"), distance: "4.0 km", rating: 4.9, from: 3000, slots: ["08:00", "11:30"] },
  { name: "Ishita V.", role: "Costume stylist", serviceId: "costume", photo: p("festive-makeup"), distance: "2.2 km", rating: 4.8, from: 4000, slots: ["12:00", "17:30"] },
  { name: "Arjun D.", role: "Video editor", serviceId: "video", photo: p("video-editing"), distance: "Remote", rating: 4.9, from: 3000, slots: ["Today", "Tomorrow"] },
  { name: "Kabir N.", role: "Reel editor", serviceId: "video", photo: p("reel-editing"), distance: "Remote", rating: 4.7, from: 1500, slots: ["Today", "Fri"] },
  { name: "Riya A.", role: "Content creator", serviceId: "content", photo: p("brand-content"), distance: "3.4 km", rating: 4.8, from: 5000, slots: ["10:00", "15:30"] },
  { name: "Vikram J.", role: "Event reels", serviceId: "content", photo: p("event-reels"), distance: "5.2 km", rating: 4.6, from: 6000, slots: ["Sat", "Sun"] },
];

export const audiences = [
  { title: "Individuals & families", line: "Parties, weddings, festivals.", photo: p("bridal-hair"), tag: "Celebrate" },
  { title: "Creators & influencers", line: "Styling, shoots, edits.", photo: p("brand-content"), tag: "Create" },
  { title: "Businesses & brands", line: "Visuals that sell.", photo: p("product-photography"), tag: "Promote" },
  { title: "Event organisers", line: "Talent for every occasion.", photo: p("event-reels"), tag: "Organise" },
  { title: "Performers & productions", line: "The right look for the role.", photo: p("reel-editing"), tag: "Perform" },
];

export const collections = [
  { title: "Wedding season", sub: "Bridal makeup · hair · photos", photo: p("bridal-makeup"), hue: "from-rose/40" },
  { title: "Festive styling", sub: "Looks for every celebration", photo: p("festive-makeup"), hue: "from-gold/40" },
  { title: "Party prep", sub: "Ready in an hour", photo: p("party-makeup"), hue: "from-violet/40" },
  { title: "Halloween looks", sub: "Themed & SFX makeup", photo: p("party-hair"), hue: "from-ember/50" },
  { title: "Creator kit", sub: "Shoot · edit · post", photo: p("event-reels"), hue: "from-cyan-400/40" },
];
