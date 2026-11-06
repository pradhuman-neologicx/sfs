import {
  Sparkles,
  Clock,
  Bot,
  HeartHandshake,
  Users,
  GraduationCap,
  LayoutDashboard,
  Building2,
  HelpCircle,
  CheckSquare,
  CalendarDays,
  BookOpen,
  Bell,
  Bus,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"

export interface ChapterItem {
  id: string
  slug: string
  aliases?: string[]
  chapterNum: string
  category: string
  badge: string
  title: string
  longTitle: string
  subtitle: string
  description: string
  image: string
  imageAlt: string
  readTime: string
  icon: LucideIcon
}

export interface CorePillarItem {
  icon: LucideIcon
  title: string
  category: string
  description: string
  points: string[]
}

export interface ComparisonRow {
  category: string
  traditionalTitle: string
  traditionalDesc: string
  schoolsOSTitle: string
  schoolsOSDesc: string
}

export interface FaqItem {
  category: string
  q: string
  a: string
}

export const CHAPTERS: ChapterItem[] = [
  {
    id: "core-vision",
    slug: "building-smarter-connected-schools",
    aliases: ["core-vision"],
    chapterNum: "01",
    category: "ARCHITECTURE & VISION",
    badge: "Strategic Vision",
    title: "Building Smarter, Connected Schools",
    longTitle: "Building Smarter, More Connected and Future-Ready Schools",
    subtitle:
      "Connecting school leadership, teachers, and digital infrastructure into a cohesive campus ecosystem.",
    description:
      "School For Schools aims to make everyday school operations simpler, more connected and easier for administrators, teachers, students and parents to navigate.",
    image: "/images/blog/blog_img-001.png",
    imageAlt: "SchoolsOS Strategic Vision and Connected Digital Ecosystem",
    readTime: "2 min read",
    icon: Sparkles,
  },
  {
    id: "morning-challenge",
    slug: "morning-reality-school-management",
    aliases: ["morning-challenge", "connected-technology"],
    chapterNum: "02",
    category: "OPERATIONAL CHALLENGE",
    badge: "Daily Reality",
    title: "The Morning Reality in School Management",
    longTitle: "Why Do Modern Schools Need Connected Technology?",
    subtitle:
      "Overcoming the friction of paper rosters, scattered spreadsheets, and disconnected school software.",
    description:
      "Digital transformation is not simply about replacing registers with screens—it is about whether technology makes the school day easier.",
    image: "/images/blog/blog_img-002.png",
    imageAlt: "A typical morning in school operations with connected technology",
    readTime: "2 min read",
    icon: Clock,
  },
  {
    id: "sofisto-ai",
    slug: "plain-english-retrieval-sofisto-ai",
    aliases: ["sofisto-ai"],
    chapterNum: "03",
    category: "SOFISTO ASSISTANT",
    badge: "Conversational AI",
    title: "Plain-English Retrieval with SOFISTO AI",
    longTitle: "How is AI Used in SchoolsOS? Meet SOFISTO",
    subtitle:
      "Ask questions in conversational natural language to retrieve attendance, timetables, and student details.",
    description:
      "Users can ask SOFISTO questions in plain English instead of searching through multiple screens for supported school data.",
    image: "/images/blog/blog_img-003.png",
    imageAlt: "SOFISTO AI Conversational School Assistant Interface",
    readTime: "2 min read",
    icon: Bot,
  },
  {
    id: "teacher-support",
    slug: "empowering-administrators-supporting-teachers",
    aliases: ["teacher-support", "supporting-educators"],
    chapterNum: "04",
    category: "HUMAN-CENTRIC TECH",
    badge: "Educator Support",
    title: "Empowering Administrators & Supporting Teachers",
    longTitle: "Empowering Administrators and Supporting Teachers",
    subtitle:
      "Automating routine paperwork so educators can focus their energy on human empathy, mentorship, and teaching.",
    description:
      "Technology supports teaching strengths by making routine administrative and digital tasks easier to manage.",
    image: "/images/blog/blog_img-004.png",
    imageAlt: "Educators and teachers using digital classroom technology",
    readTime: "2 min read",
    icon: HeartHandshake,
  },
  {
    id: "stakeholders",
    slug: "connected-portals-school-community",
    aliases: ["stakeholders", "connected-portals"],
    chapterNum: "05",
    category: "STAKEHOLDER ECOSYSTEM",
    badge: "Community",
    title: "Connected Portals for the Entire School Community",
    longTitle: "Who is School For Schools For? Every Stakeholder",
    subtitle:
      "Dedicated, secure mobile and web experiences designed for school leaders, teachers, students, and parents.",
    description:
      "Connecting students, parents and teachers on a single platform with access to relevant school information and updates.",
    image: "/images/blog/blog_img-005.png",
    imageAlt: "Stakeholder portal interfaces for school community",
    readTime: "2 min read",
    icon: Users,
  },
  {
    id: "future-ready",
    slug: "what-makes-a-school-future-ready",
    aliases: ["future-ready"],
    chapterNum: "06",
    category: "FORWARD-LOOKING",
    badge: "Future-Ready",
    title: "What Truly Makes a School 'Future-Ready'?",
    longTitle: "What Makes a School \"Future-Ready\"?",
    subtitle:
      "Evaluating educational technology by real utility and long-term learning outcomes rather than superficial novelty.",
    description:
      "Adopting useful technologies without losing sight of what education is ultimately about: students, teachers, learning and human development.",
    image: "/images/blog/blog_img-006.png",
    imageAlt: "Future-ready modern school campus with robotics and STEM learning",
    readTime: "2 min read",
    icon: GraduationCap,
  },
]

export const CORE_PILLARS: CorePillarItem[] = [
  {
    icon: CheckSquare,
    title: "Attendance Management",
    category: "Daily Operations",
    description:
      "Attendance is one of the most regular administrative activities in any school. Digitising attendance makes records easier to maintain and easier for authorised users to access when required. It also creates a more organised flow of information than relying entirely on manual records.",
    points: [
      "Digitised daily records",
      "Organised information flow",
      "Clear view of attendance activity",
    ],
  },
  {
    icon: CalendarDays,
    title: "Timetable Access",
    category: "Academic Planning",
    description:
      "A timetable affects almost every part of the academic day. Easy access to timetable information helps teachers understand what is scheduled without depending on printed copies or searching through separate records.",
    points: [
      "Readily available schedules",
      "Zero printed copy dependency",
      "Tracked alongside attendance",
    ],
  },
  {
    icon: BookOpen,
    title: "Homework and Assignments",
    category: "Curriculum Continuity",
    description:
      "Learning does not stop when a lesson ends. Making homework and assignment information accessible digitally helps maintain continuity between classroom teaching and work that students complete outside the classroom.",
    points: [
      "Classroom-to-home continuity",
      "Structured academic channel",
      "Easy for students & parents to follow",
    ],
  },
  {
    icon: LayoutDashboard,
    title: "Student and Teacher Dashboards",
    category: "Role Intelligence",
    description:
      "Different people within a school need different information. A teacher does not necessarily need the same view as a student, and an administrator may need access to information that is irrelevant to a parent. Dashboards create experiences suited to each user.",
    points: [
      "Role-tailored interfaces",
      "Relevant user-specific view",
      "Intuitive everyday experience",
    ],
  },
  {
    icon: Bell,
    title: "School Notifications and Updates",
    category: "Unified Communication",
    description:
      "Important information loses its value when it reaches people too late. Digital notifications help schools communicate updates in an organised manner and give users a central place to check relevant information in busy school environments.",
    points: [
      "Timely communication",
      "Centralised announcements",
      "Daily coordination across teams",
    ],
  },
  {
    icon: Bus,
    title: "Transport and Fleet Management",
    category: "Safety & Logistics",
    description:
      "For schools that operate buses or transport arrangements, keeping information organised is essential for safety, coordination and parent reassurance. Managing transport digitally allows for clearer tracking of routes and operations.",
    points: [
      "Structured transport records",
      "Clearer route & timing coordination",
      "Parent reassurance & student safety",
    ],
  },
]

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    category: "Core Approach",
    traditionalTitle: "Fragmented Activities",
    traditionalDesc:
      "Traditional administration often digitises individual tasks one at a time across paperwork, spreadsheets, and separate files.",
    schoolsOSTitle: "Unified Ecosystem",
    schoolsOSDesc:
      "Creates an integrated environment where attendance, timetables, student records, communication, and transport work within the same platform.",
  },
  {
    category: "Information Access",
    traditionalTitle: "Moving Between Applications",
    traditionalDesc:
      "Staff repeatedly move between physical registers, files, and disconnected tools, spending valuable time finding information instead of acting on it.",
    schoolsOSTitle: "Accessible From One Place",
    schoolsOSDesc:
      "Important school information is readily available in one place, allowing authorised users to access records without friction.",
  },
  {
    category: "Data Retrieval",
    traditionalTitle: "Navigating Multiple Screens",
    traditionalDesc:
      "Retrieving records requires opening modules, navigating menus, and manually applying filters to locate a specific record.",
    schoolsOSTitle: "SOFISTO Plain-English AI",
    schoolsOSDesc:
      "Users ask natural questions in plain English—such as timetable details or attendance summaries—without navigating multiple screens.",
  },
  {
    category: "Stakeholder Experience",
    traditionalTitle: "Isolated Communication",
    traditionalDesc:
      "Communication is delayed or fragmented when teachers, administrators, parents, and students use separate, disconnected channels.",
    schoolsOSTitle: "Connected Community",
    schoolsOSDesc:
      "Brings students, parents, and teachers together on a single platform with dedicated dashboards suited to each role's responsibilities.",
  },
  {
    category: "Technology Purpose",
    traditionalTitle: "Extra Administrative Complexity",
    traditionalDesc:
      "Technology becomes another layer of complexity when teachers and administrators are required to become technical specialists.",
    schoolsOSTitle: "Practical Everyday Tools",
    schoolsOSDesc:
      "Technology solves problems before creating possibilities, supporting people and helping the school manage operations better.",
  },
]

