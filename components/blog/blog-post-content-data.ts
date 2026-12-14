import {
  Clock,
  LayoutDashboard,
  Sparkles,
  Bot,
  Users,
  Building2,
  HelpCircle,
  GraduationCap,
  HeartHandshake,
  CheckSquare,
  CalendarDays,
  Bell,
  Bus,
  BookOpen,
} from "lucide-react"

// Editorial Table of Contents (Standard Blog Navigation)
export const TABLE_OF_CONTENTS = [
  {
    num: "00",
    id: "overview",
    label: "Documentation",
    subtitle: "Overview of SchoolsOS and knowledge hub",
    icon: BookOpen,
  },
  {
    num: "01",
    id: "core-vision",
    label: "Strategic Vision",
    subtitle: "Building smarter, more connected and future-ready schools",
    icon: Sparkles,
  },
  {
    num: "02",
    id: "morning-challenge",
    label: "Connected Technology",
    subtitle: "Why modern schools need connected workflows over fragmented tools",
    icon: Clock,
  },
  {
    num: "03",
    id: "core-pillars",
    label: "Everyday Management",
    subtitle: "Attendance, timetables, assignments, dashboards, notifications & transport",
    icon: LayoutDashboard,
  },
  {
    num: "04",
    id: "sofisto-ai",
    label: "SOFISTO AI Assistant",
    subtitle: "Plain-English conversational retrieval across supported school records",
    icon: Bot,
  },
  {
    num: "05",
    id: "teacher-support",
    label: "Supporting Educators",
    subtitle: "How integrated tools relieve administrative effort for teachers and admins",
    icon: HeartHandshake,
  },
  {
    num: "06",
    id: "stakeholders",
    label: "Stakeholder Ecosystem",
    subtitle: "Connecting school leaders, administrators, teachers, parents and students",
    icon: Users,
  },
  {
    num: "07",
    id: "future-ready",
    label: "Future-Ready Schools",
    subtitle: "Evaluating technology by genuine utility and long-term learning outcomes",
    icon: GraduationCap,
  },
  {
    num: "08",
    id: "comparison",
    label: "Traditional vs SchoolsOS",
    subtitle: "A direct comparison of siloed tasks vs an integrated school ecosystem",
    icon: Building2,
  },
  {
    num: "09",
    id: "faqs",
    label: "Frequently Asked Questions",
    subtitle: "11 official questions and answers about SchoolsOS and SOFISTO",
    icon: HelpCircle,
  },
]

// 6 Visual Chapter Cards displayed on Hero Section (CommandBar-style clean card layout)
export const HERO_CHAPTER_CARDS = [
  {
    id: "core-vision",
    icon: Sparkles,
    chapterNum: "01",
    badge: "Strategic Vision",
    category: "Architecture & Vision",
    title: "Building Smarter, Connected Schools",
    description: "School For Schools aims to make everyday school operations simpler, more connected and easier for administrators, teachers, students and parents to navigate.",
    image: "/images/blog/blog_img-001.png",
    imageAlt: "SchoolsOS Strategic Vision and Connected Digital Ecosystem",
    readTime: "2 min read",
  },
  {
    id: "morning-challenge",
    icon: Clock,
    chapterNum: "02",
    badge: "Daily Reality",
    category: "Operational Challenge",
    title: "Why Modern Schools Need Connected Technology",
    description: "Digital transformation is not simply about replacing registers with screens—it is about whether technology makes the school day easier.",
    image: "/images/blog/blog_img-002.png",
    imageAlt: "A typical morning in school operations with connected technology",
    readTime: "2 min read",
  },
  {
    id: "sofisto-ai",
    icon: Bot,
    chapterNum: "03",
    badge: "Conversational AI",
    category: "SOFISTO Assistant",
    title: "How AI is Used in SchoolsOS: Meet SOFISTO",
    description: "Users can ask SOFISTO questions in plain English instead of searching through multiple screens for supported school data.",
    image: "/images/blog/blog_img-003.png",
    imageAlt: "SOFISTO AI Conversational School Assistant Interface",
    readTime: "2 min read",
  },
  {
    id: "teacher-support",
    icon: HeartHandshake,
    chapterNum: "04",
    badge: "Educator Support",
    category: "Human-Centric Tech",
    title: "Empowering Administrators and Supporting Teachers",
    description: "Technology supports teaching strengths by making routine administrative and digital tasks easier to manage.",
    image: "/images/blog/blog_img-004.png",
    imageAlt: "Educators and teachers using digital classroom technology",
    readTime: "2 min read",
  },
  {
    id: "stakeholders",
    icon: Users,
    chapterNum: "05",
    badge: "Community",
    category: "Stakeholder Ecosystem",
    title: "Connected Portals for Parents and Students",
    description: "Connecting students, parents and teachers on a single platform with access to relevant school information and updates.",
    image: "/images/blog/blog_img-005.png",
    imageAlt: "Stakeholder portal interfaces for school community",
    readTime: "2 min read",
  },
  {
    id: "future-ready",
    icon: GraduationCap,
    chapterNum: "06",
    badge: "Future-Ready",
    category: "Forward-Looking",
    title: "What Makes a School “Future-Ready”?",
    description: "Adopting useful technologies without losing sight of what education is ultimately about: students, teachers, learning and human development.",
    image: "/images/blog/blog_img-006.png",
    imageAlt: "Future-ready modern school campus with robotics and STEM learning",
    readTime: "2 min read",
  },
]

