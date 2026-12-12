export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
};

type ProjectRecording = {
  src: string;
  caption: string;
  poster?: string;
  captionsSrc?: string;
};

export type Project = {
  slug: string;
  index: string;
  name: string;
  category: string;
  company: string;
  role: string;
  summary: string;
  context: string;
  solution: string;
  contribution: string;
  focus: readonly string[];
  features: readonly string[];
  stack: readonly string[];
  outcome: string;
  coverNote: string;
  media: {
    cover: ProjectImage | null;
    screenshots: readonly ProjectImage[];
    recording: ProjectRecording | null;
  };
};

export const projects: readonly Project[] = [
  {
    slug: "flexicut",
    index: "01",
    name: "Flexicut",
    category: "Industrial IoT / Data Visualization",
    company: "Incluetech",
    role: "Software Engineer",
    summary:
      "An industrial IoT platform for monitoring machine performance, analysing production data and reviewing factory operations.",
    context:
      "Factory teams need access to current machine activity and historical performance data. The interface must support immediate monitoring as well as longer-term analysis.",
    solution:
      "Flexicut combines live and historical machine readings in a unified dashboard, with a conversational interface for querying operational data in natural language.",
    contribution:
      "At Incluetech, I contributed to React applications and Python and Node.js services, alongside work on conversational interfaces, retrieval pipelines and AI agents.",
    focus: [
      "A React dashboard for monitoring manufacturing machines and reading real-time and historical data.",
      "Backend integration through FastAPI for operational data.",
      "A conversational interface powered by LangGraph and OpenAI.",
    ],
    features: [
      "Centralized machine monitoring",
      "Live and historical data visualization",
      "Natural-language queries for operational data",
    ],
    stack: ["React", "FastAPI", "LangGraph", "OpenAI"],
    outcome:
      "The platform provides a shared view of machine activity and production trends, with both visual analysis and natural-language access to operational data.",
    coverNote: "Machine monitoring",
    media: {
      cover: null,
      screenshots: [],
      recording: null,
    },
  },
  {
    slug: "forumias",
    index: "02",
    name: "ForumIAS",
    category: "Social Networking / Education",
    company: "Metric Tree Labs",
    role: "Frontend Developer",
    summary:
      "An offline-first community platform for UPSC aspirants, supporting discussions, shared learning and real-time communication.",
    context:
      "The platform needed to support learners across a range of devices and network conditions, with continued access to community features during intermittent connectivity.",
    solution:
      "ForumIAS combines posts, community channels and real-time messaging in a responsive web app designed for low-end devices and intermittent connectivity.",
    contribution:
      "At Metric Tree Labs, I developed and maintained React and Next.js applications, integrated APIs and WebSockets, and collaborated with design and backend teams to deliver features.",
    focus: [
      "Offline-first architecture for a community that needs to stay usable on intermittent connections.",
      "Server state and data fetching with TanStack Query.",
      "Responsive React interfaces built with shadcn/ui.",
    ],
    features: [
      "Posts and discussion threads",
      "Community channels",
      "Real-time messaging",
      "Support for low-end devices and limited connectivity",
    ],
    stack: ["React", "shadcn/ui", "TanStack Query"],
    outcome:
      "The application supports browser-based participation in discussions and community messaging, including on low-end devices and intermittent connections.",
    coverNote: "Community discussions and messaging",
    media: {
      cover: null,
      screenshots: [],
      recording: null,
    },
  },
  {
    slug: "otaxi",
    index: "03",
    name: "Otaxi",
    category: "Transportation / Taxi Booking",
    company: "Metric Tree Labs",
    role: "Frontend Developer",
    summary:
      "A web-based taxi booking platform for location selection, ride requests and trip management in Oman.",
    context:
      "Passengers need a clear path from selecting pickup and destination locations to confirming a booking and tracking its status.",
    solution:
      "Otaxi brings location search, map-based pickup and drop-off selection, booking and trip status into a single web workflow.",
    contribution:
      "At Metric Tree Labs, I developed React interfaces and API integrations in collaboration with designers and backend developers.",
    focus: [
      "Google Maps API integration for map interactions and location selection.",
      "A React booking workflow for requesting a ride and managing the trip.",
      "Responsive layouts using Ant Design and Tailwind CSS.",
    ],
    features: [
      "Location search and map-based selection",
      "Ride booking and trip management",
      "Ride status tracking",
    ],
    stack: ["React", "Ant Design", "Tailwind CSS", "Google Maps API"],
    outcome:
      "The platform brings location selection, ride booking and status tracking into a single browser-based workflow.",
    coverNote: "Ride booking and trip management",
    media: {
      cover: null,
      screenshots: [],
      recording: null,
    },
  },
];