export const FAQS: FaqItem[] = [
  {
    category: "Company & Vision",
    q: "What is School For Schools?",
    a: "School For Schools is an education technology company that provides digital systems designed to help schools integrate technology and learning into everyday education.",
  },
  {
    category: "SchoolsOS Platform",
    q: "What is SchoolsOS?",
    a: "SchoolsOS is School For Schools' school management ecosystem. It brings school-related functions and information into a connected digital platform, covering attendance, timetables, student information, academic activity, communication and transport management.",
  },
  {
    category: "SOFISTO AI",
    q: "What is SOFISTO?",
    a: "SOFISTO is a built-in AI chatbot within SchoolsOS designed to help users retrieve school-related information in plain English without having to navigate through multiple screens.",
  },
  {
    category: "SOFISTO AI",
    q: "What information can SOFISTO help users access?",
    a: "School For Schools identifies student details, timetables, attendance summaries, exam marks and transport information as examples of information the chatbot can help users access.",
  },
  {
    category: "Educators",
    q: "How does School For Schools support teachers?",
    a: "By bringing attendance, timetables, homework and student information into an organised system, School For Schools aims to reduce the time teachers spend on routine administrative tasks.",
  },
  {
    category: "Platform Architecture",
    q: "Does School For Schools replace existing staff?",
    a: "No. The system is designed to support school staff, not replace them. Its purpose is to make administrative tasks more manageable so educators and administrators can focus on their core responsibilities.",
  },
  {
    category: "Daily Operations",
    q: "Can School For Schools help with attendance management?",
    a: "Attendance is among the capabilities identified for the School For Schools application, alongside timetable tracking and other school-management functions.",
  },
  {
    category: "Stakeholders & Safety",
    q: "Can parents and students use School For Schools?",
    a: "The School For Schools application is described as connecting students, parents and teachers through a single platform, with access to relevant school information and updates.",
  },
  {
    category: "SOFISTO AI",
    q: "Why is AI useful in school management?",
    a: "AI can be useful when it reduces unnecessary administrative steps. Conversational tools, for example, can allow authorised users to ask for information naturally instead of manually searching through several screens.",
  },
  {
    category: "Daily Operations",
    q: "What is a future-ready school?",
    a: "A future-ready school is one that uses technology purposefully to improve operations, support educators and prepare students for an increasingly digital world while keeping people and learning at the centre of education.",
  },
  {
    category: "SchoolsOS Platform",
    q: "How can a school learn more about School For Schools?",
    a: "Schools interested in School For Schools can explore SchoolsOS to understand the platform and use the School For Schools contact channel to discuss their institution's requirements.",
  },
]

// Helper function to find chapter by slug or ID or alias
export function findChapterBySlug(slug: string): ChapterItem | undefined {
  const normalized = slug.toLowerCase().trim()
  return CHAPTERS.find(
    (c) =>
      c.slug.toLowerCase() === normalized ||
      c.id.toLowerCase() === normalized ||
      c.aliases?.some((a) => a.toLowerCase() === normalized)
  )
}