// 6 Core Pillars - 100% Real Text from PDF/Docx
export const CORE_PILLARS = [
  {
    icon: CheckSquare,
    title: "Attendance Management",
    category: "Daily Operations",
    description:
      "Attendance is one of the most regular administrative activities in any school. Digitising attendance makes records easier to maintain and easier for authorised users to access when required. It also creates a more organised flow of information than relying entirely on manual records.",
    points: [
      "Digitised daily records",
      "Organised information flow",
      "Clear view of attendance activity"
    ]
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
      "Tracked alongside attendance"
    ]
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
      "Easy for students & parents to follow"
    ]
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
      "Intuitive everyday experience"
    ]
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
      "Daily coordination across teams"
    ]
  },
  {
    icon: Bus,
    title: "Transport Management",
    category: "Commute & Logistics",
    description:
      "School management extends beyond classrooms. For institutions providing transport, related information forms an important part of daily operations. Bringing transport information into the broader school system reduces treating it as an isolated process.",
    points: [
      "Daily transport operations",
      "Integrated school ecosystem",
      "Consolidated administrative flow"
    ]
  }
]

// 11 FAQs from official School For Schools documentation
export const FAQS = [
  {
    category: "SchoolsOS Platform",
    q: "What is School For Schools?",
    a: "School For Schools is an education technology company focused on helping schools use digital technology to support school management and the wider education ecosystem. Its technology offering includes SchoolsOS, a platform designed around everyday school operations."
  },
  {
    category: "SchoolsOS Platform",
    q: "What is SchoolsOS?",
    a: "SchoolsOS is School For Schools' school management ecosystem. It brings school-related functions and information into a connected digital platform, with capabilities associated with areas such as attendance, timetables, student information, academic activity, communication and transport."
  },
  {
    category: "SchoolsOS Platform",
    q: "Is SchoolsOS a school management system?",
    a: "Yes. SchoolsOS is designed to support digital school management by bringing important operational and academic functions into one ecosystem."
  },
  {
    category: "SOFISTO AI",
    q: "Does SchoolsOS use artificial intelligence?",
    a: "Yes. SchoolsOS includes an AI chatbot called SOFISTO. The School For Schools website states that teachers and administrators can use it to ask questions in plain English about supported school information."
  },
  {
    category: "SOFISTO AI",
    q: "What is SOFISTO?",
    a: "SOFISTO is the AI chatbot built into SchoolsOS. It is designed to help teachers and administrators retrieve information more easily without having to navigate multiple screens."
  },
  {
    category: "SOFISTO AI",
    q: "What information can SOFISTO provide?",
    a: "School For Schools currently identifies student details, timetables, attendance summaries, exam marks and transport information as examples of information that SOFISTO can help users access."
  },
  {
    category: "Daily Operations",
    q: "Can School For Schools help with attendance management?",
    a: "Attendance is among the capabilities identified for the School For Schools application, alongside timetable tracking and other school-management functions."
  },
  {
    category: "Stakeholders & Safety",
    q: "Can parents and students use School For Schools?",
    a: "The School For Schools application is described as connecting students, parents and teachers through a single platform, with access to relevant school information and updates."
  },
  {
    category: "SOFISTO AI",
    q: "Why is AI useful in school management?",
    a: "AI can be useful when it reduces unnecessary administrative steps. Conversational tools, for example, can allow authorised users to ask for information naturally instead of manually searching through several screens."
  },
  {
    category: "Daily Operations",
    q: "What is a future-ready school?",
    a: "A future-ready school is one that uses technology purposefully to improve operations, support educators and prepare students for an increasingly digital world while keeping people and learning at the centre of education."
  },
  {
    category: "SchoolsOS Platform",
    q: "How can a school learn more about School For Schools?",
    a: "Schools interested in School For Schools can explore SchoolsOS to understand the platform and use the School For Schools contact channel to discuss their institution's requirements."
  }
]

// Real comparison points directly from the doc
export const COMPARISON_ROWS = [
  {
    category: "Core Approach",
    traditionalTitle: "Fragmented Activities",
    traditionalDesc: "Traditional administration often digitises individual tasks one at a time across paperwork, spreadsheets, and separate files.",
    schoolsOSTitle: "Unified Ecosystem",
    schoolsOSDesc: "Creates an integrated environment where attendance, timetables, student records, communication, and transport work within the same platform.",
  },
  {
    category: "Information Access",
    traditionalTitle: "Moving Between Applications",
    traditionalDesc: "Staff repeatedly move between physical registers, files, and disconnected tools, spending valuable time finding information instead of acting on it.",
    schoolsOSTitle: "Accessible From One Place",
    schoolsOSDesc: "Important school information is readily available in one place, allowing authorised users to access records without friction.",
  },
  {
    category: "Data Retrieval",
    traditionalTitle: "Navigating Multiple Screens",
    traditionalDesc: "Retrieving records requires opening modules, navigating menus, and manually applying filters to locate a specific record.",
    schoolsOSTitle: "SOFISTO Plain-English AI",
    schoolsOSDesc: "Users ask natural questions in plain English—such as timetable details or attendance summaries—without navigating multiple screens.",
  },
  {
    category: "Stakeholder Experience",
    traditionalTitle: "Isolated Communication",
    traditionalDesc: "Communication is delayed or fragmented when teachers, administrators, parents, and students use separate, disconnected channels.",
    schoolsOSTitle: "Connected Community",
    schoolsOSDesc: "Brings students, parents, and teachers together on a single platform with dedicated dashboards suited to each role's responsibilities.",
  },
  {
    category: "Technology Purpose",
    traditionalTitle: "Extra Administrative Complexity",
    traditionalDesc: "Technology becomes another layer of complexity when teachers and administrators are required to become technical specialists.",
    schoolsOSTitle: "Practical Everyday Tools",
    schoolsOSDesc: "Technology solves problems before creating possibilities, supporting people and helping the school manage operations better.",
  },
]
