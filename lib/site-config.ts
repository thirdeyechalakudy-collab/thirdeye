export interface HeroMediaAsset {
  src: string;
  type?: "image" | "video";
  poster?: string;
}

export interface HeroSlideItem {
  id: string;
  mobile: HeroMediaAsset;
  desktop: HeroMediaAsset;
  alt: string;
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface InnerServiceItem {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  features: string[];
  idealFor: string[];
  specs: { label: string; value: string }[];
}

export interface ServiceItem {
  slug: string;
  title: string;
  badge: string;
  tagline: string;
  description: string;
  iconName: "Camera" | "DoorOpen" | "Cpu" | "Sun";
  image: string;
  highlights: string[];
  innerServices: InnerServiceItem[];
}

export interface ProductItem {
  slug: string;
  name: string;
  category: "CCTV Cameras" | "Gate Automation" | "Smart Access" | "Solar & Power";
  badge: string;
  summary: string;
  description: string;
  image: string;
  keySpecs: { label: string; value: string }[];
  features: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "CCTV" | "Automated Gates" | "Home Automation" | "Solar" | "Premises";
  type: "image" | "video";
  src: string;
  location: string;
}

export interface WhyChooseBenefit {
  id: string;
  title: string;
  description: string;
  iconName: "Sliders" | "ShieldCheck" | "Cpu" | "Headphones";
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  date: string;
  review: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  name: "Third Eye Security Systems",
  shortName: "THIRD EYE",
  subtitle: "SECURITY SYSTEMS",
  proprietor: "Nirmal Wilson",
  tagline: "Sales, Installation, Configuration & Service in Chalakudy, Kerala",
  phoneDisplay: "+91 94972 04143",
  phoneLocal: "094972 04143",
  phoneAlt: "+91 75580 74108",
  phoneRaw: "+919497204143",
  whatsappNumber: "919497204143",
  email: "thirdeyechalakudy@gmail.com",
  address:
    "House No. 158, Aryankala Canal Rd Bypass, Near St. James Hospital, Chalakudy, Kerala 680307",
  shortAddress: "House No. 158, Aryankala Canal Rd Bypass, Chalakudy 680307",
  landmark: "Near St. James Hospital (~200m from Aryankala Canal Road junction)",
  city: "Chalakudy, Kerala",
  activeSince: "November 2023",
  googleRating: "5.0",
  googleReviewCount: "56+",
  googleMapsUrl: "https://maps.google.com/maps?cid=18274035554373995395",
  instagramUrl: "#",
  justdialId: "9999PX487-X487-231230214919-N8S7_BZDET",
  hours: {
    weekdays: "Mon – Sat: 9:30 AM – 7:00 PM",
    sunday: "Sun: 9:00 AM – 7:30 PM",
  },
  navLinks: [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Services", href: "/services" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact Us", href: "/contact" },
  ],
  hero: {
    eyebrow: "CHALAKUDY, KERALA",
    headlineLine1: "Security Engineered",
    headlineLine2: "To Never Fail.",
    description:
      "CCTV surveillance, automated gates, smart curtains, VDP intercoms & solar systems.",
    primaryCta: "Schedule Site Survey",
    secondaryCta: "Our Services",
    image: "/images/try.png",
    mobileImage: "/images/mobver.png",
    video: "/video/7.mp4",
    slides: [
      {
        id: "hero-slide-1",
        mobile: { type: "video", src: "/video/heromob.mp4", poster: "/images/mobver.png" },
        desktop: { type: "video", src: "/video/hero.mp4", poster: "/images/try.png" },
        alt: "Third Eye Security Systems CCTV and gate automation showcase",
        eyebrow: "CHALAKUDY, KERALA",
        headlineLine1: "Security Engineered",
        headlineLine2: "To Never Fail.",
        subtitle: "CCTV SURVEILLANCE • FOXTEK GATES • HOME AUTOMATION",
        description:
          "Precision CCTV surveillance, Foxtek automated gates, video intercoms & solar backup across Chalakudy.",
        ctaLabel: "Schedule Site Survey",
        ctaHref: "/contact",
      },
      {
        id: "hero-slide-2",
        mobile: { type: "video", src: "/video/7.mp4", poster: "/images/39.webp" },
        desktop: { type: "video", src: "/video/7.mp4", poster: "/images/39.webp" },
        alt: "Automated driveway gate installation in Chalakudy by Third Eye Security Systems",
        eyebrow: "FOXTEK GATE AUTOMATION",
        headlineLine1: "Precision Gates",
        headlineLine2: "& Smart Entry.",
        subtitle: "MOTORIZED SLIDING & SWING GATES • VIDEO INTERCOMS",
        description:
          "Motorized sliding & swing gates, automatic shutters, boom barriers & smart home access engineered to last.",
        ctaLabel: "Explore Automation",
        ctaHref: "/services/automated-gates",
      },
      {
        id: "hero-slide-3",
        mobile: { type: "video", src: "/video/2.mp4", poster: "/images/11.webp" },
        desktop: { type: "video", src: "/video/2.mp4", poster: "/images/11.webp" },
        alt: "Residential CCTV and automated property entrance installation",
        eyebrow: "24/7 CCTV SURVEILLANCE",
        headlineLine1: "Complete Home",
        headlineLine2: "Protection.",
        subtitle: "IP & AI CAMERAS • ANALOG • WIFI SYSTEMS",
        description:
          "End-to-end IP & AI cameras, clean concealed wiring & mobile remote viewing tailored for homes and commercial sites.",
        ctaLabel: "Explore CCTV",
        ctaHref: "/services/cctv-systems",
      },
      {
        id: "hero-slide-4",
        mobile: { type: "image", src: "/images/11.webp" },
        desktop: { type: "image", src: "/images/11.webp" },
        alt: "Modern Kerala villa multi-point CCTV and solar setup by Third Eye Security Systems",
        eyebrow: "SALES • INSTALLATION • SERVICE",
        headlineLine1: "Trusted Across",
        headlineLine2: "Chalakudy.",
        subtitle: "CCTV • SMART CURTAINS • ROOFTOP SOLAR BACKUP",
        description:
          "Backed by 56+ 5-star reviews in Chalakudy for punctual service, clear walkthroughs, and dependable hardware.",
        ctaLabel: "View Our Work",
        ctaHref: "/gallery",
      },
    ] as HeroSlideItem[],
    devices: [
      {
        id: "cctv",
        label: "CCTV System",
        status: "IP • AI • Analog • WiFi",
        href: "/services/cctv-systems",
        active: true,
      },
      {
        id: "gate",
        label: "Gate & Barrier",
        status: "Foxtek • Shutter • Dock",
        href: "/services/automated-gates",
        active: true,
      },
      {
        id: "automation",
        label: "Home & VDP",
        status: "Curtains • Panels • Intercom",
        href: "/services/home-automation",
        active: true,
      },
      {
        id: "solar",
        label: "Solar Energy",
        status: "PV Panels • Inverters",
        href: "/services/solar-solutions",
        active: true,
      },
    ],
  },
  about: {
    eyebrow: "ABOUT THIRD EYE SECURITY SYSTEMS",
    heading: "Trusted Local Security & Automation Specialists in Chalakudy",
    description:
      "Led by proprietor Nirmal Wilson from House No. 158, Aryankala Canal Rd Bypass near St. James Hospital, Third Eye Security Systems has protected homes, villas, shops, and commercial sites across Chalakudy since November 2023.",
    extendedDescription:
      "With a 5.0-star average across 56+ verified Google reviews and 56–57 Justdial ratings, our work spans complete sales, installation, configuration, and after-sales service — backed by clean concealed wiring, blind-spot planning, and transparent walkthroughs.",
    image: "/images/1.webp",
    signboardImage: "/images/16.webp",
    stats: [
      { label: "Google Rating", value: "5.0 ★" },
      { label: "Verified Reviews", value: "56+" },
      { label: "Serving Chalakudy", value: "Since 2023" },
      { label: "Support Scope", value: "Sales & Service" },
    ],
    valuePoints: [
      {
        title: "Full Blind-Spot Coverage Planning",
        description:
          "Every site begins with entry, driveway, perimeter, and interior angle mapping so zero critical zones are left unmonitored.",
      },
      {
        title: "Clean Cabling & Weatherproof Hardware",
        description:
          "Neat conduit routing, armored outdoor gate cabling, and multi-screen monitor/mobile setups built for Kerala monsoons.",
      },
      {
        title: "Sales, Configuration & Support",
        description:
          "End-to-end delivery from hardware selection and configuration to hands-on training and reliable local maintenance.",
      },
    ],
  },
  whyChooseUs: {
    eyebrow: "WHY CHOOSE THIRD EYE",
    heading: "Engineered for Reliability, Clarity & Peace of Mind",
    description:
      "Discover why homeowners and commercial establishments across Chalakudy rely on Third Eye Security Systems.",
    image: "/images/12.webp",
    benefits: [
      {
        id: "benefit-1",
        title: "5.0★ Chalakudy Reputation",
        description:
          "Top-rated across 56+ verified Google Maps and Justdial reviews for punctuality, neat wiring, and attentive support.",
        iconName: "ShieldCheck",
      },
      {
        id: "benefit-2",
        title: "Complete Multi-System Expertise",
        description:
          "Single-team execution across CCTV surveillance, Foxtek automated gates, shutters, boom barriers, curtains, VDP & solar PV.",
        iconName: "Cpu",
      },
      {
        id: "benefit-3",
        title: "Honest Recommendations & Pricing",
        description:
          "Practical hardware recommendations and transparent fixed-scope quotes tailored to your property layout and budget.",
        iconName: "Sliders",
      },
      {
        id: "benefit-4",
        title: "Prompt Service & Maintenance",
        description:
          "Reach proprietor Nirmal Wilson directly via phone or WhatsApp (+91 94972 04143) 7 days a week.",
        iconName: "Headphones",
      },
    ] as WhyChooseBenefit[],
  },
  services: [
    {
      slug: "cctv-systems",
      title: "CCTV System Service",
      badge: "01 // SURVEILLANCE",
      tagline:
        "Sales, installation, configuration & service for IP, AI, Analog HD & WiFi cameras.",
      description:
        "Complete residential and commercial surveillance covering IP PoE networks, smart AI human/vehicle cameras, cost-effective Analog DVR systems, and 360° WiFi cameras with split-screen TV and mobile live view.",
      iconName: "Camera",
      image: "/images/12.webp",
      highlights: [
        "IP Cameras",
        "AI Cameras",
        "Analog Cameras",
        "WiFi Camera",
      ],
      innerServices: [
        {
          slug: "ip-cameras",
          title: "IP Cameras",
          tagline:
            "Ultra-sharp 4K Power-over-Ethernet (PoE) network surveillance for homes & businesses.",
          description:
            "Enterprise-grade IP bullet and dome cameras wired over structured Cat6 cabling to a central NVR. Delivers crystal-clear license plate capture, wide dynamic range, and effortless scalability.",
          image: "/images/10.webp",
          features: [
            "Single Cat6 PoE cable for both power & high-speed data",
            "Up to 4K Ultra-HD clarity with crisp digital zoom",
            "Weatherproof IP67 housings engineered for heavy rain",
            "Encrypted live mobile streaming & multi-TV NVR display",
          ],
          idealFor: ["Modern Villas", "Commercial Complexes", "Offices & Warehouses", "Perimeter Driveways"],
          specs: [
            { label: "Resolution", value: "2MP / 4MP / 5MP / 8MP (4K)" },
            { label: "Connectivity", value: "PoE Ethernet + NVR" },
            { label: "Weather Rating", value: "IP67 Outdoor Rated" },
            { label: "Night Vision", value: "IR / Full-Color up to 30m" },
          ],
        },
        {
          slug: "ai-cameras",
          title: "AI Cameras",
          tagline:
            "Intelligent human & vehicle detection with minimal false motion alerts.",
          description:
            "Next-generation AI surveillance cameras featuring smart perimeter intrusion rules, color night vision, active deterrence alerts, and instant mobile notifications tuned specifically to people and vehicles.",
          image: "/images/19.webp",
          features: [
            "Smart Human & Vehicle classification reduces false tree/pet alerts",
            "Full-color night imaging in near-zero ambient light",
            "Virtual line-crossing & driveway intrusion alerts",
            "Fast AI event search on NVR playback and mobile app",
          ],
          idealFor: ["Independent Residences", "Gate & Driveway Entry", "Showrooms & Clinics", "High-Security Zones"],
          specs: [
            { label: "AI Analytics", value: "Human / Vehicle / Line Cross" },
            { label: "Night Mode", value: "24/7 Smart Color Vision" },
            { label: "Audio", value: "Built-in Mic / Two-Way Talk" },
            { label: "Remote App", value: "Instant Push Alerts (iOS/Android)" },
          ],
        },
        {
          slug: "analog-cameras",
          title: "Analog Cameras",
          tagline:
            "Reliable, budget-friendly Turbo HD CCTV with multi-camera split-screen TV viewing.",
          description:
            "Cost-effective Full HD coaxial DVR systems with durable indoor domes and outdoor weatherproof bullets, ideal for dependable 24/7 recording and instant HDMI monitoring on living room or office TVs.",
          image: "/images/12.webp",
          features: [
            "Budget-friendly multi-camera coverage without compromising HD clarity",
            "Dual-view & multi-grid split-screen TV/monitor configuration",
            "Surveillance-grade hard drives for 15–30+ days continuous loop recording",
            "Drop-in upgrade path for properties with existing coaxial cabling",
          ],
          idealFor: ["Family Homes", "Retail Shops", "Apartment Common Areas", "CCTV Upgrades"],
          specs: [
            { label: "Video Format", value: "1080p Full HD / 5MP Lite" },
            { label: "Recorder", value: "4 / 8 / 16-Channel DVR" },
            { label: "Display", value: "HDMI / VGA Live Split-Screen" },
            { label: "Storage", value: "1TB – 4TB Surveillance HDD" },
          ],
        },
        {
          slug: "wifi-cameras",
          title: "WiFi Camera",
          tagline:
            "Wireless 360° pan-tilt coverage with instant setup and minimal cabling.",
          description:
            "Smart wireless indoor and porch WiFi cameras featuring 360-degree pan-tilt tracking, two-way voice intercom, microSD + cloud recording options, and clean wall mounting.",
          image: "/images/35.webp",
          features: [
            "355° horizontal pan & tilt coverage controlled directly from your phone",
            "Two-way audio lets you greet family members or visitors remotely",
            "Quick setup with dual microSD onboard storage & smartphone alerts",
            "Clean mounting for living rooms, nurseries, verandas, and shops",
          ],
          idealFor: ["Rental Homes", "Shops & Counters", "Elderly Care Rooms", "Quick Add-on Angles"],
          specs: [
            { label: "Rotation", value: "360° Smart Pan & Tilt" },
            { label: "Storage", value: "MicroSD up to 256GB" },
            { label: "Audio", value: "Full-Duplex Two-Way Talk" },
            { label: "Network", value: "2.4GHz WiFi Wireless Setup" },
          ],
        },
      ],
    },
    {
      slug: "automated-gates",
      title: "Gate, Shutter, Barrier & Dock Automation",
      badge: "02 // ENTRANCE & INDUSTRIAL",
      tagline:
        "Sales, installation, configuration & service for Automatic Gates (Foxtek), Shutters, Boom Barriers & Loading Dock Equipment.",
      description:
        "Heavy-duty entrance and commercial access automation engineered for residential driveways, showrooms, apartments, and logistics hubs — featuring Foxtek FX RM180 & FX 230K gate motors, rolling shutters, boom barriers, and loading dock hardware.",
      iconName: "DoorOpen",
      image: "/images/39.webp",
      highlights: [
        "Automatic Gate",
        "Automatic Shutter",
        "Boom Barrier",
        "Loading Dock Equipment",
      ],
      innerServices: [
        {
          slug: "sliding-gates",
          title: "Automatic Gate (Sliding & Foxtek FX RM180 / FX 230K)",
          tagline:
            "Motorized sliding & swing gate openers built for iron, steel & wooden gates up to 1000kg.",
          description:
            "Supply, precision track installation, and configuration of Foxtek UK automatic sliding and swing gate openers (including FX RM180 roller-type motors up to 1000kg and FX 230K 24V DC worm-gear drives), complete with 50m remotes, photocells, and manual key release.",
          image: "/images/6.webp",
          features: [
            "Supports Foxtek FX RM180 roller swing openers (1000kg max, 300mm unevenness tolerance)",
            "Supports Foxtek FX 230K 24V DC electromechanical swing drives with soft slowdown",
            "Straight rack-driven sliding motors with rolling-code remotes & flashing beacons",
            "Optional battery backup & emergency manual key release on power outages",
          ],
          idealFor: ["Independent Villas", "Dual-Leaf & Sliding Gates", "Curved Floor Tracks", "Commercial Entrances"],
          specs: [
            { label: "Featured Models", value: "Foxtek FX RM180 & FX 230K" },
            { label: "Power Supply", value: "230V AC / 24V DC Drive" },
            { label: "Remote Range", value: "Up to 50m Wireless Support" },
            { label: "Safety", value: "Photocell + Slowdown + Manual Key" },
          ],
        },
        {
          slug: "automatic-shutter",
          title: "Automatic Rolling Shutter",
          tagline:
            "Motorized tubular & heavy-duty side-motor shutters for shops, garages & warehouses.",
          description:
            "Smooth remote-controlled and push-button motorized rolling shutters eliminating heavy manual lifting for residential garages, retail showrooms, and commercial shutters.",
          image: "/images/1.jpeg",
          features: [
            "High-torque tubular and chain-hoist shutter operators with mechanical limit stops",
            "Handheld wireless remote + key-switch wall station operation",
            "Manual chain/crank bypass during extended utility outages",
            "End-to-end retrofitting onto new or existing galvanized rolling shutters",
          ],
          idealFor: ["Home Garages", "Retail Showrooms", "Godowns & Shops", "Commercial Bays"],
          specs: [
            { label: "Drive Type", value: "Tubular / Central / Side Chain Motor" },
            { label: "Control", value: "Remote Keyfob & Wall Switch" },
            { label: "Override", value: "Manual Crank / Chain Release" },
            { label: "Service", value: "Sales, Install & Balancing" },
          ],
        },
        {
          slug: "boom-barrier",
          title: "Boom Barrier & Vehicle Access",
          tagline:
            "Automated RFID, remote & push-button boom barriers for apartments & gated complexes.",
          description:
            "Fast, reliable vehicle entry boom barriers with reflective LED arms, loop detector safety, RFID windshield tag integration, and security cabin trigger switches.",
          image: "/images/39.webp",
          features: [
            "Rapid 1.5s–3s boom open/close speeds suited for high-traffic entries",
            "Compatible with RFID readers, biometric access, and guard push buttons",
            "Anti-crush loop sensor / photocell prevents lowering onto vehicles",
            "Complete concrete base mounting, wiring & configuration included",
          ],
          idealFor: ["Apartments & Townships", "Hospitals & Campuses", "Commercial Parking", "Factories"],
          specs: [
            { label: "Boom Length", value: "3m – 6m Telescopic Aluminum" },
            { label: "Safety", value: "Vehicle Loop Detector + Photocell" },
            { label: "Triggers", value: "RFID / Remote / Guard Switch" },
            { label: "Visibility", value: "Reflective Strip & LED Boom" },
          ],
        },
        {
          slug: "loading-dock-equipment",
          title: "Loading Dock Equipment",
          tagline:
            "Industrial dock levelers, dock shelters, bumper guards & high-speed bay systems.",
          description:
            "Commercial sales, heavy-duty site installation, and preventive servicing of warehouse loading dock equipment built for safe, efficient logistics operations across Kerala.",
          image: "/images/2.jpeg",
          features: [
            "Hydraulic dock levelers and heavy-duty rubber dock bumpers",
            "Dock shelters/seals and sectional industrial overhead bay automation",
            "Synchronized safety interlocks with warning lights and wheel chocks",
            "Routine hydraulic & mechanical inspection contracts available",
          ],
          idealFor: ["Logistics Warehouses", "Cold Storage Bays", "Manufacturing Plants", "Distribution Centers"],
          specs: [
            { label: "Equipment", value: "Dock Levelers, Shelters & Bumpers" },
            { label: "Operation", value: "Electro-Hydraulic Control Box" },
            { label: "Safety", value: "Toe Guards & Interlock Beacons" },
            { label: "Support", value: "Install, Configuration & Service" },
          ],
        },
      ],
    },
    {
      slug: "home-automation",
      title: "Home Automation, Curtains & VDP",
      badge: "03 // SMART INTERIORS",
      tagline:
        "Home automation panels, automatic curtains, Video Intercom Systems (VDP), biometrics & structured networking.",
      description:
        "Elevate modern living with motorized automatic curtains, sleek capacitive touch control panels, Panasonic Video Intercom Systems (VDP), biometric time-attendance, and enterprise server racks.",
      iconName: "Cpu",
      image: "/images/37.webp",
      highlights: [
        "Home Automation",
        "Automatic Curtains",
        "Video Intercom (VDP)",
        "EPABX & Networking",
      ],
      innerServices: [
        {
          slug: "smart-panels",
          title: "Home Automation Panels",
          tagline:
            "Capacitive touch switchboards, scene automation & remote home control.",
          description:
            "Minimalist touch panels and smart controllers enabling one-tap scene management, lighting scheduling, climate control, and security integration across villas and clinics.",
          image: "/images/37.webp",
          features: [
            "Clean backlit modular glass touch panels matching interiors",
            "Smartphone app scheduling, scene triggers & nurse/emergency call buttons",
            "Compatible with new construction as well as retrofit switchboxes",
            "Full app pairing, configuration, and family walkthroughs included",
          ],
          idealFor: ["Modern Villas", "Smart Apartments", "Clinics & Care Suites"],
          specs: [
            { label: "Interface", value: "Capacitive Backlit Touch + App" },
            { label: "Mounting", value: "Flush Modular Wall Box" },
            { label: "Integration", value: "Lights / Curtains / Security" },
            { label: "Support", value: "Full Config & Service" },
          ],
        },
        {
          slug: "automatic-curtains",
          title: "Automatic Curtains & Motorized Drapes",
          tagline:
            "Whisper-quiet motorized curtain tracks controlled by remote, wall touch or phone.",
          description:
            "Supply, concealed track mounting, and smart programming for motorized residential and hospitality curtains — featuring gentle hand-touch pull activation and sunrise/sunset automation schedules.",
          image: "/images/38.webp",
          features: [
            "Whisper-quiet brushless AC/DC curtain tracks up to wide living spans",
            "Touch-motion start: gently pull the fabric and the motor glides smoothly",
            "Syncs with RF remotes, wall touch panels, and smart voice assistants",
            "Custom bracket fabrication, fabric fitting coordination & configuration",
          ],
          idealFor: ["Double-Height Living Rooms", "Master Bedrooms", "Home Theatres", "Boutique Hotels"],
          specs: [
            { label: "Track Styles", value: "Straight / L-Curve / Double Layer" },
            { label: "Control", value: "Remote / Touch Panel / WiFi App" },
            { label: "Noise Level", value: "< 35 dB Whisper Drive" },
            { label: "Power Cut", value: "Manual Smooth Clutch Glide" },
          ],
        },
        {
          slug: "video-door-phones",
          title: "Video Intercom System (VDP)",
          tagline:
            "Panasonic & IP Video Door Phones with indoor color monitors and gate unlock.",
          description:
            "Verify every gate visitor safely from inside with crisp indoor color monitors (including Panasonic VL-MV71), wide-angle outdoor night cameras, hands-free two-way intercom, and electric gate/door release.",
          image: "/images/36.webp",
          features: [
            "Crystal-clear indoor LCD displays gate & driveway feed instantaneously",
            "Tactile TALK / OFF buttons plus multi-screen indoor intercom extensions",
            "Weather-resistant outdoor call station with built-in night LEDs",
            "Direct dry-contact wiring to Foxtek gates and electromagnetic locks",
          ],
          idealFor: ["Compound Wall Gates", "Duplex Villas", "Offices & Reception Desks"],
          specs: [
            { label: "Featured Unit", value: "Panasonic VL-MV71 & IP VDP" },
            { label: "Audio", value: "Hands-Free Two-Way Intercom" },
            { label: "Unlock", value: "Gate Motor / Door Strike Relay" },
            { label: "Cabling", value: "Concealed Underground Conduit" },
          ],
        },
        {
          slug: "epabx-networking",
          title: "Biometric Access, EPABX & Networking",
          tagline:
            "Clean server racks, UniFi WiFi, attendance biometrics & office intercom systems.",
          description:
            "Structured Cat6/fiber rack dressing, whole-home/office UniFi mesh WiFi, fingerprint/face attendance systems, and multi-extension EPABX wiring protected by rack UPS.",
          image: "/images/34.webp",
          features: [
            "Labeled patch panels, UniFi controllers, and APC UPS rack backup",
            "Biometric fingerprint/RFID/face terminals with 600 lb EM door locks",
            "Multi-extension EPABX intercom communication across floors",
            "Scheduled audits and hardware configuration support",
          ],
          idealFor: ["Multi-Storey Homes", "Offices & Hospitals", "Retail & Warehouses"],
          specs: [
            { label: "Backbone", value: "Cat6 / Armored Fiber Patching" },
            { label: "Biometrics", value: "Fingerprint / RFID / Face" },
            { label: "WiFi", value: "Enterprise UniFi Access Points" },
            { label: "Power", value: "Dedicated Rack UPS Backup" },
          ],
        },
      ],
    },
    {
      slug: "solar-solutions",
      title: "Solar Energy & Power Backup",
      badge: "04 // CLEAN ENERGY",
      tagline:
        "Rooftop solar panel systems, Kirloskar/MPPT PV inverters, C10 battery banks & Racold solar water heaters.",
      description:
        "Complete residential solar installations built cleanly for tiled and concrete roofs in Kerala — including AC/DC surge protection boxes, tubular battery banks keeping CCTV/gates online, and Racold solar water heaters.",
      iconName: "Sun",
      image: "/images/2.webp",
      highlights: [
        "Rooftop Solar Panels",
        "PV Inverters & Batteries",
        "Solar Water Heaters",
        "AC/DC Protection",
      ],
      innerServices: [
        {
          slug: "rooftop-solar-panels",
          title: "Rooftop Solar Panel Systems",
          tagline:
            "Custom galvanized truss mounting engineered for tiled and flat Kerala roofs.",
          description:
            "High-efficiency rooftop solar arrays mounted securely over clay-tile or concrete terrace roofs with zero leakage fasteners and UV-rated DC cabling.",
          image: "/images/2.webp",
          features: [
            "Custom rust-resistant elevated metal frames for clay/truss roofs",
            "Optimal sun tilt tuned for Kerala weather conditions",
            "Sealed roof penetrations and weatherproof MC4 connectors",
            "On-grid, off-grid, and hybrid options scaled to your monthly load",
          ],
          idealFor: ["Tiled Roof Residences", "Concrete Terrace Homes", "Small Commercial Roofs"],
          specs: [
            { label: "System Capacity", value: "1 kW – 10 kW Custom Arrays" },
            { label: "Mounting", value: "Galvanized Elevated Truss" },
            { label: "Cabling", value: "UV-Rated 4 sq.mm Solar Cable" },
            { label: "Lifespan", value: "25-Year Output Warranty" },
          ],
        },
        {
          slug: "solar-inverters-backup",
          title: "Solar PV Inverters & Battery Backup",
          tagline:
            "Heavy-duty solar PCU inverters and C10 battery banks keeping security systems online 24/7.",
          description:
            "Synchronized Kirloskar & MPPT solar PV inverters paired with heavy-duty tubular battery banks so home loads, CCTV recorders, WiFi, and automated gates keep running cleanly.",
          image: "/images/4.webp",
          features: [
            "MPPT charge controllers maximize charging yield even on monsoon days",
            "Separate Solar AC & DC distribution protection boxes (SPD/MCB)",
            "High-capacity C10 solar tubular batteries with neat terminal wiring",
            "Prevents downtime on CCTV, WiFi, and automatic gate systems",
          ],
          idealFor: ["Off-Grid Power Backup", "Hybrid Homes", "24/7 Security Power"],
          specs: [
            { label: "Inverter Tech", value: "MPPT Pure Sine-Wave PV" },
            { label: "Protection", value: "ACDB + DCDB Surge Arresters" },
            { label: "Batteries", value: "150Ah – 200Ah C10 Tubular" },
            { label: "Display", value: "Live Digital Load & Yield LCD" },
          ],
        },
        {
          slug: "solar-water-heaters",
          title: "Solar Water Heaters",
          tagline:
            "Racold evacuated-tube solar water heaters for effortless year-round hot water.",
          description:
            "High-efficiency evacuated tube collector (ETC) Racold solar water heaters installed with elevated steel stands and insulated plumbing.",
          image: "/images/13.webp",
          features: [
            "Genuine Racold Alpha Plus ETC thermal tubes for rapid heating",
            "Corrosion-treated stand & hail-resistant borosilicate glass tubes",
            "Optional electric thermostat backup for continuous cloudy days",
            "Significantly lowers monthly electricity geyser costs",
          ],
          idealFor: ["Family Bathrooms", "Multi-Bath Villas", "Hostels & Homestays"],
          specs: [
            { label: "Featured Brand", value: "Racold Alpha Plus" },
            { label: "Capacity", value: "100 / 150 / 200 / 300 LPD" },
            { label: "Collector", value: "High-Absorption Vacuum Tubes" },
            { label: "Operation", value: "Passive Solar Heating" },
          ],
        },
        {
          slug: "solar-maintenance",
          title: "AC/DC Protection & Maintenance",
          tagline:
            "Safe DCDB/ACDB wiring upgrades, battery care & solar health inspections.",
          description:
            "Routine panel cleaning, inverter load diagnostics, earthing verification, and AC/DC isolator upgrades keeping solar installations safe and productive.",
          image: "/images/24.webp",
          features: [
            "AC/DC surge protection & earthing resistance testing",
            "Battery gravity, terminal check & inverter calibration",
            "Clean PVC conduit retrofitting and labeled breaker boards",
            "Responsive local service across Chalakudy & Thrissur",
          ],
          idealFor: ["Existing Solar Homes", "Pre-Monsoon Safety Check", "System Upgrades"],
          specs: [
            { label: "Safety Gear", value: "DC SPD + Type-2 AC Breaker" },
            { label: "Inspection", value: "Voltage / Earthing / Panel Yield" },
            { label: "Battery Care", value: "Gravity & Terminal Servicing" },
            { label: "Response", value: "Direct Chalakudy Technician" },
          ],
        },
      ],
    },
  ] as ServiceItem[],
  products: [
    {
      slug: "foxtek-fx-rm180-roller-gate",
      name: "Foxtek FX RM180 Roller Swing Gate Opener",
      category: "Gate Automation",
      badge: "Foxtek UK • 1000kg",
      summary:
        "Heavy-duty 24V DC roller-type automatic swing gate motor supporting up to 1000 kg with 50m wireless remote & unevenness tolerance.",
      description:
        "Engineered by Foxtek UK for heavy residential wood, stainless steel, copper, or iron swing gates. Features unlimited >180° opening angle, automatic locking, 0–300mm floor drop-off tolerance, anti-collision rubber wheel, and manual key release during power cuts.",
      image: "/images/1.jpeg",
      keySpecs: [
        { label: "Model", value: "Foxtek FX RM180 (24V DC)" },
        { label: "Max Gate Weight", value: "1000 kg • 600N Push Force" },
        { label: "Remote Distance", value: "Up to 50m Wireless + Key Switch" },
        { label: "Surface Tolerance", value: "Up to 300mm Unevenness" },
      ],
      features: [
        "Mounts neatly to any swing gate regardless of pillar width or floor slope",
        "Combined automatic closing & electro-mechanical locking with manual key override",
        "Supports photocell safety beam, flashing light, and optional battery backup",
        "Includes full site setup, configuration, and warranty servicing in Chalakudy",
      ],
    },
    {
      slug: "foxtek-fx-230k-swing-gate",
      name: "Foxtek FX 230K Electromechanical Swing Opener",
      category: "Gate Automation",
      badge: "Foxtek UK • 24V DC",
      summary:
        "Quiet worm-gear 24V DC swing gate actuator (300 kg / 3.5m per leaf) with end-of-travel slowdown & battery backup support.",
      description:
        "Sleek linear worm-gear arm actuator engineered for single or dual-leaf residential swing gates up to 3.5 meters and 300 kg per leaf. Delivers 3000N peak thrust with gentle opening/closing slowdown and quick manual release.",
      image: "/images/2.jpeg",
      keySpecs: [
        { label: "Model", value: "Foxtek FX 230K Worm Gear (24V DC)" },
        { label: "Leaf Capacity", value: "Up to 300 kg & 3.5m per Leaf" },
        { label: "Peak Thrust", value: "3000N • 350mm Stroke" },
        { label: "Backup & Safety", value: "Slowdown + Optional Battery" },
      ],
      features: [
        "DuPont worm gear ensures silent, long-life daily operation",
        "Supports single-gate or dual-gate symmetrical villa installation",
        "Integrated quick key release for safe manual movement anytime",
        "Supplied, calibrated, and serviced locally by Third Eye Security Systems",
      ],
    },
    {
      slug: "4k-poe-ip-camera-kit",
      name: "4K PoE IP Bullet & Dome Camera System",
      category: "CCTV Cameras",
      badge: "Most Popular",
      summary:
        "Weatherproof IP67 outdoor bullet & indoor dome cameras with PoE NVR and live smartphone streaming.",
      description:
        "Complete high-definition network surveillance package featuring sharp night vision, single-cable Power-over-Ethernet installation, weatherproof housings, and instant remote monitoring via phone and TV.",
      image: "/images/10.webp",
      keySpecs: [
        { label: "Resolution", value: "4MP / 8MP (4K Ultra HD)" },
        { label: "Cable Standard", value: "Cat6 PoE Structured Wiring" },
        { label: "Night Vision", value: "30m Smart IR & Color" },
        { label: "Mobile View", value: "iOS / Android Live & Playback" },
      ],
      features: [
        "Clean wall & soffit mounting with concealed IP65 junction boxes",
        "Zero external camera adapters required thanks to centralized PoE switch",
        "H.265+ smart compression maximizes weeks of continuous HDD footage",
        "Includes angle planning, cabling, NVR setup, and full demo",
      ],
    },
    {
      slug: "ai-smart-color-camera",
      name: "AI Smart Detection & Full-Color Night Camera",
      category: "CCTV Cameras",
      badge: "AI Powered",
      summary:
        "24/7 vivid color night vision with AI human/vehicle filtering to eliminate false alarms.",
      description:
        "Upgrade perimeter security with AI cameras that distinguish people and vehicles from swaying trees or rain, sending instant snapshots straight to your phone with crisp color clarity.",
      image: "/images/19.webp",
      keySpecs: [
        { label: "Smart Engine", value: "Human & Vehicle AI Classification" },
        { label: "Low-Light", value: "F1.0 Super-Aperture Full Color" },
        { label: "Enclosure", value: "All-Weather IP67" },
        { label: "Alerts", value: "Instant App Intrusion Snapshots" },
      ],
      features: [
        "Dual-angle perimeter coverage ideal for entrances & backyards",
        "Accurate alerts without insect or shadow triggers",
        "Crisp daylight-like color reproduction under low porch light",
        "Installed and calibrated with blind-spot audit in Chalakudy",
      ],
    },
    {
      slug: "smart-wifi-ptz-camera",
      name: "Smart WiFi 360° Pan-Tilt Camera",
      category: "CCTV Cameras",
      badge: "Wireless PTZ",
      summary:
        "Motorized 360° wireless WiFi camera with two-way voice audio and phone tracking.",
      description:
        "Flexible wireless indoor and semi-outdoor security camera offering remote pan-tilt control, auto-motion tracking, built-in speaker & microphone, and microSD recording without heavy DVR rewiring.",
      image: "/images/35.webp",
      keySpecs: [
        { label: "Field of View", value: "355° Pan / 90° Tilt" },
        { label: "Audio", value: "Two-Way Talk & Built-in Siren" },
        { label: "Storage", value: "MicroSD Slot (Up to 256GB)" },
        { label: "Connectivity", value: "WiFi Wireless + Mobile App" },
      ],
      features: [
        "Control viewing direction anywhere directly from your smartphone",
        "Speak with family members, staff, or visitors remotely",
        "Ideal quick security solution for shops, porches, and rooms",
        "Neat wall-bracket placement and full app pairing included",
      ],
    },
    {
      slug: "panasonic-video-door-phone",
      name: "Panasonic Video Intercom System (VL-MV71)",
      category: "Smart Access",
      badge: "VDP Access",
      summary:
        "Crystal-clear indoor color VDP monitor & outdoor night camera to verify gate visitors safely.",
      description:
        "Genuine Panasonic Video Intercom System (VDP) with tactile TALK/OFF controls, wide-angle gate camera station, two-way audio, and automatic gate/door lock trigger integration.",
      image: "/images/36.webp",
      keySpecs: [
        { label: "Monitor Unit", value: "Panasonic VL-MV71 Color LCD" },
        { label: "Intercom", value: "Hands-Free Two-Way Voice" },
        { label: "Gate Integration", value: "Electric Lock / Auto-Gate Ready" },
        { label: "Night Illumination", value: "Built-in Outdoor LED" },
      ],
      features: [
        "Immediately view who is at your compound gate on indoor screen",
        "Simple tactile TALK and OFF controls",
        "Weather-resistant gate unit wired cleanly through underground conduit",
        "Pairs seamlessly with Foxtek automated gates",
      ],
    },
    {
      slug: "rooftop-solar-pv-system",
      name: "Rooftop Solar Panels & MPPT Inverter Kit",
      category: "Solar & Power",
      badge: "Solar Energy",
      summary:
        "Complete solar PV array, Kirloskar/MPPT inverter, AC/DC boxes & C10 tubular battery bank.",
      description:
        "End-to-end solar installation for homes looking to reduce electricity bills and keep WiFi, security cameras, and automated gates powered reliably.",
      image: "/images/4.webp",
      keySpecs: [
        { label: "Inverter", value: "Kirloskar / MPPT Solar PV" },
        { label: "Safety Boards", value: "Separate ACDB & DCDB Enclosures" },
        { label: "Roof Mount", value: "Heavy-Duty Tiled/Flat Truss Frame" },
        { label: "Backup", value: "Tubular C10 Battery Ready" },
      ],
      features: [
        "Custom roof structure engineered for Kerala wind & rain",
        "Separate surge-protected AC & DC distribution boxes with MCB isolators",
        "Neat surface conduit routing with zero loose wiring",
        "Full load assessment and system handover demonstration",
      ],
    },
    {
      slug: "structured-nvr-server-rack",
      name: "Structured NVR, PoE & Network Server Rack",
      category: "CCTV Cameras",
      badge: "Structured IT",
      summary:
        "Wall-mounted locked metal server cabinet organizing PoE switches, NVR recorders, UPS, and Cat6 patch panels.",
      description:
        "Built for multi-camera villas, offices, clinics, and commercial sites needing clean heat-ventilated security storage, labeled Cat6 terminations, and centralized power management.",
      image: "/images/34.webp",
      keySpecs: [
        { label: "Enclosure", value: "Lockable Ventilated Rack Cabinet" },
        { label: "Switching", value: "Managed PoE + Patch Panel" },
        { label: "Cabling", value: "Tagged Cat6 / Fiber Drops" },
        { label: "Backup", value: "Integrated PDU & UPS Ready" },
      ],
      features: [
        "Organized labeled Cat6 terminations for zero troubleshooting guesswork",
        "Protects DVR/NVR hard drives from dust, heat, and tampering",
        "Supports UniFi/router integration alongside multi-channel PoE switches",
        "Neat wall-mounting with concealed conduit entry in Chalakudy",
      ],
    },
    {
      slug: "smart-touch-automation-panel",
      name: "Smart Touch Control & Curtain Switch Panel",
      category: "Smart Access",
      badge: "Smart Interior",
      summary:
        "Tempered-glass capacitive touch panels for motorized curtains, indoor lighting scenes, and smartphone control.",
      description:
        "Upgrade living rooms and bedrooms with sleek wall touch modules supporting motorized curtain tracks, scheduled lighting, and app/voice automation.",
      image: "/images/37.webp",
      keySpecs: [
        { label: "Finish", value: "Tempered Glass Capacitive Touch" },
        { label: "Control", value: "Touch + RF Remote + Mobile App" },
        { label: "Integrations", value: "Motorized Curtains & Lighting" },
        { label: "Mounting", value: "Standard Modular Concealed Box" },
      ],
      features: [
        "Smooth quiet motorized curtain open, pause, and close controls",
        "Works offline at the wall plate even during WiFi interruptions",
        "Custom lighting scene grouping for porches and living rooms",
        "Supplied, wired, and paired cleanly by Third Eye technicians",
      ],
    },
    {
      slug: "racold-solar-water-heater",
      name: "Racold Alpha Plus Solar Water Heater & Hybrid Bank",
      category: "Solar & Power",
      badge: "Solar Thermal",
      summary:
        "Evacuated-tube rooftop solar water heater paired with insulated hot-water piping & solar backup options.",
      description:
        "High-efficiency ETC solar thermal water heating mounted securely on sloped tiled or flat concrete terraces across Chalakudy homes.",
      image: "/images/13.webp",
      keySpecs: [
        { label: "Brand Line", value: "Racold Alpha Plus ETC" },
        { label: "Mounting", value: "Sloped Tile / Terrace Frame" },
        { label: "Thermal Tank", value: "PUF-Insulated Corrosion Guard" },
        { label: "Support", value: "Annual Flushing & Service" },
      ],
      features: [
        "Delivers reliable hot water year-round with zero recurring power draw",
        "Heavy-duty corrosion-treated terrace stand secured against monsoon winds",
        "Clean CPVC insulated hot-water plumbing integration",
        "Serviced locally from our Chalakudy workshop near St. James Hospital",
      ],
    },
  ] as ProductItem[],
  gallery: [
    {
      id: "g-v7",
      title: "Automatic Gate Operation Showcase",
      category: "Automated Gates",
      type: "video",
      src: "/video/7.mp4",
      location: "Chalakudy Installation",
    },
    {
      id: "g-1",
      title: "Hikvision Outdoor Bullet Camera Setup",
      category: "CCTV",
      type: "image",
      src: "/images/10.webp",
      location: "Chalakudy Residence",
    },
    {
      id: "g-3",
      title: "Dual Swing Automated Gate Motor Drive",
      category: "Automated Gates",
      type: "image",
      src: "/images/39.webp",
      location: "Chalakudy Villa Entrance",
    },
    {
      id: "g-5",
      title: "Panasonic VL-MV71 Video Intercom (VDP)",
      category: "Home Automation",
      type: "image",
      src: "/images/36.webp",
      location: "Villa Compound Gate",
    },
    {
      id: "g-7",
      title: "Tiled Roof Solar Panel Array",
      category: "Solar",
      type: "image",
      src: "/images/2.webp",
      location: "Chalakudy Rooftop",
    },
    {
      id: "g-9",
      title: "8-Channel Commercial CCTV Live Monitor",
      category: "CCTV",
      type: "image",
      src: "/images/12.webp",
      location: "Commercial Site",
    },
    {
      id: "g-2",
      title: "Dual-View Automated Gate & Living Feed",
      category: "CCTV",
      type: "image",
      src: "/images/3.webp",
      location: "Residential Monitor Setup",
    },
    {
      id: "g-4",
      title: "Curved Track Motorized Gate Installation",
      category: "Automated Gates",
      type: "image",
      src: "/images/6.webp",
      location: "Residential Driveway",
    },
    {
      id: "g-6",
      title: "Smart Touch Control & Automation Panel",
      category: "Home Automation",
      type: "image",
      src: "/images/37.webp",
      location: "Smart Control Suite",
    },
    {
      id: "g-8",
      title: "Kirloskar Solar PV Inverter & AC/DC Box",
      category: "Solar",
      type: "image",
      src: "/images/4.webp",
      location: "Solar Utility Room",
    },
    {
      id: "g-10",
      title: "Modern Villa Multi-Point CCTV Coverage",
      category: "CCTV",
      type: "image",
      src: "/images/11.webp",
      location: "Chalakudy Villa",
    },
    {
      id: "g-11",
      title: "Dual Outdoor Soffit AI Bullet Cameras",
      category: "CCTV",
      type: "image",
      src: "/images/19.webp",
      location: "Perimeter Entry",
    },
    {
      id: "g-12",
      title: "Structured Network, UniFi & NVR Rack",
      category: "Home Automation",
      type: "image",
      src: "/images/34.webp",
      location: "Commercial IT Room",
    },
    {
      id: "g-13",
      title: "WiFi Pan-Tilt Camera Wall Mounting",
      category: "CCTV",
      type: "image",
      src: "/images/35.webp",
      location: "Indoor Coverage",
    },
    {
      id: "g-14",
      title: "Racold Alpha Plus Solar Water Heater",
      category: "Solar",
      type: "image",
      src: "/images/13.webp",
      location: "Residential Terrace",
    },
    {
      id: "g-15",
      title: "4-Battery Hybrid Solar Storage Bank",
      category: "Solar",
      type: "image",
      src: "/images/20.webp",
      location: "Residential Backup",
    },
    {
      id: "g-16",
      title: "Third Eye Office Near St. James Hospital",
      category: "Premises",
      type: "image",
      src: "/images/1.webp",
      location: "Aryankala Canal Rd Bypass",
    },
    {
      id: "g-v1",
      title: "Live Project Walkthrough & Remote Control Demo",
      category: "Automated Gates",
      type: "video",
      src: "/video/1.mp4",
      location: "Chalakudy Installation",
    },
    {
      id: "g-v2",
      title: "Automated Gate Operation Test",
      category: "Automated Gates",
      type: "video",
      src: "/video/2.mp4",
      location: "Residential Gate",
    },
    {
      id: "g-v3",
      title: "Surveillance & Smart Entrance Reel",
      category: "Automated Gates",
      type: "video",
      src: "/video/3.mp4",
      location: "Chalakudy",
    },
    {
      id: "g-v4",
      title: "Motorized Gate Motor Action Close-Up",
      category: "Automated Gates",
      type: "video",
      src: "/video/4.mp4",
      location: "Client Driveway",
    },
    {
      id: "g-v5",
      title: "Foxtek Swing Gate Smooth Drive",
      category: "Automated Gates",
      type: "video",
      src: "/video/5.mp4",
      location: "Chalakudy Area",
    },
    {
      id: "g-v6",
      title: "Site Installation & Testing Clip",
      category: "CCTV",
      type: "video",
      src: "/video/6.mp4",
      location: "Thrissur District",
    },
  ] as GalleryItem[],
  testimonials: [
    {
      id: "rev-1",
      name: "Google Maps Reviewer",
      role: "Gate & CCTV Client",
      date: "Nov 5, 2025",
      review:
        "Great automation gate and camera installation. The team from Third eye security system, Nirmal Sir Automation was prompt, professional, and explained everything clearly.",
      rating: 5,
    },
    {
      id: "rev-2",
      name: "Chalakudy Client",
      role: "Verified Google Review",
      date: "Nov 4, 2025",
      review:
        "Customer friendly service and best quality product and best service ever in chalakudy kerala thankyou Mr. Nirmal wilson i appreciate your correct timing service.",
      rating: 5,
    },
    {
      id: "rev-3",
      name: "Homeowner",
      role: "Home CCTV Installation",
      date: "Jan 26, 2025",
      review:
        "I recently had CCTV installed in my home by Third Eye, and I’m really impressed with both the service and the price. The installation was smooth, and everything is working perfectly.",
      rating: 5,
    },
    {
      id: "rev-4",
      name: "Chalakudy Resident",
      role: "Full-Coverage Security",
      date: "Dec 27, 2023",
      review:
        "They efficiently set up our security system, ensuring thorough coverage and optimal functionality.",
      rating: 5,
    },
    {
      id: "rev-5",
      name: "Verified Homeowner",
      role: "Surveillance System Client",
      date: "Dec 10, 2023",
      review:
        "Effective, user-friendly, and reliable – Third Eye Security System provides peace of mind with its seamless surveillance capabilities.",
      rating: 5,
    },
  ] as TestimonialItem[],
  faqs: [
    {
      id: "faq-1",
      question: "Where is Third Eye Security Systems located in Chalakudy?",
      answer:
        "We are located at House Number 158, Aryankala Canal Rd Bypass, Near St. James Hospital, Chalakudy, Kerala 680307 (~200m from Aryankala Canal Road junction). Call or WhatsApp +91 94972 04143 for a site visit.",
    },
    {
      id: "faq-2",
      question: "Which CCTV camera types do you supply and service?",
      answer:
        "We provide sales, installation, configuration, and servicing for IP PoE cameras, AI Smart Detection cameras, Analog HD DVR setups, and 360° WiFi cameras with split-screen TV and mobile live viewing.",
    },
    {
      id: "faq-3",
      question: "Do you handle automatic gates, shutters, boom barriers & loading docks?",
      answer:
        "Yes. We supply, install, configure, and service Foxtek automatic sliding and swing gates (including FX RM180 up to 1000kg and FX 230K actuators), automatic rolling shutters, vehicle boom barriers, and warehouse loading dock equipment.",
    },
    {
      id: "faq-4",
      question: "Do you provide Home Automation, Automatic Curtains & Video Intercom (VDP)?",
      answer:
        "Yes — we install motorized automatic curtains, smart home wall touch panels, Panasonic Video Intercom Systems (VDP) with gate unlock integration, biometric attendance terminals, and structured UniFi/NVR server racks.",
    },
    {
      id: "faq-5",
      question: "Do you install Rooftop Solar and Solar Water Heaters?",
      answer:
        "Yes. We install rooftop solar panel arrays over tiled and flat roofs, Kirloskar/MPPT solar inverters with AC/DC protection and C10 battery backup, plus Racold solar water heaters.",
    },
    {
      id: "faq-6",
      question: "What are your working hours and support scope?",
      answer:
        "We are open Monday to Saturday from 9:30 AM – 7:00 PM and Sunday from 9:00 AM – 7:30 PM. We handle complete sales, installation, configuration, and after-sales servicing with direct access to proprietor Nirmal Wilson (+91 94972 04143).",
    },
  ] as FaqItem[],
};
