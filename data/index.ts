export const contactEmail = "owais.develops@gmail.com";

export const githubUser = "owaisazmal";

export const resumeUrl =
  "https://drive.google.com/file/d/19yzUOhVN_0vrONpniMMmz_nodC3Xu_ON/view?usp=sharing";

// Update these by hand
export const betaSeats = { taken: 12, total: 40 };

const mailto = (subject: string) =>
  `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`;

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Experience", link: "#workExperience" },
  { name: "Projects", link: "#projects" },
  { name: "Contact", link: "#contact" },
];

export const aboutIntro =
  "With each project, I focus on delivering excellence, combining technical expertise with a passion for design.";

export const offers = [
  {
    id: 1,
    window: "build_request.app",
    title: "Want me to build something?",
    body: "Anything at all. Yes, even that app you're currently paying a monthly subscription for. Pitch me the idea, and if I like it, I'll build it and publish it for free. No paywall, no \"Pro\" tier, no \"your free trial has ended\" pop-ups.",
    finePrint: "Fine print: I have to actually like it. Good ideas are the only currency accepted.",
    cta: "Pitch me an idea",
    href: mailto("I have an app idea for you"),
  },
  {
    id: 2,
    window: "beta_tests.log",
    title: "Want to beta test what I'm building?",
    body: "Get my apps before everyone else does. Tap every button, break things on purpose, and tell me what went wrong. Every bug report gets read, appreciated, and fixed (usually in that order).",
    cta: "Join the beta",
    href: mailto("Sign me up for the beta"),
  },
];

export type Project = {
  id: number;
  title: string;
  des: string;
  img: string;
  iconLists: string[];
  link: string;
  kind: string;
  repo?: string;
  icon?: string;
  stamp?: string;
  highlights?: string[];
};

export const techLabels: Record<string, string> = {
  re: "React Native",
  ts: "TypeScript",
  expo: "Expo",
  swift: "Swift",
  firebase: "Firebase",
  kotlin: "Kotlin",
  xcode: "Xcode",
  apple: "iOS",
  "html-5": "HTML5",
  "css-3": "CSS3",
  js: "JavaScript",
  tensorflow: "TensorFlow.js",
  "face-detection": "face-api.js",
  chart: "SwiftUICharts",
  api: "REST API",
  git: "Git",
};

export const techLabel = (icon: string) => {
  const key = icon.replace("./", "").replace(".svg", "").replace("-svgrepo-com", "");
  return techLabels[key] ?? key;
};

// Make changes here for projects

export const projects: Project[] = [
  {
    id: 7,
    title: "OwlLuna - Handwritten Notes",
    des: "A free notebook for iPad, iPhone and Mac. Write with Apple Pencil, mark up PDFs and turn your notes into flashcards.",
    img: "./OwlLuna.png",
    iconLists: ["./swift.svg", "./xcode.svg", "./apple.svg"],
    link: "https://github.com/owaisazmal/OwlLuna",
    kind: "iOS + iPadOS + macOS app",
    repo: "owaisazmal/OwlLuna",
    icon: "./owlluna-icon.png",
    highlights: ["Handwriting search", "Audio playback synced with your writing", "Optional iCloud sync"],
  },
  {
    id: 1,
    title: "Rin - Monthly Planning",
    des: "A monthly planner with a radial habit tracker, home screen widgets and encrypted backups, built for iOS and Android.",
    img: "./Rin.png",
    iconLists: ["./re.svg", "./ts.svg", "./expo.svg", "./swift.svg", "./firebase.svg"],
    link: "https://github.com/owaisazmal/Rin",
    kind: "iOS + Android app",
    repo: "owaisazmal/Rin",
    icon: "./rin-icon.png",
    highlights: ["Radial habit tracker", "Home screen widgets", "Encrypted backups"],
  },
  {
    id: 2,
    title: "Kitefold - File Converter",
    des: "A free, fast, 100% on-device image and PDF converter for iOS and Android. No uploads, no account, no paywall.",
    img: "./Kitefold.png",
    iconLists: ["./re.svg", "./ts.svg", "./expo.svg", "./swift.svg", "./kotlin.svg"],
    link: "https://github.com/owaisazmal/PDF-Editor",
    kind: "iOS + Android app",
    repo: "owaisazmal/PDF-Editor",
    icon: "./kitefold-icon.png",
    highlights: ["Image and PDF conversion, fully on-device", "No uploads, no account, no paywall"],
  },
  {
    id: 3,
    title: "Swift Scribe - Notes App",
    des: "A sleek, powerful, and intuitive text editor designed to elevate your writing experience.",
    img: "./Scribe.png",
    iconLists: ["./swift.svg", "./xcode.svg", "./apple.svg"],
    link: "https://github.com/owaisazmal/Swift-Scribe",
    kind: "iOS app",
    repo: "owaisazmal/Swift-Scribe",
  },
];

