"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Home, 
  ChevronRight, 
  Calendar, 
  CheckCircle2, 
  FileText, 
  Users, 
  Smartphone, 
  ChevronDown, 
  ArrowRight,
  Clock,
  Sparkles,
  KeyRound,
  Shield,
  Lock,
  RefreshCw,
  Mail,
  Phone,
  Building,
  Briefcase,
  Bus,
  Layers,
  Info,
  CheckSquare,
  ShieldCheck,
  UserCheck,
  Image as ImageIcon
} from 'lucide-react';

interface ProfileSettingsFrameworkProps {
  onTabChange?: (tab: string) => void;
  activeTab?: string;
}

interface StepImagePlaceholderProps {
  stepNum: number;
  title: string;
  src: string;
}

function StepImagePlaceholder({ stepNum, title, src }: StepImagePlaceholderProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div className="w-full bg-surface-container-low p-space-md rounded-xl flex items-center justify-center border border-surface-container overflow-hidden min-h-[220px] sm:min-h-[260px]">
      {!imageError ? (
        <div className="relative w-full flex items-center justify-center">
          <img
            src={src}
            alt={`Step ${stepNum}: ${title}`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            className={`w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container transition-opacity duration-300 ${
              imageLoaded ? "opacity-100" : "opacity-0 absolute"
            }`}
          />
          {!imageLoaded && (
            <div className="w-full aspect-[16/10] min-h-[220px] rounded-lg border-2 border-dashed border-[#f48120]/30 bg-surface-container-lowest/80 flex flex-col items-center justify-center p-6 text-center transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#f48120]/10 text-[#f48120] flex items-center justify-center mb-2.5 shadow-xs">
                <ImageIcon className="w-6 h-6" />
              </div>
              <span className="font-label-xs text-xs uppercase tracking-wider font-bold text-[#f48120]">
                Step {stepNum} UI Screenshot
              </span>
              <p className="text-xs text-on-surface-variant mt-1.5 max-w-xs font-medium">
                {title}
              </p>
              <div className="mt-3 px-2.5 py-1 rounded-md bg-surface-container text-[11px] font-mono text-on-surface-variant border border-surface-container-high/60">
                Asset path: {src}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="w-full aspect-[16/10] min-h-[220px] rounded-lg border-2 border-dashed border-[#f48120]/30 bg-surface-container-lowest/80 flex flex-col items-center justify-center p-6 text-center">
          <div className="w-12 h-12 rounded-xl bg-[#f48120]/10 text-[#f48120] flex items-center justify-center mb-2.5 shadow-xs">
            <ImageIcon className="w-6 h-6" />
          </div>
          <span className="font-label-xs text-xs uppercase tracking-wider font-bold text-[#f48120]">
            Step {stepNum} UI Screenshot
          </span>
          <p className="text-xs text-on-surface-variant mt-1.5 max-w-xs font-medium">
            {title}
          </p>
          <div className="mt-3 px-2.5 py-1 rounded-md bg-surface-container text-[11px] font-mono text-on-surface-variant border border-surface-container-high/60">
            Drop image at: {src}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProfileSettingsFramework({ onTabChange, activeTab = "profile-settings" }: ProfileSettingsFrameworkProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeDeepDiveIndex, setActiveDeepDiveIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState<'all' | 'profile' | 'password'>('all');

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const keyFeatures = [
    {
      title: "Teacher Profile",
      description: "Displays the user's basic account profile, employee ID, role, photo, and quick actions",
      icon: UserCheck
    },
    {
      title: "Contact Information",
      description: "Shows available official email address and telephone contact details associated with the account",
      icon: Mail
    },
    {
      title: "Personal Details",
      description: "Displays employment information including Date of Joining, Date of Birth, Reporting Authority, and Access Wing",
      icon: Briefcase
    },
    {
      title: "Transport Details",
      description: "Shows whether the teacher has opted for school bus transport and related commute information",
      icon: Bus
    },
    {
      title: "Key Responsibility Area (KRA)",
      description: "Provides access to assigned KRA information and indicates the number of roles associated with the user",
      icon: Layers
    },
    {
      title: "Switch Account",
      description: "Allows teachers who are also parents to seamlessly switch into their linked child's account",
      icon: RefreshCw
    },
    {
      title: "App Information",
      description: "Provides application details, user feedback channel, terms and conditions, and privacy policies",
      icon: Info
    },
    {
      title: "Change Password",
      description: "Allows teachers to update their SchoolsOS login password securely from within the profile screen",
      icon: KeyRound
    },
    {
      title: "App Version",
      description: "Displays the installed mobile application build version for support diagnostics and auditing",
      icon: Smartphone
    },
    {
      title: "School Contact",
      description: "Provides direct access to official school administrative and helpline contact details",
      icon: Building
    }
  ];

  const walkthroughSteps = [
    {
      step: 1,
      category: 'profile',
      title: "Open the Profile Section",
      description: "From the SchoolsOS mobile home screen, tap Profile from the bottom navigation bar. The SchoolsOS home screen allows users to seamlessly switch between areas such as Messages, Notifications, and Profile.",
      src: "/Schoolos Section/Profile and Account Settings/step-1.png"
    },
    {
      step: 2,
      category: 'profile',
      title: "View Your Teacher Profile",
      description: "The Profile screen displays the teacher's basic account information at the top. The supplied SchoolsOS interface includes teacher name, employee ID, role, account profile image, and an Edit Password option, giving an instant overview of the active session.",
      src: "/Schoolos Section/Profile and Account Settings/step-2.png"
    },
    {
      step: 3,
      category: 'profile',
      title: "Review Contact Information",
      description: "The Profile section includes a Contact Information area displaying the user's registered email address and phone number. Keeping this information inside the teacher profile makes it easy to review contact details associated with the account.",
      src: "/Schoolos Section/Profile and Account Settings/step-3.png"
    },
    {
      step: 4,
      category: 'profile',
      title: "View Personal Details",
      description: "Scroll to the Personal Details section. The supplied SchoolsOS profile interface shows personal and employment-related information such as Date of Joining, Date of Birth, Reporting Authority, and Access Wing.",
      src: "/Schoolos Section/Profile and Account Settings/step-4.png"
    },
    {
      step: 5,
      category: 'profile',
      title: "View Transport Details",
      description: "The Profile section also contains a Transport Details area. The transport section shows whether the teacher has opted for transport and any available route-related information directly from the mobile app.",
      src: "/Schoolos Section/Profile and Account Settings/step-5.png"
    },
    {
      step: 6,
      category: 'profile',
      title: "View Key Responsibility Area (KRA)",
      description: "SchoolsOS provides a Key Responsibility Area section inside the profile. This allows teachers to access KRA details associated with their role and indicates the total number of assigned responsibilities.",
      src: "/Schoolos Section/Profile and Account Settings/step-6.png"
    },
    {
      step: 7,
      category: 'profile',
      title: "Switch Between Linked Accounts",
      description: "Some teachers may also be parents of children within the same school environment. For applicable users, SchoolsOS displays linked child accounts and provides a Switch button for moving directly to the child's account without requiring a separate app or login.",
      src: "/Schoolos Section/Profile and Account Settings/step-7.png"
    },
    {
      step: 8,
      category: 'profile',
      title: "View App Information",
      description: "The Profile section also includes an App Information area containing App Version, Feedback, Terms & Conditions, Privacy Policy, and School Contact details directly from the mobile interface.",
      src: "/Schoolos Section/Profile and Account Settings/step-8.png"
    },
    {
      step: 9,
      category: 'password',
      title: "Select Edit Password",
      description: "From the Profile screen, tap Edit Password. SchoolsOS opens the dedicated Change Password screen for the selected user account.",
      src: "/Schoolos Section/Profile and Account Settings/step-9.png"
    },
    {
      step: 10,
      category: 'password',
      title: "Enter the Current Password",
      description: "Enter the password currently associated with the account. This verifies and identifies the existing credential before any new security credential can be saved.",
      src: "/Schoolos Section/Profile and Account Settings/step-10.png"
    },
    {
      step: 11,
      category: 'password',
      title: "Enter the New Password",
      description: "Enter the new password in the New Password field. The supplied interface displays password requirements to help users create a valid, highly secure credential.",
      src: "/Schoolos Section/Profile and Account Settings/step-11.png"
    },
    {
      step: 12,
      category: 'password',
      title: "Confirm the New Password",
      description: "Enter the same new password again in the Confirm Password field. This validation check confirms that the new credential has been typed correctly with no typographical errors.",
      src: "/Schoolos Section/Profile and Account Settings/step-12.png"
    },
    {
      step: 13,
      category: 'password',
      title: "Save the Password Change",
      description: "After completing the required password fields, tap Save. The new credential immediately applies to the relevant SchoolsOS account for future authentications.",
      src: "/Schoolos Section/Profile and Account Settings/step-13.png"
    }
  ];

  const filteredSteps = walkthroughSteps.filter(step => {
    if (activeFilter === 'all') return true;
    return step.category === activeFilter;
  });

  const deepDives = [
    {
      id: "unified-profile",
      step: "01",
      title: "Keep Personal and Account Information Together",
      description: "The Profile section brings different types of teacher information into one screen. Rather than separating contact details, personal information, transport details, KRA information, and account settings into unrelated areas, SchoolsOS keeps these functions connected within the user's profile. This gives teachers a clear place to review the information associated with their account.",
      icon: UserCheck,
      badge1: "Centralized Teacher Dashboard",
      badge2: "Zero Workflow Fragmentation"
    },
    {
      id: "contact-info",
      step: "02",
      title: "Access Teacher Contact Information",
      description: "SchoolsOS makes basic contact information visible within the Profile section. Users can review the email address and phone information associated with their teacher account directly from the profile screen. This provides a quick way to confirm account-related contact information when required.",
      icon: Mail,
      badge1: "Official Email & Phone Sync",
      badge2: "Instant Credential Review"
    },
    {
      id: "employment-details",
      step: "03",
      title: "View Employment-Related Personal Details",
      description: "The supplied SchoolsOS Profile screen includes employment-related information alongside personal details. Information shown in the interface includes the teacher's date of joining, reporting authority, and access wing. These details help provide context around the teacher's role within the school.",
      icon: Briefcase,
      badge1: "Joining Date & Date of Birth",
      badge2: "Reporting Authority & Wing Context"
    },
    {
      id: "kra-information",
      step: "04",
      title: "Review KRA Information from Your Profile",
      description: "The Key Responsibility Area section provides teachers with access to KRA-related information associated with their roles. Because KRA information appears within the Profile section, users can access it together with their other teacher account information. The interface can also indicate the number of roles associated with the KRA section.",
      icon: Layers,
      badge1: "Role Responsibilities Tracking",
      badge2: "Multi-Role Count Visibility"
    },
    {
      id: "switch-accounts",
      step: "05",
      title: "Switch Between Teacher and Linked Child Accounts",
      description: "Where a teacher is also linked as a parent, SchoolsOS provides the ability to switch to the child's account. The Profile screen displays the number of linked child accounts and a Switch option. This allows supported users to access different account roles without requiring an entirely separate application workflow or logout.",
      icon: RefreshCw,
      badge1: "Dual-Role Teacher/Parent Support",
      badge2: "Single-Tap Account Toggling"
    },
    {
      id: "password-security",
      step: "06",
      title: "Manage Password Security from the Profile",
      description: "Password management is available directly through the Profile screen. Users can open Edit Password, enter the current credential, create a new password, confirm it, and save the change. This keeps an important account-management function within the user's personal profile area.",
      icon: ShieldCheck,
      badge1: "Existing Credential Authentication",
      badge2: "Inline Password Complexity Rules"
    }
  ];

  const benefits = [
    {
      title: "Centralized Teacher Identity",
      description: "Consolidates teacher employee credentials, role definitions, and profile photos into a unified, accessible mobile screen."
    },
    {
      title: "Verified Contact Directory",
      description: "Provides instant visibility into registered email addresses and phone numbers for rapid verification."
    },
    {
      title: "Employment & Wing Context",
      description: "Maintains clear transparency regarding date of joining, date of birth, reporting authority, and assigned access wings."
    },
    {
      title: "KRA & Role Accountability",
      description: "Allows teachers to review Key Responsibility Areas and view the number of distinct roles assigned to their account."
    },
    {
      title: "Instant Dual-Role Switching",
      description: "Enables teacher-parents to switch directly into linked child accounts without switching applications or logging out."
    },
    {
      title: "Self-Service Security",
      description: "Empowers teachers to update their passwords on-demand with built-in validation requirements and existing credential checks."
    }
  ];

  const faqItems = [
    {
      question: "What is the SchoolsOS Profile section?",
      answer: "The SchoolsOS Profile section is the personal account area where users can view their profile information and access account-related functions such as password management, transport details, KRA information, linked accounts, and app information.",
      icon: UserCheck
    },
    {
      question: "Can teachers view their personal details in SchoolsOS?",
      answer: "Yes. SchoolsOS documentation confirms that users can view personal details from the Profile section, including date of joining, date of birth, reporting authority, and access wing.",
      icon: Briefcase
    },
    {
      question: "Can teachers view their contact information?",
      answer: "Yes. The supplied SchoolsOS Profile interface includes a Contact Information area with available email and phone details.",
      icon: Mail
    },
    {
      question: "Can teachers view transport information in their profile?",
      answer: "Yes. Transport Details is included in the SchoolsOS Profile section, showing whether transport has been opted for and any related information.",
      icon: Bus
    },
    {
      question: "Can teachers access KRA information?",
      answer: "Yes. The SchoolsOS training material specifically states that users can view KRA information and assigned role counts from their Profile section.",
      icon: Layers
    },
    {
      question: "Can a teacher switch to a child's account?",
      answer: "Yes, when the teacher is also a parent with linked child accounts, SchoolsOS supports switching accounts directly through the Profile section without logging out.",
      icon: RefreshCw
    },
    {
      question: "Can teachers change their password?",
      answer: "Yes. SchoolsOS provides an Edit Password option directly from the Profile screen that opens the Change Password workflow.",
      icon: KeyRound
    },
    {
      question: "What information is required to change the password?",
      answer: "Users need to enter their current password, a new password that satisfies requirements, and confirm the new password before saving the change.",
      icon: Lock
    },
    {
      question: "Can teachers view the app version?",
      answer: "Yes. The supplied SchoolsOS Profile interface includes App Version inside the App Information section for simple diagnostic auditing.",
      icon: Smartphone
    },
    {
      question: "What other options are available under App Information?",
      answer: "The supplied interface includes Feedback, Terms & Conditions, Privacy Policy, and School Contact alongside App Version.",
      icon: Info
    }
  ];

  return (
    <>
      <main className="min-h-screen bg-background">
        <div className="w-full">
          
          {/* Breadcrumb Navigation */}
          <div className="w-full bg-surface-container-low border-b border-surface-container py-space-sm">
            <div className="max-w-7xl mx-auto px-margin flex items-center gap-space-xs text-body-sm font-body-sm text-on-surface-variant">
              <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
                <Home className="w-3.5 h-3.5 text-on-surface-variant" />
                <span>Home</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-on-surface-variant/60" />
              <Link href="/framework" className="hover:text-primary transition-colors">
                <span>SchoolsOS Framework</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-on-surface-variant/60" />
              <span className="text-on-surface font-semibold">Profile & Account Settings</span>
            </div>
          </div>

          {/* Hero Section */}
          <section className="w-full py-margin-lg bg-surface-container-low border-b border-surface-container">
            <div className="max-w-7xl mx-auto px-margin">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
                
                {/* Left Column: Narrative */}
                <div className="lg:col-span-7 flex flex-col gap-space-md">
                  <div className="inline-flex items-center gap-2 px-space-md py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-xs text-label-xs font-bold uppercase tracking-wider w-fit">
                    <Sparkles className="w-3.5 h-3.5 text-[#f48120]" />
                    <span>SchoolsOS Mobile Profile & Security</span>
                  </div>
                  <h1 className="font-display-md text-display-md font-extrabold text-on-surface tracking-tight leading-tight">
                    Teacher Profile & Account Settings in SchoolsOS
                  </h1>
                  <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    Teachers need quick access to their personal account information without moving through multiple school systems. SchoolsOS Profile & Settings gives users one place to view personal information, contact details, transport information, Key Responsibility Areas, linked accounts, app information, and password settings.
                  </p>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    The SchoolsOS training material confirms that the Profile section allows users to change their password, view personal and transport details, access KRA information, switch linked child accounts, and view app information.
                  </p>
                  <div className="flex flex-wrap gap-space-sm pt-space-xs">
                    <a
                      href="#walkthrough"
                      className="px-space-md py-space-sm rounded-lg bg-primary text-on-primary font-title-sm text-title-sm font-semibold shadow-xs hover:bg-primary/90 transition-all active:scale-[0.98]"
                    >
                      Explore Profile Walkthrough
                    </a>
                    <a
                      href="#deep-dive"
                      className="px-space-md py-space-sm rounded-lg bg-surface-container text-on-surface font-title-sm text-title-sm font-semibold hover:bg-surface-container-high transition-all"
                    >
                      Operational Architecture
                    </a>
                  </div>
                </div>

                {/* Right Column: Specifications Overview Card */}
                <div className="lg:col-span-5">
                  <div className="p-space-lg rounded-2xl bg-surface-container-lowest border border-surface-container shadow-sm flex flex-col gap-space-md">
                    <div className="flex items-center justify-between border-b border-surface-container pb-space-sm">
                      <h2 className="font-title-md text-title-md font-bold text-on-surface">
                        System Specifications
                      </h2>
                      <span className="font-label-xs text-xs px-2 py-0.5 rounded-md bg-[#f48120]/10 text-[#f48120] font-bold">
                        Mobile App
                      </span>
                    </div>

                    <div className="flex flex-col gap-space-sm">
                      <div className="flex items-start gap-space-sm">
                        <UserCheck className="w-4 h-4 text-[#f48120] mt-1 shrink-0" />
                        <div>
                          <span className="font-label-sm text-xs font-bold text-on-surface block">Primary Module</span>
                          <span className="font-body-sm text-xs text-on-surface-variant">Teacher Profile & Account Settings</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-space-sm">
                        <KeyRound className="w-4 h-4 text-[#f48120] mt-1 shrink-0" />
                        <div>
                          <span className="font-label-sm text-xs font-bold text-on-surface block">Security Management</span>
                          <span className="font-body-sm text-xs text-on-surface-variant">Current password validation & inline credential update</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-space-sm">
                        <RefreshCw className="w-4 h-4 text-[#f48120] mt-1 shrink-0" />
                        <div>
                          <span className="font-label-sm text-xs font-bold text-on-surface block">Dual-Role Architecture</span>
                          <span className="font-body-sm text-xs text-on-surface-variant">Direct switch to linked child accounts for teacher-parents</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-space-sm">
                        <Briefcase className="w-4 h-4 text-[#f48120] mt-1 shrink-0" />
                        <div>
                          <span className="font-label-sm text-xs font-bold text-on-surface block">Personal & Employment Data</span>
                          <span className="font-body-sm text-xs text-on-surface-variant">DOJ, DOB, Reporting Authority & Access Wing context</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-space-sm">
                        <Smartphone className="w-4 h-4 text-[#f48120] mt-1 shrink-0" />
                        <div>
                          <span className="font-label-sm text-xs font-bold text-on-surface block">Navigation</span>
                          <span className="font-body-sm text-xs text-on-surface-variant">Dedicated Profile tab on bottom navigation bar</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-space-xs border-t border-surface-container">
                      <a
                        href="#benefits"
                        className="w-full py-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-title-sm text-xs font-bold transition-all text-center block"
                      >
                        View Strategic Value & Benefits
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* Definition Section: What is the SchoolsOS Profile Section? */}
          <section className="w-full py-margin-md bg-surface-container-lowest border-b border-surface-container">
            <div className="max-w-7xl mx-auto px-margin">
              <div className="p-space-lg rounded-2xl bg-surface-container-low border border-surface-container flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">
                <div className="flex flex-col gap-space-xs max-w-3xl">
                  <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">
                    SYSTEM DEFINITION
                  </span>
                  <h2 className="font-headline-sm text-headline-sm font-bold text-on-surface">
                    What is the SchoolsOS Profile Section?
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    The SchoolsOS Profile section is the personal account area where teachers can review information connected with their SchoolsOS account. The profile can display teacher information such as contact details and personal details while also providing access to transport information, Key Responsibility Areas, linked child accounts, app-related information, and password controls.
                  </p>
                </div>
                <div className="flex items-center gap-space-sm shrink-0">
                  <div className="px-space-md py-space-sm rounded-xl bg-surface-container-lowest border border-surface-container text-center">
                    <span className="font-title-lg text-title-lg font-extrabold text-[#f48120] block">10+</span>
                    <span className="font-label-xs text-[11px] text-on-surface-variant font-medium">Core Account Controls</span>
                  </div>
                  <div className="px-space-md py-space-sm rounded-xl bg-surface-container-lowest border border-surface-container text-center">
                    <span className="font-title-lg text-title-lg font-extrabold text-[#f48120] block">100%</span>
                    <span className="font-label-xs text-[11px] text-on-surface-variant font-medium">Self-Service Access</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Key Features Section */}
          <section className="w-full py-margin-lg bg-surface-container-low/40 border-b border-surface-container" id="features">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-lg">
              <div className="flex flex-col gap-space-xs max-w-3xl">
                <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">
                  FEATURE MATRIX
                </span>
                <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">
                  Key Features of SchoolsOS Profile & Settings
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Explore the foundational capabilities embedded directly into the mobile profile experience.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-space-md">
                {keyFeatures.map((feature, idx) => {
                  const Icon = feature.icon;
                  return (
                    <div 
                      key={idx}
                      className="p-space-md rounded-xl bg-surface-container-lowest border border-surface-container hover:border-surface-container-high transition-all shadow-xs flex flex-col gap-space-xs"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#f48120]/10 text-[#f48120] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-title-md text-title-md font-bold text-on-surface">
                        {feature.title}
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Step-by-Step Walkthrough Section */}
          <section className="w-full py-margin-lg bg-surface-container-lowest border-b border-surface-container" id="walkthrough">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              
              {/* Header and Filter Tabs */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md border-b border-surface-container pb-space-md">
                <div className="flex flex-col gap-space-xs max-w-2xl">
                  <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">
                    OPERATIONAL WALKTHROUGH
                  </span>
                  <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">
                    How to Access & Manage Profile and Security
                  </h2>
                  <p className="font-body-lg text-body-lg text-on-surface-variant">
                    Follow the complete mobile navigation and password management workflow.
                  </p>
                </div>

                {/* Filter Controls */}
                <div className="flex items-center gap-2 p-1 rounded-xl bg-surface-container-low border border-surface-container shrink-0">
                  <button
                    onClick={() => setActiveFilter('all')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeFilter === 'all'
                        ? 'bg-[#f48120] text-white shadow-xs'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    All Steps (13)
                  </button>
                  <button
                    onClick={() => setActiveFilter('profile')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeFilter === 'profile'
                        ? 'bg-[#f48120] text-white shadow-xs'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    Profile Overview (1–8)
                  </button>
                  <button
                    onClick={() => setActiveFilter('password')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeFilter === 'password'
                        ? 'bg-[#f48120] text-white shadow-xs'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    Change Password (9–13)
                  </button>
                </div>
              </div>

              {/* Walkthrough List */}
              <div className="flex flex-col gap-space-xl">
                {filteredSteps.map((item, index) => {
                  const isEven = index % 2 === 0;

                  return (
                    <div 
                      key={item.step} 
                      className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center p-space-lg rounded-2xl bg-surface-container-low/50 border border-surface-container"
                    >
                      {/* If even index, image on left for desktop */}
                      {isEven && (
                        <div className="lg:col-span-5 order-2 lg:order-1">
                          <StepImagePlaceholder 
                            stepNum={item.step} 
                            title={item.title} 
                            src={item.src} 
                          />
                        </div>
                      )}

                      <div className={`lg:col-span-7 flex flex-col gap-space-md ${isEven ? 'order-1 lg:order-2' : ''}`}>
                        <div className="flex items-center gap-space-sm">
                          <span className="w-8 h-8 rounded-full bg-[#f48120] text-white font-bold flex items-center justify-center text-label-md shadow-xs">
                            {item.step}
                          </span>
                          <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">
                            {item.category === 'profile' ? `Step ${item.step}: Profile Navigation` : `Step ${item.step}: Password Management`}
                          </span>
                        </div>
                        <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                          {item.title}
                        </h3>
                        <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                          <p>{item.description}</p>
                        </div>
                      </div>

                      {/* If odd index, image on right for desktop */}
                      {!isEven && (
                        <div className="lg:col-span-5">
                          <StepImagePlaceholder 
                            stepNum={item.step} 
                            title={item.title} 
                            src={item.src} 
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Operational Deep Dive - Interactive Studio & Stepper */}
          <section className="w-full py-margin-lg bg-surface-container-low/50 border-y border-surface-container/60" id="deep-dive">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              
              {/* Section Header */}
              <div className="max-w-3xl flex flex-col gap-space-xs">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed/40 text-primary w-fit text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-[#f48120]" />
                  OPERATIONAL ARCHITECTURE
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  In-Depth Operational Architecture
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Understand how SchoolsOS unifies identity, multi-role parental switching, and autonomous password credentials.
                </p>
              </div>

              {/* Mobile Horizontal Pill Selector */}
              <div className="lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
                {deepDives.map((deepDive, idx) => {
                  const isActive = activeDeepDiveIndex === idx;
                  return (
                    <button
                      key={deepDive.id}
                      onClick={() => setActiveDeepDiveIndex(idx)}
                      className={`px-4 py-2.5 rounded-full text-xs font-bold shrink-0 transition-all flex items-center gap-2 cursor-pointer ${
                        isActive
                          ? "bg-[#f48120] text-white shadow-md ring-2 ring-[#f48120]/30"
                          : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface border border-surface-container hover:bg-surface-container-low"
                      }`}
                    >
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isActive ? "bg-white/25 text-white" : "bg-surface-container text-on-surface-variant"}`}>
                        {deepDive.step}
                      </span>
                      <span>{deepDive.title.replace("Keep ", "").replace("Access ", "").replace("View ", "").replace("Review ", "").replace("Switch ", "").replace("Manage ", "")}</span>
                    </button>
                  );
                })}
              </div>

              {/* Main Interactive Studio (Desktop Split Layout) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                
                {/* Left Side: Connected Step Navigator (Hidden on Mobile) */}
                <div className="hidden lg:flex lg:col-span-5 flex-col relative pr-4">
                  {/* Vertical Connection Track */}
                  <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-gradient-to-b from-[#f48120] via-surface-container-high to-surface-container -z-0"></div>

                  <div className="flex flex-col gap-3 relative z-10">
                    {deepDives.map((deepDive, idx) => {
                      const isActive = activeDeepDiveIndex === idx;

                      return (
                        <button
                          key={deepDive.id}
                          onClick={() => setActiveDeepDiveIndex(idx)}
                          className={`w-full text-left p-3.5 rounded-2xl transition-all duration-300 flex items-start gap-4 cursor-pointer group ${
                            isActive
                              ? "bg-surface-container-lowest shadow-sm ring-1 ring-[#f48120]/25 pl-4"
                              : "hover:bg-surface-container-lowest/70 pl-3 opacity-80 hover:opacity-100"
                          }`}
                        >
                          {/* Step Number Bubble */}
                          <div 
                            className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 transition-all duration-300 ${
                              isActive
                                ? "bg-[#f48120] text-white shadow-sm ring-4 ring-[#f48120]/15 scale-105"
                                : "bg-surface-container text-on-surface-variant group-hover:bg-primary-fixed/40 group-hover:text-primary"
                            }`}
                          >
                            {deepDive.step}
                          </div>

                          <div className="flex flex-col gap-0.5 min-w-0">
                            <h4 className={`text-sm font-bold truncate leading-snug transition-colors ${
                              isActive ? "text-on-surface" : "text-on-surface-variant group-hover:text-on-surface"
                            }`}>
                              {deepDive.title}
                            </h4>
                          </div>

                          {isActive && (
                            <ChevronRight className="w-4 h-4 text-[#f48120] ml-auto shrink-0 self-center animate-pulse" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right Side: Active Operational Studio Panel */}
                <div className="lg:col-span-7 bg-surface-container-lowest rounded-3xl p-6 sm:p-8 lg:p-10 border border-surface-container/70 shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[380px]">
                  {/* Ambient corner gradient */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary-fixed/20 via-transparent to-transparent rounded-bl-full pointer-events-none"></div>

                  <div className="flex flex-col gap-6 relative z-10">
                    {/* Top Meta Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-surface-container pb-4">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f48120]/10 text-[#f48120] font-label-xs text-xs font-bold uppercase tracking-wider">
                        <span>WORKFLOW {deepDives[activeDeepDiveIndex].step} OF {deepDives.length.toString().padStart(2, '0')}</span>
                      </div>

                      <div className="w-10 h-10 rounded-xl bg-primary-fixed/30 text-primary flex items-center justify-center shrink-0">
                        {React.createElement(deepDives[activeDeepDiveIndex].icon, { className: "w-5 h-5 text-[#f48120]" })}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight leading-tight">
                      {deepDives[activeDeepDiveIndex].title}
                    </h3>

                    {/* Detailed Narrative Explanation */}
                    <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
                      {deepDives[activeDeepDiveIndex].description}
                    </p>

                    {/* Operational Feature Badges */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <div className="p-3 rounded-xl bg-surface-container-low/70 border border-surface-container flex items-center gap-2.5">
                        <div className="w-2 h-2 rounded-full bg-[#f48120]"></div>
                        <span className="text-xs font-medium text-on-surface">{deepDives[activeDeepDiveIndex].badge1}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-surface-container-low/70 border border-surface-container flex items-center gap-2.5">
                        <div className="w-2 h-2 rounded-full bg-[#f48120]"></div>
                        <span className="text-xs font-medium text-on-surface">{deepDives[activeDeepDiveIndex].badge2}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Footer Ribbon with Step Switcher */}
                  <div className="mt-8 pt-5 border-t border-surface-container flex flex-wrap items-center justify-between gap-4 relative z-10">
                    <span className="text-xs font-medium text-on-surface-variant">
                      Showing workflow {activeDeepDiveIndex + 1} of {deepDives.length}
                    </span>

                    <button
                      onClick={() => setActiveDeepDiveIndex((prev) => (prev + 1) % deepDives.length)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface-container text-on-surface hover:bg-[#f48120] hover:text-white transition-all text-xs font-bold cursor-pointer ml-auto"
                    >
                      <span>Next Workflow</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* Strategic Value / Benefits Section */}
          <section className="w-full py-margin-lg bg-surface-container-low" id="benefits">
            <div className="max-w-7xl mx-auto px-margin">
              <div className="p-space-lg lg:p-margin-md rounded-2xl bg-surface-container-lowest border border-surface-container shadow-sm flex flex-col gap-space-md">
                <div className="max-w-4xl flex flex-col gap-space-xs">
                  <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">STRATEGIC VALUE</span>
                  <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">
                    Benefits of SchoolsOS Profile & Settings
                  </h2>
                  <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed mt-2">
                    <p>
                      SchoolsOS Profile & Settings gives teachers a central location for reviewing and managing information associated with their account.
                    </p>
                    <p>
                      Users can view contact and personal details, check transport information, access KRA information, switch linked accounts where applicable, review app information, and update their password.
                    </p>
                    <p>
                      Keeping these settings together makes the teacher account easier to understand and manage within the SchoolsOS mobile experience.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-md pt-4 border-t border-surface-container">
                  {benefits.map((benefit, idx) => (
                    <div 
                      key={idx}
                      className="p-space-md rounded-xl bg-surface-container-low/60 border border-surface-container space-y-2"
                    >
                      <div className="flex items-center gap-2 text-[#f48120]">
                        <CheckCircle2 className="w-5 h-5 shrink-0" />
                        <h3 className="font-title-sm text-sm font-bold text-on-surface">
                          {benefit.title}
                        </h3>
                      </div>
                      <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed pl-7">
                        {benefit.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Frequently Asked Questions Section */}
          <section className="w-full py-margin-lg bg-surface-container-low/70 border-t border-surface-container" id="faqs">
            <div className="max-w-4xl mx-auto px-margin flex flex-col gap-space-xl">
              
              {/* Section Header */}
              <div className="text-center flex flex-col items-center gap-space-xs max-w-2xl mx-auto">
                <span className="px-space-md py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-xs text-label-xs font-bold uppercase tracking-wider">
                  FREQUENTLY ASKED QUESTIONS
                </span>
                <h2 className="font-headline-lg text-headline-lg font-extrabold text-on-surface tracking-tight">
                  Frequently Asked Questions
                </h2>
              </div>

              {/* Accordion List */}
              <div className="flex flex-col gap-space-md">
                {faqItems.map((faq, index) => {
                  const isOpen = openFaq === index;
                  const IconComponent = faq.icon;
                  return (
                    <div
                      key={index}
                      className={`rounded-2xl transition-all duration-300 overflow-hidden border ${
                        isOpen
                          ? "bg-surface-container-lowest border-primary-container/40 shadow-md ring-1 ring-primary-container/20"
                          : "bg-surface-container-lowest border-surface-container hover:border-surface-container-high shadow-sm"
                      }`}
                    >
                      <button
                        onClick={() => toggleFaq(index)}
                        className="w-full p-space-lg text-left flex items-center justify-between gap-space-md transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-space-md">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                              isOpen
                                ? "bg-primary-container text-white shadow-xs"
                                : "bg-surface-container-low text-primary"
                            }`}
                          >
                            <IconComponent className={`w-5 h-5 ${isOpen ? "text-white" : "text-[#f48120]"}`} />
                          </div>
                          <h3 className="font-title-md text-title-md font-bold text-on-surface">
                            {faq.question}
                          </h3>
                        </div>
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                            isOpen
                              ? "bg-primary-fixed text-primary rotate-180"
                              : "bg-surface-container text-on-surface-variant"
                          }`}
                        >
                          <ChevronDown className="w-5 h-5" />
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-space-lg pb-space-lg pt-0 border-t border-surface-container-low/60 mt-space-xs">
                          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed pt-space-md pl-14">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* CTA Banner Section */}
          <section className="w-full py-margin-lg bg-surface-container-low">
            <div className="max-w-7xl mx-auto px-margin">
              <div className="relative rounded-xl bg-gray-900 text-white p-space-lg lg:p-margin-md overflow-hidden shadow-xl">
                <div className="relative z-10 max-w-3xl flex flex-col gap-space-md">
                  <h2 className="font-headline-lg text-headline-lg font-extrabold tracking-tight leading-tight text-white">
                    Manage Your SchoolsOS Profile from One Place
                  </h2>
                  <p className="font-body-lg text-body-lg text-gray-300 leading-relaxed">
                    Keep important teacher account information easy to access through one profile. With SchoolsOS Profile & Settings, teachers can review personal and contact information, check transport and KRA details, switch linked accounts where applicable, access app information, and update their password from the mobile interface.
                  </p>
                  <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
                    <Link href="/contact" className="px-space-xl py-space-md rounded-lg bg-[#f48120] text-white font-title-sm text-title-sm font-bold shadow-md hover:bg-[#d97018] transition-all active:scale-[0.98] flex items-center gap-2">
                      <Calendar className="w-5 h-5" /> Book a SchoolsOS Demo
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>
    </>
  );
}
