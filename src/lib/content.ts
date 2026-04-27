export const content = {
  preHeader: "This page is made up with multiple programming languages including HTML, CSS, JavaScript, Firebase (Firestore, Authentication, Hosting), and Cloud Functions.",
  hero: {
    tag: "KERALA, INDIA · ACTIVE R&D PROJECT · 2022 — PRESENT",
    title: "WHEN YOU CAN'T SEE AROUND THE BEND",
    subtitle: "A smart signal system that gives drivers the one thing a hairpin bend never could — a warning.",
    body: "Every year, thousands of accidents happen on India's mountain hairpin bends because drivers cannot see what is coming from the other side. This is the story of two students from Pattambi, Palakkad who spent three years building a system to change that."
  },
  navbar: {
    brand: "HBSS",
    subBrand: "Hairpin Bend Safety System",
    links: ["Problem", "Story", "Architecture", "Team", "Status"]
  },
  problem: {
    tag: "THE PROBLEM",
    title: "EVERY DAY, PEOPLE DIE ON BENDS THEY CANNOT SEE AROUND",
    stats: [
      { value: "1.35M", label: "Road traffic deaths per year globally (WHO)" },
      { value: "ZERO", label: "Affordable warning systems for rural ghat bends" },
      { value: "0.5s", label: "Average reaction time before impact at a hairpin bend" }
    ],
    narrative: "Picture this: It is 6am. Monsoon season. A motorcyclist leaves home for work, taking the mountain road he has taken a thousand times. The road is wet. Visibility is poor. He approaches the hairpin bend on Thamarassery Churam. Around the bend, a fully loaded bus is making the turn. The bus driver cannot see him. He cannot see the bus. There is no warning. No signal. No alert. By the time either of them sees the other, there is less than half a second to react. This scenario plays out on India's ghat roads every single day.",
    failedSolutions: [
      { title: "TRAFFIC MIRRORS", problem: "Only work in clear weather. Require regular cleaning and maintenance. Limited effective range. Zero warning capability." },
      { title: "ROAD SIGNS", problem: "Passive — they warn about the type of road, not about specific vehicles. Drivers habituate and stop noticing them." },
      { title: "SPEED BUMPS", problem: "Reduce speed but provide no information about oncoming vehicles. A slow collision is still a collision." },
      { title: "SMART HIGHWAY SYSTEMS", problem: "Cost crores per kilometer. Designed for highways with power infrastructure. Cannot be deployed on rural ghat roads." }
    ],
    conclusion: "The most dangerous roads in India are the ones that have no protection at all."
  },
  originStory: {
    year2022: {
      title: "The Origin (2022)",
      narrative: "It started with a question that felt almost too simple. Nazal Rahman C.T. was 14 years old... he built the first prototype. Not with microcontrollers. Not with code. Just batteries, infrared sensors, and pure logical circuit connections... The school science fair gave it 1st place. But Nazal had already found the fatal flaw in his own design... it happened with darker coloured vehicles... The physics were simple... a black surface absorbs the light instead of reflecting it. The sensor receives nothing. The signal stays green... On a real road, that failure is a death.",
      lesson: "A sensor that cannot see a black vehicle is a safety system that fails exactly when it needs to work most. Real-world behavior matters more than theoretical assumptions."
    },
    year2023: {
      title: "The Evolution (2023)",
      narrative: "In 2023, Nazal was in 10th standard... He spent it rebuilding his invention from scratch. The IR sensor problem had one clean solution: stop using light. Use sound... HC-SR04 ultrasonic sensors... He built a completely new model... An Arduino UNO R3 — his first time writing code for the project... And there was a new idea: the 3-second hold... After a vehicle is detected and then moves clear, the signal holds RED for three full seconds... A tiny software decision. A potentially life-saving one. His co-partner, Aslah Jinan P.T., joined the project at this stage... The project went to Sub-District Shasthramela. 2nd place. To District level: A Grade.",
      lesson: "Small logic decisions can have life-saving impact. The 3-second hold prevents premature entry and accounts for large vehicles."
    }
  },
  advancedSystem: {
    title: "The Advanced System (2025)",
    narrative: "Three years after the first prototype, Nazal was in 12th standard... he designed the most advanced version of the system... a single ultrasonic sensor in one weather condition is not enough. Rain creates noise. Night creates temperature gradients that bend sound... The solution: make the system adapt. Make it aware of its own environment.",
    detectionModes: [
      { title: "MODE 0 — DAY + GOOD WEATHER", activeSensor: "Ultrasonic only", reason: "Fast and efficient." },
      { title: "MODE 1 — DAY + BAD WEATHER", activeSensor: "Ultrasonic + Radar (AND logic)", reason: "Both must confirm detection. Reduces false triggers." },
      { title: "MODE 2 — NIGHT MODE", activeSensor: "Radar only (RCWL-0516)", reason: "Stable in temperature variations. Ultrasonic disabled." },
    ],
    signalLogic: [
      { color: "GREEN", title: "Safe. Road is clear. System alive.", behavior: "Slow blink to show system is monitoring." },
      { color: "RED", title: "Vehicle detected on opposite side.", behavior: "Solid glow. Holds for 3 seconds after clearance." },
      { color: "ORANGE", title: "Prolonged blockage. 15+ seconds of continuous detection.", behavior: "Fast pulse. Triggers automatic SOS call + SMS." }
    ]
  },
  architecture: {
    title: "THE BRAIN OF THE SYSTEM",
    subtitle: "Four controllers. One mission. Zero tolerance for failure.",
    controllers: [
      { name: "Arduino A — The Sensor Master", role: "I2C Master. Reads ultrasonic sensors and determines vehicle presence." },
      { name: "Arduino B — The Environmental Brain", role: "I2C Slave (0x09). Reads weather sensors, decides system mode." },
      { name: "Arduino C — The Signal Controller", role: "I2C Slave (0x08). Controls LED signals, applies logic, handles timers." },
      { name: "ESP8266 — Emergency Communicator", role: "Dedicated GSM controller. Handles alerts and calls via SIM800L." }
    ]
  },
  componentTimeline: {
    '2022': {
      label: "GENERATION 1 — NO CODE",
      components: ["IR Sensor", "LEDs (Red/Green)", "Batteries", "Wire connections"],
      flaw: "FATAL FLAW: Black vehicle blindness discovered"
    },
    '2023': {
      label: "GENERATION 2 — FIRST CODE",
      components: ["HC-SR04 Ultrasonic", "Arduino UNO R3", "150x150cm physical model", "3-second hold timer"],
      achievement: "School 1st | Sub-District 2nd | District A Grade"
    },
    '2025': {
      label: "GENERATION 3 — FULL INTELLIGENCE",
      components: ["HC-SR04", "RCWL-0516 Radar", "DHT11", "LDR", "Rain Sensor", "Arduino UNO R3 x3", "ESP8266", "SIM800L"],
      achievement: "School 1st | Sub-District 2nd | District 3rd A Grade"
    }
  },
  problemsSolutions: [
    { problem: "IR SENSOR BLIND SPOT", solution: "Switched to HC-SR04 ultrasonic. Sound reflection is colour-independent." },
    { problem: "SINGLE CONTROLLER OVERLOAD", solution: "4-controller distributed architecture. Each controller has one job." },
    { problem: "RADAR FALSE TRIGGERS", solution: "Software confirmation filter: 3 consecutive positive readings required." },
    { problem: "SIM800L POWER SURGE", solution: "Dedicated 3.7V 18650 Li-ion battery exclusively for SIM800L." },
    { problem: "NIGHT ULTRASONIC DRIFT", solution: "At night, LDR triggers switch to Radar-only mode, disabling ultrasonic." },
    { problem: "ZERO BUDGET", solution: "Prioritized components, repurposed existing hardware, built custom chargers." }
  ],
  useCases: [
    { title: "KERALA WESTERN GHATS", risk: "Monsoon season + narrow roads + heavy bus traffic", urgency: "CRITICAL", imageId: "kerala-ghat" },
    { title: "HIMACHAL MOUNTAIN HIGHWAYS", risk: "Military + tourist traffic + extreme weather", urgency: "HIGH", imageId: "himachal-highway" },
    { title: "NILGIRIS AND KODAIKANAL", risk: "Heavy tourist season traffic, inexperienced drivers", urgency: "HIGH", imageId: "ooty-road" },
    { title: "RURAL HOSPITAL ROADS", risk: "Ambulance + heavy vehicle collision at blind bends", urgency: "CRITICAL", imageId: "rural-village-road" }
  ],
  aiInvolvement: {
    humanSide: "The idea was always human. The problem was seen by human eyes on real roads. The first prototype was built with human hands... every single one of these was made by Nazal Rahman C.T. based on his own research, testing, and engineering judgment.",
    aiSide: "AI helped with research (accident statistics, sensor specs), documentation, code assistance, and building this webpage.",
    conclusion: "AI is a power tool. The engineer who picks it up still has to know what to build."
  },
  implementation: {
    title: "REAL WORLD IMPLEMENTATION",
    phases: [
      { name: "VALIDATED PROTOTYPE", status: "CURRENT", details: ["Breadboard prototype complete", "Full code tested", "Video demonstration ready"] },
      { name: "FIELD-READY UNIT", status: "NEXT", details: ["PCB design", "IP65 weatherproof enclosure", "Solar power integration"] },
      { name: "PILOT DEPLOYMENT", status: "PLANNED", details: ["Single hairpin bend pilot", "6-month data collection", "Full cost analysis"] },
      { name: "SCALE DEPLOYMENT", status: "VISION", details: ["Target cost: ₹8,000-10,000 per bend", "Networked bends", "Solar-powered"] },
    ]
  },
  cta: {
    title: "THE ROAD IS STILL DANGEROUS. RIGHT NOW.",
    body: "Not in ten years. Not after more research. Today... What is missing is not innovation. What is missing is deployment.",
    buttons: [
      { for: "RESEARCHERS AND ACADEMICS", text: "If you can offer mentorship, lab access, or technical guidance — we are actively seeking collaboration.", cta: "Contact Us" },
      { for: "ROAD AUTHORITIES AND GOVERNMENT", text: "If you have access to a hairpin bend that needs this system — we want to pilot it.", cta: "Reach Out" },
      { for: "INVESTORS AND NGOS", text: "If you can fund a proper field-ready prototype — we have the design, the code, and the commitment.", cta: "Get In Touch" },
    ]
  },
  dashboard: {
    title: "> SYSTEM STATUS — HAIRPIN BEND SAFETY SYSTEM",
    subtitle: "> Last updated: 2025",
    statuses: [
      { item: "Innovation Stage", status: "RESEARCH & DEVELOPMENT", color: "amber" },
      { item: "System Architecture", status: "COMPLETE", color: "green" },
      { item: "Code (All 4 controllers)", status: "WRITTEN & DOCUMENTED", color: "green" },
      { item: "Hardware Build", status: "PENDING PROCUREMENT", color: "red" },
      { item: "IP Protection", status: "GUIDANCE SOUGHT", color: "amber" },
      { item: "IIT Palakkad Outreach", status: "INITIATED", color: "amber" },
      { item: "Field Deployment", status: "NOT YET STARTED", color: "red" },
      { item: "Academic Mentorship", status: "SEEKING", color: "amber" },
    ],
    footer: "> This project is actively maintained by its original innovators."
  },
  team: {
    members: [
      {
        name: "NAZAL RAHMAN C.T.",
        role: "LEAD INNOVATOR & SYSTEM ARCHITECT",
        description: "Identified the problem independently. Designed all three generations of the system. Led sensor selection, detection logic, weather adaptation architecture, distributed MCU design, power system, and all coding.",
        contact: "nazalrahman14@gmail.com"
      },
      {
        name: "ASLAH JINAN P.T.",
        role: "CO-INNOVATOR & DEVELOPMENT PARTNER",
        description: "Co-developed the 2023 and 2025 prototype generations. Contributed to physical model construction, circuit assembly, component testing, and competition presentation.",
        contact: "aslahjinan@gmail.com"
      }
    ],
    credits: "This innovation story page was developed by Nazal Rahman C.T."
  },
  footer: {
    brand: "HBSS",
    subBrand: "Hairpin Bend Safety System",
    motto: "Because the road shouldn't be a gamble.",
    contact: "nazalrahman14@gmail.com",
    location: "Pattambi, Palakkad, Kerala, India",
    copyright: "© 2025 Nazal Rahman C.T. & Aslah Jinan P.T. — Original Innovation. All Rights Reserved."
  }
};