export const moreProjects: Project[] = [
  {
    id: 4,
    title: "Emotion Detector - Live",
    des: "This is a web application that detects faces in real-time using the face-api.js library.",
    img: "./FaceDet.png",
    iconLists: ["./html-5-svgrepo-com.svg", "./css-3-svgrepo-com.svg", "./js-svgrepo-com.svg", "./tensorflow.svg", "./face-detection.svg"],
    link: "https://owaisazmal.github.io/Face-Detection/",
    kind: "Web app",
    repo: "owaisazmal/Face-Detection",
    highlights: ["Real-time face detection in the browser", "Built on face-api.js and TensorFlow.js"],
  },
  {
    id: 5,
    title: "Expense Tracker",
    des: "An app built with SwiftUI and SwiftUICharts, designed to help users track expenses and visualize spending habits.",
    img: "./ExpTrkr.png",
    iconLists: ["./swift.svg", "./xcode.svg", "./chart.svg", "./api.svg", "./git.svg"],
    link: "https://github.com/owaisazmal/ExpenseTracker",
    kind: "iOS app",
    repo: "owaisazmal/ExpenseTracker",
    highlights: ["SwiftUI with SwiftUICharts", "Visualizes spending habits"],
  },
  {
    id: 6,
    title: "Weather Util",
    des: "This app demonstrates the use of SwiftUI to create a weather information interface. It provides a list of daily weather forecasts.",
    img: "./Weather.png",
    iconLists: ["./swift.svg", "./xcode.svg", "./apple.svg"],
    link: "https://github.com/owaisazmal/WeatherUtil",
    kind: "iOS app",
    repo: "owaisazmal/WeatherUtil",
    highlights: ["SwiftUI interface", "Daily forecast list"],
  },
];

export type WorkPhoto = {
  src: string;
  width: number;
  height: number;
  caption: string;
  alt: string;
  position?: string;
  showFull?: boolean;
};

export type Job = {
  id: string;
  track: "Robotics" | "iOS";
  org: string;
  role: string;
  date: string;
  highlights: { lead: string; detail: string }[];
  tools: string[];
  photos: WorkPhoto[];
};

