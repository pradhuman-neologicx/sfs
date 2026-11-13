export interface FooterDetailSubItem {
  title: string
  description?: string
  steps?: string[]
  points?: string[]
  tags?: string[]
  outro?: string
}

export interface FooterDetailSection {
  id: string
  title: string
  category: string
  badge?: string
  summary?: string
  iconName: string
  subItems?: FooterDetailSubItem[]
  blocks?: any[]
  fullText?: string
}

export const FOOTER_DETAIL_SECTIONS: FooterDetailSection[] = [
  {
    id: "overview",
    title: "SchoolsOS: School ERP Software for Everyday School Operations",
    category: "Platform Overview",
    badge: "25 Functions",
    summary: "SchoolsOS is a unified school ERP software and school management platform designed to bring academic, administrative and operational activities together within one connected digital environment.",
    iconName: "Layers",
    subItems: [
      {
        title: "Unified School Ecosystem",
        description: "From student management and student attendance management to curriculum management, assignment management, examination management, school communication, payroll management, transport management and school administration, SchoolsOS provides different users with access to the tools relevant to their responsibilities.",
        points: [
          "Supports teachers, students, parents, administrators, accounts teams and transport teams.",
          "Accessible through both desktop and mobile interfaces with seamless sync.",
          "Modules and actions available according to assigned roles and permissions."
        ]
      },
      {
        title: "Core Operational Functions & Modules",
        description: "SchoolsOS includes 25 essential operational functions that bring important school workflows together within one connected school ERP system:",
        tags: [
          "Student Management", "HR Management", "Timetable Management",
          "Curriculum Management", "Assignment Management", "Course Progress",
          "Examination Management", "Communications", "Study Room",
          "Library Management", "Payroll Management", "Finance Management",
          "Fee Management", "Transport Management", "Inventory Management",
          "Estate Management", "Events & Calendars", "School Gallery",
          "Approvals", "Reports", "Visitor Management", "School Settings",
          "System Users & Roles", "Login Analytics", "Dashboard"
        ]
      }
    ]
  },
  {
    id: "rbac",
    title: "Role-Based Access Control (RBAC) in SchoolsOS School ERP",
    category: "Access Governance",
    badge: "Security",
    summary: "SchoolsOS uses Role-Based Access Control (RBAC) within its school ERP system to help ensure that users can access only the modules, information and actions permitted for their assigned role.",
    iconName: "ShieldCheck",
    subItems: [
      {
        title: "Role-Based Visibility",
        description: "Modules and features are displayed according to the user's assigned role and authorised access. Access can be managed through predefined roles, permission matrices and privilege hierarchies."
      },
      {
        title: "Scope-Based Access Control",
        description: "Access can be managed at different organizational levels, allowing information access to be aligned with the scope of a user's responsibilities:",
        points: [
          "Personal: Individual staff and student personal data.",
          "Class: Specific class and section assigned to a teacher.",
          "Department: Academic departments and operational administrative units.",
          "School-wide: Comprehensive institution-wide visibility for leadership."
        ]
      },
      {
        title: "Least Privilege & Hierarchical Permission Inheritance",
        points: [
          "Least Privilege: Users receive only the permissions required to perform their assigned tasks.",
          "Hierarchical Permission Inheritance: Higher-level roles can inherit permissions from lower-level roles while receiving additional privileges where required."
        ]
      },
      {
        title: "Security, Compliance, Audit & Accountability",
        points: [
          "Security & Compliance: Unauthorised operations are prevented through controlled access and permission validation.",
          "Audit & Accountability: Critical actions can be associated with user details, timestamps and change history to support traceability."
        ]
      },
      {
        title: "Centralised User Administration",
        description: "Users, roles and permissions can be managed centrally across different SchoolsOS modules. Supported permission types include:",
        tags: [
          "View", "Create", "Update", "Delete",
          "Search & Filter", "Download / Export", "Approve / Reject", "Configure"
        ]
      }
    ]
  },
  {
    id: "teacher-workflows",
    title: "SchoolsOS School ERP for Class Teachers",
    category: "Academic Staff",
    badge: "Daily Routines",
    summary: "Class Teachers can access academic and administrative tools relevant to their day-to-day responsibilities including attendance, leave requests, and timetables.",
    iconName: "UserCheck",
    subItems: [
      {
        title: "Class Teacher Dashboard & Navigation",
        points: [
          "Navigation Sidebar: Provides access to the main modules available to the user.",
          "Quick Actions: Shortcut icons provide faster access to frequently used modules.",
          "Student Birthdays: Teachers can view today's and upcoming student birthdays.",
          "Upcoming Events: Upcoming school events and holidays can also be accessed from the dashboard."
        ],
        tags: [
          "Dashboard", "HR Management", "Attendance", "Timetable",
          "Student Management", "Approvals", "Assignments", "Curriculum Management",
          "Course Progress", "Communications", "Study Room", "Library Management",
          "Payroll Management", "School Gallery", "Events & Calendars", "Estate Management",
          "Transport Management", "Examination Management", "Reports"
        ]
      },
      {
        title: "Employee Leave Management: How to Create a Leave Request",
        description: "Authorised users can create, view and manage leave requests through the Leave Request workflow (11 steps):",
        steps: [
          "Open HR Management: Navigate to the HR Management module.",
          "Open Leave Request: Select Leave Request to access leave records and request history.",
          "Select Leave Status: Choose relevant status (In Station or Out Station).",
          "Select Leave Duration: Choose whether the leave is for Full Day, First Half, or Second Half.",
          "Select Leave Type: Select the appropriate leave type from the available options.",
          "Select Alternative Bus Incharge: Where the user is also responsible as a Bus Incharge, select an alternative Bus Incharge where applicable.",
          "Add the Reason: Enter the reason for requesting leave.",
          "Add an Attachment: Attach a relevant supporting document if required.",
          "Submit the Leave Request: Complete the required information and submit the request.",
          "View Leave Details: Open an existing leave request to review its information.",
          "Delete a Leave Request Where Permitted: Where permissions allow, delete a leave request by providing the required reason."
        ]
      },
      {
        title: "Employee Attendance Management — How to View and Mark Personal Attendance",
        description: "View personal attendance records and summaries through the My Attendance section (6 steps):",
        steps: [
          "Open My Attendance.",
          "Use the Check-in slider to mark attendance.",
          "Use the Check-out slider when required.",
          "View personal attendance information.",
          "Where available, use the Slide to Update option to update attendance.",
          "Open the attendance record to view complete attendance details."
        ]
      },
      {
        title: "School Timetable Management — How to View Your Timetable",
        description: "Access weekly and daily schedule allocations (3 steps):",
        steps: [
          "Open Timetable.",
          "Navigate to the required timetable view.",
          "View the timetable assigned to you (on mobile, filter according to selected date)."
        ]
      }
    ]
  },
  {
    id: "student-management",
    title: "Student Management System in SchoolsOS",
    category: "Student Records",
    badge: "Profiles & Leaves",
    summary: "Provides authorised users with structured access to student information, student profiles, class and section details, and attendance-related records.",
    iconName: "GraduationCap",
    subItems: [
      {
        title: "Student Information & Cards",
        description: "The Student List displays enrolled students with relevant class information. Student cards include details such as Student Name, Photograph, Class, and Section.",
        tags: ["Student List", "Student Cards", "Student Profiles", "Attendance", "Class & Section Access", "Student Details"]
      },
      {
        title: "How to View Student Details (8 Steps)",
        steps: [
          "Open Student Details.",
          "View the available classes and sections.",
          "Select the required class.",
          "Select the required section.",
          "Review the student strength for the selected class and section.",
          "Open the student list.",
          "Select an individual student.",
          "View the student's available profile information according to your assigned access."
        ]
      },
      {
        title: "Student Attendance Management — How to Mark Student Attendance (7 Steps)",
        steps: [
          "Open Mark Attendance.",
          "View the available class summary.",
          "Select the required class.",
          "Select the relevant section.",
          "View students belonging to the selected class and section.",
          "Mark student attendance.",
          "Download the attendance report where the option is available."
        ]
      },
      {
        title: "School Leave Approval Management — How to Review a Student Leave Request (10 Steps)",
        description: "Review and manage student leave requests containing Student Name, Leave Dates, Leave Type, Reason, Status, and Attachments:",
        steps: [
          "Open Approvals.",
          "Select Student Leave.",
          "Open the required leave request.",
          "Review the student's information.",
          "Check the leave dates.",
          "Review the leave type.",
          "Read the reason provided.",
          "Open or download an attachment where available.",
          "Review the current status.",
          "Approve or reject the request where authorised."
        ]
      }
    ]
  },
  {
    id: "academics",
    title: "Assignment & Curriculum Management Systems",
    category: "Academics",
    badge: "Curriculum Tracking",
    summary: "Allows authorised teachers to create, manage, review and evaluate student assignments, lesson plans, teacher diaries, and course completion progress.",
    iconName: "BookOpen",
    subItems: [
      {
        title: "How to Create an Assignment (11 Steps)",
        steps: [
          "Open Assignment.",
          "Select Create Assignment.",
          "Select the class.",
          "Select the section.",
          "Select the students for whom the assignment is being created.",
          "Select the subject.",
          "Select the assignment type.",
          "Add the submission date.",
          "Enter the assignment description.",
          "Add an attachment where required.",
          "Complete the assignment creation process."
        ]
      },
      {
        title: "How to Review and Evaluate Assignments (8 Steps)",
        description: "Inspect student submissions and apply evaluation states:",
        steps: [
          "Open the Assignment list.",
          "Locate the required assignment.",
          "Use the available option to View or Edit the assignment.",
          "Open student submissions.",
          "Review the submitted work.",
          "Use the available evaluation status: Checked, Unchecked, or Seen.",
          "Add remarks where required.",
          "Download assignment records where the option is available."
        ]
      },
      {
        title: "Lesson Plan Management — How to View a Lesson Plan (6 Steps)",
        steps: [
          "Open Curriculum Management.",
          "Open Lesson Plan.",
          "Select the required class.",
          "Select the subject.",
          "Select the month.",
          "View the available lesson plans for the selected criteria."
        ]
      },
      {
        title: "Teacher Diary Management — How to Create a Teacher's Diary Entry (15 Steps)",
        steps: [
          "Open Curriculum Management.",
          "Select Teacher's Diary.",
          "Choose the option to create a new entry.",
          "Select the class.",
          "Select the section.",
          "Select the subject.",
          "Select the lesson name.",
          "Enter the number of periods.",
          "Enable or disable the notebook collected option where applicable.",
          "Enter notebook collection details.",
          "Enter the notebook return date where applicable.",
          "Select the topics covered.",
          "Select the module covered.",
          "Choose whether homework was given.",
          "Complete the Teacher's Diary entry (existing records can also be viewed and edited)."
        ]
      },
      {
        title: "Academic Course Progress Tracking — How to View Course Progress (8 Steps)",
        steps: [
          "Open Course Progress.",
          "Select the class.",
          "Select the section.",
          "Select the subject.",
          "Select Next.",
          "Review the curriculum data.",
          "View topic completion percentages.",
          "Review the chapter status (Complete, In Progress, Pending)."
        ]
      }
    ]
  },
  {
    id: "communication",
    title: "School Communication System, Study Room & Library",
    category: "Communication & Learning",
    badge: "Engagement",
    summary: "Brings circulars, inbox, sent messages, message composition, polls, downloadable study materials, and book cataloging together.",
    iconName: "MessageSquare",
    subItems: [
      {
        title: "How to View a Circular (5 Steps)",
        steps: [
          "Open Communications.",
          "Open the Circular section.",
          "View published circulars.",
          "Select the required circular.",
          "View its details and available attachments."
        ]
      },
      {
        title: "How to View and Reply to Messages (6 Steps)",
        steps: [
          "Open Messages.",
          "Open Inbox.",
          "Select the required message.",
          "View the received message.",
          "Reply where the available permissions allow it.",
          "Open Sent to review previously sent messages."
        ]
      },
      {
        title: "How to Create a Message (6 Steps)",
        steps: [
          "Open the Messages or Communications area.",
          "Select Create Message.",
          "Choose the available recipient type, such as staff or student.",
          "Enter the message.",
          "Enable or disable replies where the option is available.",
          "Send the message."
        ]
      },
      {
        title: "How to Participate in Polls (6 Steps)",
        steps: [
          "Open Polls.",
          "View the available polls.",
          "Select the required poll.",
          "Choose the desired option.",
          "Select Submit.",
          "View the updated poll status."
        ]
      },
      {
        title: "Study Room — How to Access Study Material (5 Steps)",
        description: "Provides access to study resources in PPT, PDF, and JPG formats:",
        steps: [
          "Open Study Room.",
          "Browse available study materials.",
          "Select the required resource.",
          "Review its details.",
          "Use the available Download option."
        ]
      },
      {
        title: "School Library Management System (Book Catalog, Reservation & Online Preview)",
        description: "Supports working with available, issued and reserved books, and digital library:",
        steps: [
          "How to Reserve a Book: Open Library Management -> Browse catalog -> Locate required book -> Select Reserve Book -> Complete reservation action.",
          "How to Preview a Book Online: Open Library Management -> Locate required book -> Select Digital Library -> Preview the available book online."
        ]
      }
    ]
  },
  {
    id: "administration",
    title: "Payroll, Gallery, Events, Estate & Transport Systems",
    category: "Campus Operations",
    badge: "Operations",
    summary: "Manages monthly staff salary slips, tax declarations, Form 16, school photo albums, calendar events, complaint resolutions, and route-wise bus attendance.",
    iconName: "Bus",
    subItems: [
      {
        title: "School Payroll Management (Salary Slips & Form 16)",
        description: "Includes monthly salary records, salary slips, tax declaration records and Form 16 access:",
        steps: [
          "How to Access a Salary Slip (5 steps): Open Payroll Management -> Select Monthly Salary -> Locate required record -> View salary slip -> Download salary slip where required.",
          "How to Access Form 16 (5 steps): Open Payroll Management -> Select Form 16 -> Select relevant academic year -> Open available Form 16 file -> Download where required."
        ]
      },
      {
        title: "School Gallery — How to Browse the School Gallery (5 Steps)",
        description: "Organised access to school photographs and albums (Album Library, Covers, Titles, Descriptions, Photo Counts, Photo Grids):",
        steps: [
          "Open School Gallery.",
          "Browse available albums.",
          "Select an album.",
          "View the album information.",
          "Browse available photographs (content can be added or removed based on permissions)."
        ]
      },
      {
        title: "School Events & Calendar Management — How to View Events (4 Steps)",
        description: "Monthly view of school events with previous/next month navigation and current date indicator:",
        steps: [
          "Open Events & Calendars.",
          "View the current month.",
          "Use the month navigator to move between months.",
          "Review events displayed against the relevant dates."
        ]
      },
      {
        title: "School Complaint Management & Estate Management — How to Raise a Complaint (7 Steps)",
        description: "Track facilities and maintenance issues across statuses (Open, In Progress, Resolved):",
        steps: [
          "Open Estate Management or Complaints.",
          "Select the option to create a complaint.",
          "Select the required Area.",
          "Select the Complaint Type.",
          "Describe the issue.",
          "Complete the complaint creation process.",
          "Return to the complaint list to review its status."
        ]
      },
      {
        title: "School Transport Management System (Bus Attendance, Reports & Forms)",
        description: "Route-wise access used by Bus Incharges to mark student attendance:",
        steps: [
          "How to Mark Student Bus Attendance (5 steps): Open Transport Management -> Select required route -> Open Mark Attendance -> View students on route -> Mark student attendance.",
          "How to Access Student Bus Attendance Reports (3 steps): Open Transport attendance records -> Review Student Bus Attendance -> Download report where available.",
          "Transport Form: Users can also view and download the official Transport Form."
        ]
      }
    ]
  },
  {
    id: "examinations-reports",
    title: "School Examination Management System & ERP Reports",
    category: "Assessments & Reports",
    badge: "Examinations",
    summary: "Handles marks entry, progress monitoring, report card generation, email audit trails, and examination reports.",
    iconName: "FileText",
    subItems: [
      {
        title: "How to Enter Student Marks (9 Steps)",
        steps: [
          "Open Examination Management.",
          "Select Marks Entry.",
          "Select the required term.",
          "Select the required class.",
          "Select the subject.",
          "Select the section.",
          "Enter marks manually or import the supported marks file.",
          "Save the records.",
          "Download the marks report where required."
        ]
      },
      {
        title: "How to Generate a Student Report Card (11 Steps)",
        steps: [
          "Open Examination Management.",
          "Open the Report Card area.",
          "Select the option to generate a new Report Card.",
          "Select the class.",
          "Select the section.",
          "Select the Report Card Template.",
          "Select the term.",
          "Select the date.",
          "Select the previous term where required.",
          "Select the required students.",
          "Continue with the available Report Card workflow."
        ]
      },
      {
        title: "School ERP Reports (Email History & Examination Reports)",
        points: [
          "Email History (5 steps): 1. Open Email History, 2. View available email records, 3. Open a specific email, 4. View email content, 5. Track delivery status.",
          "Examination Reports: Authorised users can access and download available examination reports."
        ]
      }
    ]
  },
  {
    id: "mobile-voice",
    title: "SchoolsOS Mobile, SOFISTO AI Voice Assistant & Profile",
    category: "Mobile & AI Experience",
    badge: "SOFISTO AI",
    summary: "Mobile app ERP interface with SOFISTO AI voice assistant, account profile settings, password changes, and push notifications.",
    iconName: "Bot",
    subItems: [
      {
        title: "SchoolsOS Mobile — School ERP Mobile Interface",
        description: "The mobile Home Screen groups available modules into areas including Teacher's Diary, Frequently Used, Academics, Teacher's Desk, Leave Request, Recent Updates, School Gallery, Messages, Notifications, Profile, and the Ai-sofisto chatbot icon."
      },
      {
        title: "About SOFISTO AI Voice Assistant — Ask Questions Naturally",
        description: "SOFISTO is the AI-powered voice assistant integrated into SchoolsOS allowing teachers and school administrators to ask school-related questions in natural language:",
        points: [
          '\"What is my timetable today?\"',
          '\"Show the attendance summary for my class.\"',
          '\"Find the details of a student.\"',
          '\"Show the marks recorded for an examination.\"',
          '\"What transport information is available for this route?\"'
        ],
        steps: [
          "Open the SchoolsOS mobile Home Screen.",
          "Tap the Ai-sofisto assistant icon.",
          "Ask a school-related question using the voice assistant.",
          "Review the information provided according to your account's access and permissions."
        ]
      },
      {
        title: "Profile, Account Information & Password Change (5 Steps)",
        description: "Users can view Personal Details, Transport Details, KRA, Switch Accounts (when user also has a parent account), and View App Information:",
        steps: [
          "Open Profile.",
          "Select the option to edit the password.",
          "Enter the current password.",
          "Enter the new password.",
          "Save the changes."
        ]
      },
      {
        title: "School Notifications in SchoolsOS (4 Steps)",
        steps: [
          "Open Notifications.",
          "View the available notifications.",
          "Select a notification.",
          "The notification opens the relevant module associated with it."
        ]
      }
    ]
  },
  {
    id: "leadership-workflows",
    title: "SchoolsOS Management for Class Reps & Headmaster (HM)",
    category: "Leadership & Administration",
    badge: "Class Rep & HM",
    summary: "Dedicated workflows for Class Reps and Headmasters (HM) covering student leave reviews, bus attendance, team punch-in attendance, substitutions, registration forms, and inventory requisitions.",
    iconName: "CheckCircle2",
    subItems: [
      {
        title: "SchoolsOS School Management for Class Reps",
        description: "Class Reps can access academic and administrative workflows according to their role and assigned permissions:",
        points: [
          "How a Class Rep Reviews Student Leave (5 steps): 1. Open Approvals, 2. Open Student Leave, 3. Select required student leave request, 4. Review its information, 5. Approve or reject the request where authorised.",
          "Class Rep as Bus Incharge (6 steps): 1. Open Transport Management, 2. Select required route, 3. Open Mark Attendance, 4. View students on the route, 5. Mark student bus attendance, 6. Download Student Bus Attendance report where required."
        ]
      },
      {
        title: "SchoolsOS School Management for Headmaster (HM)",
        description: "HM users can access broader academic and administrative workflows according to their assigned permissions:",
        points: [
          "HM Team Attendance (3 steps): 1. Open Team Attendance, 2. View available team attendance records, 3. Review Punch-in and Punch-out details.",
          "Applied Substitute: View records of applied substitutes, delete, and apply substitutes.",
          "Create Timetable: Access timetable for specific class and section, edit to assign Substitute Teacher or Subject Substitute.",
          "My Timetable: Access own timetable and work with Auto or Manual Substitution, replace teacher or remove timetable info where permissions allow.",
          "Registration Forms: Within Student Management, view new admission application records, view individual registration forms, edit registration info, and download admission reports.",
          "HM Leave Management: Review Employee Name, Leave Status, Leave Duration, Cancellation Reason, and delete leave records where permitted.",
          "School Timetable Reports: Access timetable report for specific employee, substitute records, and timetable records."
        ]
      },
      {
        title: "School Inventory Management — Requisition Requests (5 Steps)",
        steps: [
          "Open Inventory Management.",
          "View existing Requisition Requests.",
          "Create a new Requisition Request.",
          "Add one or more required items.",
          "Enter the required quantity."
        ]
      }
    ]
  },
  {
    id: "connected-platform",
    title: "Manage School Operations Through One Connected School ERP Platform",
    category: "Next Steps & CTAs",
    badge: "Connect & Deploy",
    summary: "Discover how SchoolsOS school ERP software can bring your school's academic, administrative and operational workflows together within one connected platform.",
    iconName: "Sparkles",
    subItems: [
      {
        title: "Explore SchoolsOS School ERP for Your School",
        description: "From student management, attendance, assignment management and curriculum management to school communication, examination management, payroll, transport, library, inventory and administrative functions, SchoolsOS gives authorised users access to the modules and actions relevant to their responsibilities.",
        points: [
          "Primary CTA: REQUEST A DEMO",
          "Secondary CTA: SUBMIT AN ENQUIRY",
          "Different roles work within the same school management system while accessing information and functions according to assigned permissions."
        ]
      }
    ]
  },
  {
    id: "faqs",
    title: "Frequently Asked Questions About SchoolsOS",
    category: "Platform FAQs",
    badge: "17 Detailed Q&As",
    summary: "Complete FAQ guide directly addressing stakeholders, capabilities, teacher workflows, mobile sync, and school onboarding.",
    iconName: "HelpCircle",
    subItems: [
      {
        title: "What is SchoolsOS?",
        description: "SchoolsOS is a unified school ERP and school management platform from School For Schools. It brings academic, administrative, financial, communication and operational school workflows into one connected environment for different school stakeholders."
      },
      {
        title: "What can SchoolsOS manage?",
        description: "SchoolsOS can manage areas including student records, attendance, assignments, curriculum, teacher diaries, course progress, examinations, report cards, timetables, communication, HR, payroll, fees, finance, transport, library, inventory, estate management, events, approvals and reports."
      },
      {
        title: "Is SchoolsOS a school ERP software?",
        description: "Yes. SchoolsOS functions as a comprehensive school ERP software by connecting academic, administrative and operational modules within one system while controlling access according to user roles and responsibilities."
      },
      {
        title: "Who can use SchoolsOS?",
        description: "SchoolsOS is designed to support different stakeholders including teachers, students, parents, school administrators, accounts teams and transport teams. The exact modules and data available to an individual user depend on their assigned role and permissions."
      },
      {
        title: "Can teachers use SchoolsOS for everyday academic work?",
        description: "Yes. Teachers can use relevant SchoolsOS modules for activities such as student attendance, assignments, lesson plans, teacher diaries, course progress, communication, examinations and other role-authorised academic workflows."
      },
      {
        title: "Does SchoolsOS work on mobile devices?",
        description: "Yes. The SchoolsOS training system includes both a mobile interface and desktop portal, allowing users to access relevant features from different devices."
      },
      {
        title: "Does SchoolsOS include student attendance management?",
        description: "Yes. Authorised users can view classes and sections, access student lists and mark or review student attendance through the student management and attendance workflows."
      },
      {
        title: "Can SchoolsOS manage assignments?",
        description: "Yes. Teachers can create assignments, select the relevant class, section, students and subject, define assignment details, add attachments and review student submissions."
      },
      {
        title: "Can SchoolsOS track curriculum and course progress?",
        description: "Yes. SchoolsOS includes curriculum management, lesson plans, teacher diaries and course progress features. Users can select relevant classes, sections and subjects to review curriculum information and progress."
      },
      {
        title: "Does SchoolsOS support examination management?",
        description: "Yes. SchoolsOS supports marks entry, examination reporting and report-card workflows. Authorised users can select the relevant term, class, subject and section, enter or import marks and work with report-card records."
      },
      {
        title: "Does SchoolsOS include communication tools?",
        description: "Yes. SchoolsOS includes circulars, messages, inbox and sent communication, polls and notifications so authorised users can manage school communication within the platform."
      },
      {
        title: "Does SchoolsOS provide transport management?",
        description: "Yes. SchoolsOS includes transport-management workflows such as route-based information, student bus attendance and transport forms for users who have the appropriate permissions."
      },
      {
        title: "Does SchoolsOS include HR and payroll management?",
        description: "Yes. SchoolsOS includes HR and payroll functionality. Relevant users can access areas including attendance, leave requests, monthly salary information, tax declarations and Form 16 records depending on role permissions."
      },
      {
        title: "How does SchoolsOS control access to school data?",
        description: "SchoolsOS uses Role-Based Access Control (RBAC). Users are granted access to modules, records and actions according to their assigned role, permission level and permitted data scope."
      },
      {
        title: "What is SOFISTO in SchoolsOS?",
        description: "SOFISTO is the AI chatbot integrated into SchoolsOS. Teachers and administrators can use natural-language questions to retrieve information such as student details, timetables, attendance summaries, examination marks and transport information."
      },
      {
        title: "Can an existing school migrate to SchoolsOS?",
        description: "The SchoolsOS product material describes easy migration and setup as part of the platform offering. The exact migration process should be discussed with the School For Schools team based on the institution's existing system and data structure."
      },
      {
        title: "How can a school get started with SchoolsOS?",
        description: "Schools can submit an enquiry through the SchoolsOS page with the institution name, designation, official contact information and requirements. The School For Schools team can then discuss the institution's needs and relevant SchoolsOS modules."
      }
    ]
  }
]
