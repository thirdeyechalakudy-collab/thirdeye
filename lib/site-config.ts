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
  tagline: "Smart Surveillance, Automated Gates & Solar Solutions in Chalakudy",
  phoneDisplay: "+91 94972 04143",
  phoneLocal: "094972 04143",
  phoneAlt: "+91 75580 74108",
  phoneRaw: "+919497204143",
  whatsappNumber: "919497204143",
  email: "nirmalthirdeyesolutions@gmail.com",
  address:
    "House No. 158, Aryankala Canal Rd Bypass, Near St. James Hospital, Chalakudy, Kerala 680307",
  shortAddress: "House No. 158, Aryankala Canal Rd Bypass, Chalakudy 680307",
  landmark: "Near St. James Hospital (~200m from Aryankala Canal Road junction)",
  city: "Chalakudy, Kerala",
  activeSince: "November 2023",
  googleRating: "5.0",
  googleReviewCount: "56+",
  googleMapsUrl: "https://maps.google.com/maps?cid=18274035554373995395",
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
    eyebrow: "CHALAKUDY • 5.0★ GOOGLE RATED (56+ REVIEWS)",
    headlineLine1: "Protect Your Space,",
    headlineLine2: "Automate Your Security.",
    description:
      "Precision IP & AI CCTV surveillance, Foxtek motorized gates, smart home automation panels, and rooftop solar installations engineered across Chalakudy & Kerala.",
    primaryCta: "Get Free Site Survey",
    secondaryCta: "Explore Services",
    image: "/images/11.webp",
    devices: [
      {
        id: "cctv",
        label: "CCTV System",
        status: "Active • 24/7 HD",
        href: "/services/cctv-systems",
        active: true,
      },
      {
        id: "gate",
        label: "Auto Gate",
        status: "Foxtek • Remote",
        href: "/services/automated-gates",
        active: true,
      },
      {
        id: "automation",
        label: "Home Panels",
        status: "Online • Smart",
        href: "/services/home-automation",
        active: false,
      },
      {
        id: "solar",
        label: "Solar Power",
        status: "Generating PV",
        href: "/services/solar-solutions",
        active: true,
      },
    ],
  },
  about: {
    eyebrow: "ABOUT THIRD EYE SECURITY SYSTEMS",
    heading: "Trusted Local Security & Automation Specialists in Chalakudy",
    description:
      "Led by proprietor Nirmal Wilson from House No. 158, Aryankala Canal Rd Bypass near St. James Hospital, Third Eye Security Systems has protected homes and commercial properties across Chalakudy and nearby areas since November 2023.",
    extendedDescription:
      "With a 5.0-star average across 56+ verified Google reviews and 56–57 Justdial ratings, our reputation is built on clean concealed wiring, careful blind-spot angle planning, competitive pricing, and clear hands-on walkthroughs after every installation.",
    image: "/images/1.webp",
    signboardImage: "/images/16.webp",
    stats: [
      { label: "Google Rating", value: "5.0 ★" },
      { label: "Verified Reviews", value: "56+" },
      { label: "Serving Chalakudy", value: "Since 2023" },
      { label: "Support", value: "Direct & Fast" },
    ],
    valuePoints: [
      {
        title: "Full Blind-Spot Coverage Planning",
        description:
          "Every site starts with doorway, driveway, gate, and perimeter angle mapping so zero critical zones are left unwatched.",
      },
      {
        title: "Clean Cabling & Weatherproof Hardware",
        description:
          "Neat conduit routing, junction boxes, and split-screen monitor/mobile setups built to withstand Kerala monsoons.",
      },
      {
        title: "Clear Customer Walkthroughs",
        description:
          "Nirmal Wilson and team explain playback, remote phone viewing, and automated gate remotes clearly before handover.",
      },
    ],
  },
  whyChooseUs: {
    eyebrow: "WHY CHOOSE THIRD EYE",
    heading: "Engineered for Reliability, Clarity & Peace of Mind",
    description:
      "Discover why homeowners and commercial establishments across Chalakudy trust Third Eye Security Systems with 5.0-star consistency.",
    image: "/images/12.webp",
    benefits: [
      {
        id: "benefit-1",
        title: "5.0★ Chalakudy Reputation",
        description:
          "Consistently top-rated across 56+ verified Google Maps and Justdial customer reviews for punctuality and quality.",
        iconName: "ShieldCheck",
      },
      {
        id: "benefit-2",
        title: "Complete Multi-System Expertise",
        description:
          "Single-team execution across CCTV surveillance, Foxtek automated gates, video door phones, smart panels, and solar PV.",
        iconName: "Cpu",
      },
      {
        id: "benefit-3",
        title: "Honest Recommendations & Pricing",
        description:
          "Practical camera counts and budget-friendly packages tailored to your exact residential or commercial layout.",
        iconName: "Sliders",
      },
      {
        id: "benefit-4",
        title: "Prompt Local Support",
        description:
          "Reach proprietor Nirmal Wilson directly via phone or WhatsApp (+91 94972 04143) 7 days a week for service and maintenance.",
        iconName: "Headphones",
      },
    ] as WhyChooseBenefit[],
  },
  services: [
    {
      slug: "cctv-systems",
      title: "CCTV & Surveillance Systems",
      badge: "Core Service",
      tagline: "Indoor & outdoor HD surveillance with blind-spot planning and mobile live view.",
      description:
        "Complete residential and commercial camera setups including IP, AI, Analog HD, and WiFi cameras, multi-camera split-screen monitor/TV feeds, and encrypted smartphone remote access.",
      iconName: "Camera",
      image: "/images/12.webp",
      highlights: ["IP Cameras", "AI Cameras", "Analog Cameras", "WiFi Cameras"],
      innerServices: [
        {
          slug: "ip-cameras",
          title: "IP Cameras",
          tagline: "Ultra-sharp 4K Power-over-Ethernet (PoE) network surveillance for homes & businesses.",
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
          tagline: "Intelligent human & vehicle detection with zero false motion alerts.",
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
          tagline: "Reliable, budget-friendly Turbo HD CCTV with multi-camera split-screen TV viewing.",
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
          title: "WiFi Cameras",
          tagline: "Wireless pan-tilt coverage with instant installation and minimal cabling.",
          description:
            "Smart wireless indoor and porch WiFi cameras featuring 360-degree pan-tilt tracking, two-way voice intercom, microSD + cloud recording options, and zero messy wall drilling.",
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
      title: "Automated Gate Systems",
      badge: "Foxtek Partner",
      tagline: "Heavy-duty motorized sliding & swing gates with smooth remote control.",
      description:
        "Complete residential and villa gate automation powered by trusted Foxtek (foxtek.uk) motors, dual curved swing drives, safety photocell sensors, and battery backup.",
      iconName: "DoorOpen",
      image: "/images/39.webp",
      highlights: ["Motorized Sliding Gates", "Automated Swing Gates", "Foxtek Motors", "Safety Sensors"],
      innerServices: [
        {
          slug: "sliding-gates",
          title: "Motorized Sliding Gates",
          tagline: "Smooth rack-and-pinion automated sliding motors for residential driveways.",
          description:
            "Quiet, high-torque rack-driven gate automation designed for straight and telescopic driveway gates with soft start/stop braking and manual key release during power outages.",
          image: "/images/6.webp",
          features: [
            "Precision soft-start and soft-stop prevents gate slam",
            "Long-range wireless handheld remotes + indoor push switch",
            "Obstacle detection & infrared safety beam protection",
            "Emergency manual clutch key release anytime power drops",
          ],
          idealFor: ["Straight Boundary Gates", "Villa Driveways", "Compact Frontage Plots", "Commercial Entrances"],
          specs: [
            { label: "Gate Weight", value: "400 kg – 1200 kg Rated" },
            { label: "Control", value: "Rolling-Code Remote Keyfobs" },
            { label: "Safety", value: "Photocell Obstacle Beam" },
            { label: "Backup", value: "Optional Battery / Inverter Support" },
          ],
        },
        {
          slug: "swing-gates",
          title: "Automated Swing Gates",
          tagline: "Single and double-leaf motorized swing drives including curved floor tracks.",
          description:
            "Custom-aligned dual swing gate actuators and curved-track floor drives engineered for traditional and modern Kerala residential pillars without altering gate aesthetics.",
          image: "/images/39.webp",
          features: [
            "Handles single-leaf or dual-leaf symmetrical villa gates",
            "Clean floor track / pillar bracket mounting with concealed conduit",
            "Auto-close timer options and pedestrian half-open mode",
            "Weather-sealed motor housings built for year-round outdoor life",
          ],
          idealFor: ["Dual-Leaf Villa Gates", "Curved Track Driveways", "Architectural Entrances", "Luxury Homes"],
          specs: [
            { label: "Leaf Configuration", value: "Single or Dual Swing" },
            { label: "Motor Type", value: "Electromechanical / Wheel Drive" },
            { label: "Finish", value: "Weather-Sealed Aluminum Alloy" },
            { label: "Auto Close", value: "Configurable Timer" },
          ],
        },
        {
          slug: "foxtek-gate-automation",
          title: "Foxtek Remote Gate Motors",
          tagline: "Official Foxtek (foxtek.uk) gate automation supply, calibration & service in Chalakudy.",
          description:
            "Supply and expert installation of genuine Foxtek remote-operated gate motors backed by Third Eye Security Systems' prompt after-sales tuning and spare parts support.",
          image: "/images/6.webp",
          features: [
            "Authentic Foxtek UK motor hardware calibrated to gate weight",
            "High-security rolling-code remote pairing",
            "Smooth low-noise gearbox engineered for daily family cycles",
            "Local troubleshooting and periodic lubrication service in Chalakudy",
          ],
          idealFor: ["Foxtek Gate Upgrades", "New Residential Gates", "Heavy Metal & Wood Gates"],
          specs: [
            { label: "Motor Brand", value: "Foxtek (foxtek.uk)" },
            { label: "Remotes", value: "Multi-User Rolling Code" },
            { label: "Operation", value: "Remote / Push Button / App Ready" },
            { label: "Service", value: "Local Chalakudy Support" },
          ],
        },
        {
          slug: "gate-access-control",
          title: "Gate Access & Safety Sensors",
          tagline: "Pair your automated gate with video door intercoms, keypad entry & CCTV.",
          description:
            "Integrate your driveway motor with Panasonic video door phones, gate release switches, warning flasher lamps, and security cameras for complete visitor verification before opening.",
          image: "/images/36.webp",
          features: [
            "Verify visitors on indoor color video screen before opening the gate",
            "Infrared beam safety prevents accidental closing on vehicles or pets",
            "Dedicated gate-view CCTV camera linkage",
            "Indoor release switch for instant delivery/guest access",
          ],
          idealFor: ["Gated Homes", "Independent Villas", "Clinics & Private Offices"],
          specs: [
            { label: "Safety Beam", value: "Dual-Alignment IR Photocell" },
            { label: "Intercom Link", value: "Dry-Contact Gate Release" },
            { label: "Visuals", value: "Dedicated Gate Camera Ready" },
            { label: "Wiring", value: "Underground Armored PVC Conduit" },
          ],
        },
      ],
    },
    {
      slug: "home-automation",
      title: "Home Automation & Smart Access",
      badge: "Smart Living",
      tagline: "Touch control panels, Panasonic video door phones, biometrics & EPABX.",
      description:
        "Intuitive residential smart control panels, Panasonic VL-MV71 video door intercoms, biometric time-attendance units, and clean structured network racks.",
      iconName: "Cpu",
      image: "/images/37.webp",
      highlights: ["Smart Panels", "Video Door Phones", "Biometric Attendance", "EPABX & Networking"],
      innerServices: [
        {
          slug: "smart-panels",
          title: "Smart Home Control Panels",
          tagline: "Sleek wall-mounted touch panels & alert controls tailored for modern interiors.",
          description:
            "Minimalist touch interfaces and smart automation controllers allowing effortless management of lighting zones, emergency alerts, access panels, and integrated home security.",
          image: "/images/37.webp",
          features: [
            "Clean backlit glass/modular touch wall panels matching switchboards",
            "One-tap emergency call, scene control, and security integration",
            "Designed cleanly for new builds as well as retrofit homes",
            "Clear operational training provided for every family member",
          ],
          idealFor: ["Modern Villas", "Smart Apartments", "Clinics & Care Suites"],
          specs: [
            { label: "Interface", value: "Capacitive Backlit Touch" },
            { label: "Mounting", value: "Flush Modular Wall Box" },
            { label: "Integration", value: "Lights / Alerts / Access" },
            { label: "Operation", value: "Local Touch + Remote Ready" },
          ],
        },
        {
          slug: "video-door-phones",
          title: "Video Door Phones",
          tagline: "Panasonic & HD video door intercoms showing crisp gate views indoors.",
          description:
            "Answer your main gate safely from inside with crisp color TFT screens (such as Panasonic VL-MV71), wide-angle night camera doorbells, two-way audio, and electronic lock release.",
          image: "/images/36.webp",
          features: [
            "High-clarity indoor monitor displays driveway & gate visitors instantly",
            "Hands-free TALK / OFF buttons plus optional electronic lock unlock",
            "Weather-resistant outdoor call station with built-in LED night vision",
            "Snapshot / call history logging when you are away",
          ],
          idealFor: ["Compound Wall Gates", "Duplex Homes", "Offices & Reception Desks"],
          specs: [
            { label: "Featured Unit", value: "Panasonic VL-MV71 & Equivalent" },
            { label: "Audio", value: "Hands-Free Intercom" },
            { label: "Door Release", value: "Electric Strike / Gate Relay" },
            { label: "Outdoor Camera", value: "Weatherproof Night Vision" },
          ],
        },
        {
          slug: "biometric-systems",
          title: "Biometric Time & Attendance",
          tagline: "Fingerprint, RFID & face-recognition attendance and door access systems.",
          description:
            "Dependable biometric attendance terminals and magnetic door locks for Chalakudy businesses, schools, shops, and clinics needing accurate staff shift logs.",
          image: "/images/34.webp",
          features: [
            "Fast fingerprint, RFID card, and face verification options",
            "EM lock access control for glass, wood, and aluminum doors",
            "USB or LAN attendance log export for effortless payroll tracking",
            "Backup battery support prevents missed logs during power cuts",
          ],
          idealFor: ["Offices & Clinics", "Institutions & Coaching Centers", "Showrooms & Warehouses"],
          specs: [
            { label: "Authentication", value: "Fingerprint / RFID / Face" },
            { label: "Door Hardware", value: "600 lbs Magnetic EM Lock" },
            { label: "Data Export", value: "LAN / USB Excel Reports" },
            { label: "Users", value: "Up to 3,000 Templates" },
          ],
        },
        {
          slug: "epabx-networking",
          title: "EPABX & Structured Networking",
          tagline: "Clean server racks, UniFi WiFi coverage & multi-extension office intercoms.",
          description:
            "Professional floor-to-floor WiFi access points, neatly dressed Cat6 patch panels, APC UPS rack protection, and EPABX intercom systems for seamless communication.",
          image: "/images/34.webp",
          features: [
            "Structured rack dressing with labeled fiber & Cat6 patch cords",
            "Multi-floor mesh WiFi coverage for large homes and workplaces",
            "Reliable EPABX intercom extensions between rooms, gates, and desks",
            "Dedicated UPS surge protection keeps NVR & internet online",
          ],
          idealFor: ["Multi-Storey Homes", "Offices & Hospitals", "IT & Commercial Buildings"],
          specs: [
            { label: "Cabling", value: "Cat6 / Armored Fiber Backbone" },
            { label: "Rack Grade", value: "Wall / Floor Lockable Racks" },
            { label: "WiFi", value: "Enterprise Ceiling APs (UniFi)" },
            { label: "Power", value: "Managed UPS Protection" },
          ],
        },
      ],
    },
    {
      slug: "solar-solutions",
      title: "Solar Energy Solutions",
      badge: "Clean Power",
      tagline: "Rooftop solar panel arrays, hybrid PV inverters & Racold solar water heaters.",
      description:
        "Complete residential solar installations built cleanly for tiled and concrete roofs in Kerala — including AC/DC protection boxes, tubular battery banks, and solar water heaters.",
      iconName: "Sun",
      image: "/images/2.webp",
      highlights: ["Rooftop Solar Panels", "PV Inverters & Batteries", "Solar Water Heaters", "AC/DC Protection"],
      innerServices: [
        {
          slug: "rooftop-solar-panels",
          title: "Rooftop Solar Panel Systems",
          tagline: "Custom galvanized truss mounting engineered for tiled and flat Kerala roofs.",
          description:
            "High-efficiency mono-PERC and polycrystalline rooftop solar arrays mounted securely over truss-tile roofs with optimal tilt angles and neat UV-protected DC conduit.",
          image: "/images/2.webp",
          features: [
            "Custom rust-resistant elevated metal frames for clay/truss roofs",
            "Maximum sun orientation tuned for Kerala coastal weather",
            "Zero roof leakage mounting brackets and sealed cable entries",
            "On-grid, off-grid, and hybrid options scaled to home load",
          ],
          idealFor: ["Tiled Roof Residences", "Concrete Terrace Homes", "Small Commercial Roofs"],
          specs: [
            { label: "System Capacity", value: "1 kW – 10 kW Custom Arrays" },
            { label: "Mounting", value: "Galvanized Elevated Truss" },
            { label: "DC Cabling", value: "UV-Rated 4 sq.mm Solar Cable" },
            { label: "Lifespan", value: "25-Year Panel Output Rating" },
          ],
        },
        {
          slug: "solar-inverters-backup",
          title: "Solar PV Inverters & Battery Backup",
          tagline: "Heavy-duty solar PCU inverters and tubular battery banks keeping security online.",
          description:
            "Synchronized Kirloskar & MPPT solar PV inverters paired with heavy-duty tubular battery banks so home appliances, CCTV recorders, and motorized gates never lose power.",
          image: "/images/4.webp",
          features: [
            "MPPT charge controller maximizes battery charging even on cloudy days",
            "Dedicated Solar AC & DC distribution protection boxes (SPD/MCB)",
            "High-capacity C10 solar tubular batteries with neat terminal wiring",
            "Keeps WiFi, CCTV NVR, and automated gates running 24/7",
          ],
          idealFor: ["Off-Grid Power Backup", "Hybrid Homes", "Uninterrupted CCTV Power"],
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
          tagline: "Racold evacuated-tube solar water heaters for effortless year-round hot water.",
          description:
            "High-efficiency evacuated tube collector (ETC) solar water heaters professionally mounted with elevated steel stands and insulated hot-water plumbing.",
          image: "/images/13.webp",
          features: [
            "Genuine Racold Alpha Plus ETC thermal tubes for rapid heating",
            "Heavy-duty corrosion-treated stand & hail-resistant borosilicate tubes",
            "Optional electric thermostat backup for continuous monsoon weeks",
            "Slashes monthly electric geyser electricity bills drastically",
          ],
          idealFor: ["Family Bathrooms", "Large Multi-Bath Homes", "Hostels & Homestays"],
          specs: [
            { label: "Featured Brand", value: "Racold Alpha Plus" },
            { label: "Capacity", value: "100 / 150 / 200 / 300 LPD" },
            { label: "Collector", value: "High-Absorption Vacuum Tubes" },
            { label: "Operation", value: "Zero Electricity Passive Heating" },
          ],
        },
        {
          slug: "solar-maintenance",
          title: "AC/DC Protection & Maintenance",
          tagline: "Safe DCDB/ACDB wiring upgrades, battery top-ups & system health audits.",
          description:
            "Routine panel cleaning, inverter firmware/load checks, earthing verification, and AC/DC isolator upgrades keeping existing solar plants safe and operating at peak yield.",
          image: "/images/24.webp",
          features: [
            "AC/DC surge protection & proper lightning earthing inspection",
            "Battery gravity, terminal tightness & inverter calibration check",
            "Clean PVC conduit retrofitting and tidy meter board labeling",
            "Fast local troubleshooting across Chalakudy & Thrissur district",
          ],
          idealFor: ["Existing Solar Homes", "Monsoon Pre-Check", "Safety Upgrades"],
          specs: [
            { label: "Safety Gear", value: "DC SPD + Type-2 AC Breaker" },
            { label: "Inspection", value: "Voltage / Earthing / Panel Output" },
            { label: "Battery Care", value: "Gravity & Terminal Servicing" },
            { label: "Response", value: "Direct Chalakudy Technician" },
          ],
        },
      ],
    },
  ] as ServiceItem[],
  products: [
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
        "Upgrade perimeter security with AI cameras that distinguish people and vehicles from swaying coconut leaves or rain, sending instant snapshots straight to your phone with crystal-clear night color.",
      image: "/images/19.webp",
      keySpecs: [
        { label: "Smart Engine", value: "Human & Vehicle AI Classification" },
        { label: "Low-Light", value: "F1.0 Super-Aperture Full Color" },
        { label: "Enclosure", value: "All-Weather IP67" },
        { label: "Alerts", value: "Instant App Intrusion Snapshots" },
      ],
      features: [
        "Dual-angle perimeter coverage ideal for entrances & backyards",
        "Accurate alerts without annoying insect or shadow triggers",
        "Crisp daylight-like color reproduction under low porch light",
        "Installed and calibrated with blind-spot audit in Chalakudy",
      ],
    },
    {
      slug: "smart-wifi-ptz-camera",
      name: "Smart WiFi 360° Pan-Tilt Camera",
      category: "CCTV Cameras",
      badge: "Easy Setup",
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
        "Speak with family members, staff, or delivery visitors remotely",
        "Ideal quick security solution for shops, porches, and rooms",
        "Neat wall-bracket placement and full phone app pairing included",
      ],
    },
    {
      slug: "foxtek-gate-motor-drive",
      name: "Foxtek Motorized Sliding & Swing Gate System",
      category: "Gate Automation",
      badge: "Foxtek UK",
      summary:
        "Heavy-duty Foxtek remote gate drive for smooth one-touch driveway entry.",
      description:
        "Proven Foxtek (foxtek.uk) automated gate motors configured for both sliding tracks and dual curved swing gates, equipped with rolling-code remotes, soft braking, and photocell safety beams.",
      image: "/images/39.webp",
      keySpecs: [
        { label: "Drive Brand", value: "Foxtek (foxtek.uk)" },
        { label: "Gate Types", value: "Sliding & Dual/Curved Swing" },
        { label: "Safety", value: "Infrared Obstacle Photocell" },
        { label: "Manual Release", value: "Keyed Clutch Emergency Override" },
      ],
      features: [
        "Arrive home without stepping out in Kerala heavy rain",
        "Quiet, high-torque motor built for heavy steel boundary gates",
        "Supports extra remotes, indoor wall switch, & video door phone unlock",
        "Clean armored outdoor wiring and full calibration by Nirmal Wilson",
      ],
    },
    {
      slug: "panasonic-video-door-phone",
      name: "Panasonic Color Video Door Intercom (VL-MV71)",
      category: "Smart Access",
      badge: "Home Access",
      summary:
        "Crystal-clear indoor video screen & outdoor night camera to verify visitors before opening.",
      description:
        "Genuine Panasonic video door phone unit with dedicated TALK/OFF controls, wide-angle gate camera station, crystal-clear intercom audio, and electric lock or auto-gate release integration.",
      image: "/images/36.webp",
      keySpecs: [
        { label: "Monitor Unit", value: "Panasonic VL-MV71 Color LCD" },
        { label: "Intercom", value: "Hands-Free Two-Way Voice" },
        { label: "Gate Integration", value: "Electric Lock / Gate Trigger Ready" },
        { label: "Night Illumination", value: "Built-in Outdoor LED" },
      ],
      features: [
        "Immediately view who is at your compound gate on indoor screen",
        "Simple, elderly-friendly tactile TALK and OFF controls",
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
        "End-to-end solar installation for homes looking to slash electricity bills and keep WiFi, security cameras, and automated gates powered reliably through outages.",
      image: "/images/4.webp",
      keySpecs: [
        { label: "Inverter", value: "Kirloskar / MPPT Solar PV" },
        { label: "Safety Boards", value: "Separate ACDB & DCDB Enclosures" },
        { label: "Roof Mount", value: "Heavy-Duty Tiled/Flat Truss Frame" },
        { label: "Backup", value: "Tubular C10 Battery Ready" },
      ],
      features: [
        "Custom roof structure engineered for Chalakudy wind & rain",
        "Separate surge-protected AC & DC distribution boxes with MCB isolators",
        "Neat surface conduit routing with zero loose wiring",
        "Full load assessment and system handover demonstration",
      ],
    },
    {
      slug: "unifi-nvr-network-rack",
      name: "Structured Network Rack & NVR Storage Hub",
      category: "Smart Access",
      badge: "Enterprise",
      summary:
        "Lockable server rack with PoE switches, UniFi WiFi controller, NVR & APC UPS backup.",
      description:
        "For villas, clinics, and commercial spaces needing clutter-free IT, CCTV, and EPABX infrastructure inside a ventilated lockable steel rack with UPS backup.",
      image: "/images/34.webp",
      keySpecs: [
        { label: "Rack Design", value: "Tempered Glass Lockable Cabinet" },
        { label: "Networking", value: "Fiber / Cat6 Patch Panel + UniFi" },
        { label: "Power Backup", value: "Integrated Rack-Mount UPS" },
        { label: "Cooling", value: "Ventilated Roof Fan Assembly" },
      ],
      features: [
        "Eliminates tangled modem, router, PoE switch, and NVR clutter",
        "Color-coded labeled patch cables for effortless troubleshooting",
        "Centralized APC UPS protects cameras and WiFi from surges",
        "Scales seamlessly for multi-floor offices and large homes",
      ],
    },
  ] as ProductItem[],
  gallery: [
    {
      id: "g-1",
      title: "Hikvision Outdoor Bullet Camera Setup",
      category: "CCTV",
      type: "image",
      src: "/images/10.webp",
      location: "Chalakudy Residence",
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
      id: "g-3",
      title: "Dual Swing Automated Gate Motor Drive",
      category: "Automated Gates",
      type: "image",
      src: "/images/39.webp",
      location: "Chalakudy Villa Entrance",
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
      id: "g-5",
      title: "Panasonic VL-MV71 Video Door Intercom",
      category: "Home Automation",
      type: "image",
      src: "/images/36.webp",
      location: "Villa Compound Gate",
    },
    {
      id: "g-6",
      title: "Smart Touch Control & Nurse Call Panel",
      category: "Home Automation",
      type: "image",
      src: "/images/37.webp",
      location: "Smart Control Suite",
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
      id: "g-8",
      title: "Kirloskar Solar PV Inverter & AC/DC Box",
      category: "Solar",
      type: "image",
      src: "/images/4.webp",
      location: "Solar Utility Room",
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
      title: "Live Project Walkthrough & Security Demo",
      category: "CCTV",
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
      category: "CCTV",
      type: "video",
      src: "/video/3.mp4",
      location: "Chalakudy",
    },
    {
      id: "g-v4",
      title: "Motorized Gate Smooth Opening & Close",
      category: "Automated Gates",
      type: "video",
      src: "/video/4.mp4",
      location: "Client Driveway",
    },
    {
      id: "g-v5",
      title: "Home Security & Automation Highlight",
      category: "Home Automation",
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
        "We are located at House Number 158, Aryankala Canal Rd Bypass, Near St. James Hospital, Chalakudy, Kerala 680307 (approximately 200 meters from Aryankala Canal Road junction). You can call or WhatsApp us on +91 94972 04143 for a site visit anywhere in Chalakudy and nearby areas.",
    },
    {
      id: "faq-2",
      question: "Which CCTV camera types do you install and service?",
      answer:
        "We supply and install IP PoE cameras, Smart AI human/vehicle detection cameras, Full HD Analog DVR systems with multi-view TV monitors, and 360° WiFi Pan-Tilt cameras — all planned around critical blind spots at your home, gate, or shop.",
    },
    {
      id: "faq-3",
      question: "What automated gate brands and gate styles do you handle?",
      answer:
        "We specialize in motorized sliding gates, single/double swing gates, and curved floor-track drives powered by genuine Foxtek (foxtek.uk) remote gate automation systems, complete with obstacle safety sensors and manual key override.",
    },
    {
      id: "faq-4",
      question: "Can I watch my CCTV footage on my TV and mobile phone?",
      answer:
        "Yes! We configure multi-camera split-screen views directly on your home or shop TV/monitor alongside secure mobile phone viewing on Android and iOS so you can monitor your gate, porch, and living area from anywhere.",
    },
    {
      id: "faq-5",
      question: "Do you also install Home Automation and Solar systems?",
      answer:
        "Yes. Along with CCTV and automated gates, our team installs smart wall touch panels, Panasonic video door phones, biometric attendance systems, EPABX/network racks, rooftop solar panel arrays, solar PV inverters/batteries, and Racold solar water heaters.",
    },
    {
      id: "faq-6",
      question: "What are your working hours and how fast do you respond?",
      answer:
        "We operate Monday to Saturday from 9:30 AM – 7:00 PM and Sunday from 9:00 AM – 7:30 PM. Proprietor Nirmal Wilson is directly reachable by phone or WhatsApp (+91 94972 04143) for quotations, site surveys, and technical support.",
    },
  ] as FaqItem[],
};