export const workExperience: Job[] = [
  {
    id: "hidonix-robotics",
    track: "Robotics",
    org: "Hidonix",
    role: "Robotics Developer",
    date: "Aug 2025 – Present",
    highlights: [
      {
        lead: "Helped build Hido I and Hido II",
        detail: "and enabled both rovers to navigate autonomously in simulation and on real hardware.",
      },
      {
        lead: "Used ROS 2 (Robot Operating System 2)",
        detail: "to send motion commands from the navigation software to each rover’s drive controls.",
      },
      {
        lead: "Set up Hido II in Gazebo",
        detail: "to test navigation commands on a virtual model of the rover before running them on hardware.",
      },
      {
        lead: "Configured the NVIDIA Jetson",
        detail: "as Hido II’s onboard computer so the rover could run its robotics software locally.",
      },
    ],
    tools: ["ROS 2", "Gazebo", "NVIDIA Jetson"],
    photos: [
      {
        src: "./experience/hido-i.webp",
        width: 861,
        height: 559,
        caption: "Hido I · Design",
        alt: "Hido I with six wheels, an articulated arm and a sensor on top",
      },
      {
        src: "./experience/hidonix-rover.webp",
        width: 480,
        height: 639,
        caption: "Hido I · Office",
        alt: "Hido I with its arm raised beneath the Hidonix sign in the office",
        showFull: true,
      },
      {
        src: "./experience/hidonix-team.webp",
        width: 1500,
        height: 1125,
        caption: "Hido II · Team",
        alt: "The Hidonix team with three rovers in the lab",
        position: "50% 82%",
      },
      {
        src: "./experience/hidonix-booth.webp",
        width: 800,
        height: 533,
        caption: "Hido II · Expo",
        alt: "The Hidonix team gathered around Hido II at the exhibition booth",
      },
      {
        src: "./experience/hidonix-lab.webp",
        width: 901,
        height: 1600,
        caption: "Hido II · Lab",
        alt: "A rover with a white articulated arm and a sensor on its chassis beside two 3D printers",
        showFull: true,
      },
    ],
  },
  {
    id: "hidonix-ios",
    track: "iOS",
    org: "Hidonix",
    role: "iOS & React Native Developer",
    date: "Aug 2025 – Present",
    highlights: [
      {
        lead: "Built Hido’s iPad control app",
        detail: "so operators can drive the rover manually from an iPad.",
      },
      {
        lead: "Implemented the communication bridge",
        detail: "that relays driving commands from the iPad interface to Hido’s control software.",
      },
      {
        lead: "Develop apps for ION in React Native",
        detail: "and build native iOS features in Swift, working with designers to adapt layouts to different screen sizes.",
      },
      {
        lead: "Integrate REST APIs",
        detail: "so the mobile apps can exchange data with backend services through HTTP requests and responses.",
      },
      {
        lead: "Lead sprint planning and code reviews",
        detail: "for new features, tune app performance and manage releases and updates.",
      },
    ],
    tools: ["Swift", "React Native", "REST APIs"],
    photos: [
      {
        src: "./experience/hidonix-demo.webp",
        width: 1125,
        height: 1500,
        caption: "Hido II · App demo",
        alt: "Two presenters demonstrating the Hido controls on a large screen",
        position: "50% 43%",
      },
    ],
  },
  {
    id: "csun-igv",
    track: "Robotics",
    org: "CSUN · Project IGV",
    role: "Research Assistant",
    date: "Aug 2024 – May 2025",
    highlights: [
      {
        lead: "Wrote vehicle control software",
        detail: "in ROS 1 (Robot Operating System) for CSUN’s autonomous Intelligent Ground Vehicle.",
      },
      {
        lead: "Contributed to object detection algorithms",
        detail: "that identified obstacles in the vehicle’s path during autonomous runs.",
      },
      {
        lead: "Helped implement obstacle avoidance",
        detail: "by using those detections to guide steering decisions and route the vehicle around obstacles.",
      },
    ],
    tools: ["ROS 1", "Object detection", "Obstacle avoidance"],
    photos: [
      {
        src: "./experience/igv-lab.webp",
        width: 800,
        height: 533,
        caption: "CSUN · IGV lab",
        alt: "The CSUN team standing behind their Intelligent Ground Vehicle in the engineering lab",
      },
      {
        src: "./experience/igv-showcase.webp",
        width: 1320,
        height: 1477,
        caption: "IGV · Showcase",
        alt: "The IGV team with their vehicle and design poster at the CSUN engineering showcase",
        position: "50% 36%",
      },
    ],
  },
  {
    id: "csun-ios",
    track: "iOS",
    org: "CSU Northridge",
    role: "Part-time iOS Developer",
    date: "Sep 2022 – Aug 2025",
    highlights: [
      {
        lead: "Developed and maintained iOS apps in Swift",
        detail: "by adding interactive features and updating existing screens.",
      },
      {
        lead: "Built UIKit interfaces in Interface Builder",
        detail: "using Xcode’s visual editor to lay out controls and connect them to Swift code.",
      },
      {
        lead: "Created SwiftUI views",
        detail: "that update automatically when the app’s data changes, keeping the interface in sync with app state.",
      },
      {
        lead: "Helped write deployment notes and user guides",
        detail: "covering how to install the apps and use their features.",
      },
    ],
    tools: ["Swift", "UIKit", "Interface Builder", "SwiftUI"],
    photos: [],
  },
];

export const socialMedia = [
  {
    id: 1,
    name: "GitHub",
    link: "https://github.com/owaisazmal",
  },
  {
    id: 3,
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/owais-khan-266492222/",
  },
  {
    id: 4,
    name: "LeetCode",
    link: "https://leetcode.com/u/owaisazmal/",
  },
];
