"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Home, 
  ChevronRight, 
  ChevronDown,
  Calendar, 
  Vote, 
  Search, 
  FileText, 
  CheckSquare, 
  Send, 
  CheckCircle2, 
  Clock, 
  Smartphone,
  Eye,
  X,
  Maximize2,
  Image as ImageIcon
} from 'lucide-react';

interface StepImagePlaceholderProps {
  stepNum: number;
  title: string;
  src: string;
  onOpenZoom?: (src: string, title: string) => void;
}

function StepImagePlaceholder({ stepNum, title, src, onOpenZoom }: StepImagePlaceholderProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div className="w-full bg-surface-container-low p-3 sm:p-4 rounded-2xl flex flex-col items-center justify-center border border-surface-container overflow-hidden shadow-xs">
      {/* Sleek Browser / Window Frame Mockup Header */}
      <div className="w-full flex items-center justify-between pb-2 mb-2 border-b border-surface-container px-1">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80 inline-block"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80 inline-block"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80 inline-block"></span>
        </div>
        <div className="text-[11px] font-mono text-on-surface-variant/70 truncate max-w-[200px] sm:max-w-xs">
          SchoolsOS • Step {stepNum}: Cast Your Vote
        </div>
        <div className="flex items-center text-on-surface-variant/50">
          <Maximize2 className="w-3.5 h-3.5" />
        </div>
      </div>

      {!imageError ? (
        <div 
          onClick={() => onOpenZoom && onOpenZoom(src, `Step ${stepNum}: ${title}`)}
          className="relative w-full flex items-center justify-center group cursor-zoom-in overflow-hidden rounded-xl bg-surface-container-lowest"
        >
          <img
            src={src}
            alt={`Step ${stepNum}: ${title}`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            className={`w-full max-h-[340px] sm:max-h-[380px] object-contain rounded-xl border border-surface-container/60 transition-all duration-300 group-hover:scale-[1.02] ${
              imageLoaded ? "opacity-100" : "opacity-0 absolute"
            }`}
          />

          {/* Zoom Overlay Hint */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100 rounded-xl pointer-events-none">
            <span className="px-3 py-1.5 rounded-full bg-black/75 text-white text-xs font-medium flex items-center gap-1.5 shadow-lg backdrop-blur-xs">
              <Eye className="w-3.5 h-3.5" />
              <span>Click to view full screen</span>
            </span>
          </div>

          {!imageLoaded && (
            <div className="w-full aspect-[16/10] min-h-[220px] rounded-xl border-2 border-dashed border-[#f48120]/30 bg-surface-container-lowest/80 flex flex-col items-center justify-center p-6 text-center transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#f48120]/10 text-[#f48120] flex items-center justify-center mb-2.5 shadow-xs">
                <ImageIcon className="w-6 h-6 animate-pulse" />
              </div>
              <span className="font-label-xs text-xs uppercase tracking-wider font-bold text-[#f48120]">
                Step {stepNum} UI Screenshot
              </span>
              <p className="text-xs text-on-surface-variant mt-1.5 max-w-xs font-medium">
                {title}
              </p>
              <div className="mt-3 px-2.5 py-1 rounded-md bg-surface-container text-[11px] font-mono text-on-surface-variant border border-surface-container-high/60">
                Asset: {src}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="w-full aspect-[16/10] min-h-[220px] rounded-xl border-2 border-dashed border-[#f48120]/30 bg-surface-container-lowest/80 flex flex-col items-center justify-center p-6 text-center">
          <p className="text-xs text-red-500 font-medium">Failed to load screenshot</p>
          <span className="text-[11px] font-mono text-on-surface-variant mt-1">{src}</span>
        </div>
      )}
    </div>
  );
}

interface SchoolPollFrameworkProps {
  onTabChange?: (tab: string) => void;
  activeTab?: string;
}

export default function SchoolPollFramework({ onTabChange, activeTab = "school-polls" }: SchoolPollFrameworkProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqItems = [
    {
      question: "What is the SchoolsOS Poll feature?",
      answer: "SchoolsOS Poll is a feature within the Communications module that allows users to view existing polls, select an option, and submit their response.",
      icon: Vote
    },
    {
      question: "Where can users find polls in SchoolsOS?",
      answer: "Polls are available in the Poll section under Communications. The training material confirms that existing polls can be viewed from the Poll tab.",
      icon: Search
    },
    {
      question: "Can users view all available polls?",
      answer: "Yes. SchoolsOS provides a list of existing polls that users can access from the Poll tab.",
      icon: FileText
    },
    {
      question: "How do users respond to a poll?",
      answer: "Users open the required poll, choose one of the available options, and submit the selected response using the Submit button.",
      icon: CheckSquare
    },
    {
      question: "Can users see whether they have already submitted a poll?",
      answer: "The SchoolsOS Poll list includes an Is Submitted field, allowing users to see the submission status of the poll.",
      icon: CheckCircle2
    },
    {
      question: "Does SchoolsOS show when a poll was submitted?",
      answer: "The Poll interface includes a Submitted At field for poll submission information.",
      icon: Clock
    },
    {
      question: "Can users search for a poll?",
      answer: "The SchoolsOS Poll interface shown in the training material contains a search field that can be used to locate a poll from the available list.",
      icon: Search
    },
    {
      question: "Can users view their poll status after submission?",
      answer: "Yes. The SchoolsOS training material confirms that users can view the updated poll status after submitting a response.",
      icon: Eye
    },
    {
      question: "Are polls available on the SchoolsOS mobile interface?",
      answer: "Yes. The mobile workflow allows users to view existing polls, choose an option, submit a poll, and review the updated status.",
      icon: Smartphone
    },
    {
      question: "Is Poll part of the SchoolsOS Communications module?",
      answer: "Yes. Poll is included within the Communications area alongside Circulars and Messages, as shown in the SchoolsOS interface.",
      icon: Send
    }
  ];

  const [zoomModal, setZoomModal] = useState<{ isOpen: boolean; src: string; title: string }>({
    isOpen: false,
    src: '',
    title: '',
  });

  const openZoom = (src: string, title: string) => {
    setZoomModal({ isOpen: true, src, title });
  };

  const closeZoom = () => {
    setZoomModal({ isOpen: false, src: '', title: '' });
  };

  return (
    <div className="bg-background font-body-md text-on-surface min-h-screen">
      {/* Lightbox Zoom Modal */}
      {zoomModal.isOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
          onClick={closeZoom}
        >
          <div 
            className="relative max-w-5xl w-full bg-surface-container-lowest rounded-2xl shadow-2xl overflow-hidden border border-surface-container flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-surface-container bg-surface-container-low">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#f48120]"></span>
                <h3 className="font-title-sm text-sm font-bold text-on-surface">
                  {zoomModal.title}
                </h3>
              </div>
              <button 
                onClick={closeZoom}
                className="p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
                aria-label="Close image modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 sm:p-6 bg-surface-container-lowest flex items-center justify-center max-h-[80vh] overflow-auto">
              <img 
                src={zoomModal.src} 
                alt={zoomModal.title} 
                className="w-auto h-auto max-h-[75vh] max-w-full object-contain rounded-lg shadow-sm"
              />
            </div>
          </div>
        </div>
      )}

      {/* SEO JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "SoftwareApplication",
                "name": "SchoolsOS School Poll Management System",
                "operatingSystem": "Web-based, Android, iOS",
                "applicationCategory": "EducationalApplication",
                "description": "View and respond to school polls with SchoolsOS. Access active polls, select an option, submit your response and check poll submission status easily.",
                "offers": {
                  "@type": "Offer",
                  "price": "0",
                  "priceCurrency": "USD"
                }
              },
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://yourwebsite.com/"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "SchoolsOS",
                    "item": "https://yourwebsite.com/SchoolsOS"
                  },
                  {
                    "@type": "ListItem",
                    "position": 3,
                    "name": "School Polls",
                    "item": "https://yourwebsite.com/framework?section=school-polls"
                  }
                ]
              },
              {
                "@type": "FAQPage",
                "mainEntity": faqItems.map(item => ({
                  "@type": "Question",
                  "name": item.question,
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": item.answer
                  }
                }))
              }
            ]
          })
        }}
      />

      <main className="w-full pt-6 bg-background">
        <div className="flex flex-col w-full">



          {/* Top Breadcrumb & Hero Area */}
          <section className="relative w-full overflow-hidden bg-surface py-margin-md lg:py-margin-lg">
            <div className="absolute -top-32 right-0 w-[550px] h-[550px] bg-gradient-to-br from-primary-fixed/25 via-primary-container/10 to-transparent rounded-full blur-3xl pointer-events-none -z-0"></div>
            
            <div className="max-w-7xl mx-auto px-margin relative z-10 flex flex-col gap-space-lg">
              {/* Breadcrumb Bar */}
              <div className="flex flex-wrap items-center justify-between gap-space-sm">
                <nav aria-label="Breadcrumb" className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant">
                  <Link className="hover:text-primary transition-colors flex items-center gap-1" href="/">
                    <Home className="w-4 h-4" />
                    Home
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 text-outline-variant" />
                  <Link className="hover:text-primary transition-colors" href="/SchoolsOS#schoolos-in-action">SchoolsOS</Link>
                  <ChevronRight className="w-3.5 h-3.5 text-outline-variant" />
                  <span className="text-primary font-bold">Feature: School Polls</span>
                </nav>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest shadow-sm border border-surface-container">
                  <span className="w-2 h-2 rounded-full bg-[#f48120] animate-pulse"></span>
                  <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-extrabold">SchoolsOS Communication Hub • Digital Polling</span>
                </div>
              </div>

              {/* Hero Header & Copy */}
              <div className="flex flex-col gap-space-md max-w-4xl">
                <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface font-extrabold leading-tight">
                  School Poll Management System <span className="text-[#f48120]">for</span> Easy Digital Participation
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                  View and respond to school polls with SchoolsOS. Access active polls, select an option, submit your response and check poll submission status easily.
                </p>
                <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed pt-space-xs">
                  <p>
                    Schools often need a simple way to collect responses from teachers and other users on questions, choices, or school-related topics.
                  </p>
                  <p>
                    The SchoolsOS Poll feature provides users with one organized place to view available polls, open a poll, select an option, submit their response, and check the poll status after submission.
                  </p>
                  <p>
                    Polls are available within the SchoolsOS Communications module, alongside Circulars and Messages. The training material confirms that users can view existing polls from the Poll tab and submit their selected option.
                  </p>
                </div>
              </div>

              {/* Center School Polls Overview Image */}
              <div className="w-full mt-space-md flex justify-center">
                <div className="w-full rounded-2xl overflow-hidden bg-surface-container-lowest border border-surface-container shadow-sm p-2 sm:p-4">
                  <img 
                    src="/Schoolos Section/School Polls/overview.png" 
                    alt="SchoolsOS School Poll Management Overview" 
                    className="w-full h-auto object-contain rounded-xl"
                  />
                </div>
              </div>

            </div>
          </section>

          {/* Module Overview Section */}
          <section className="w-full py-margin-lg bg-surface-container-low" id="overview">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-md max-w-4xl">
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  What is the <span className="text-[#f48120]">SchoolsOS Poll Feature</span>?
                </h2>
                <div className="space-y-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                  <p>
                    SchoolsOS Poll is a digital polling feature that allows users to access existing school polls and submit a response from the SchoolsOS platform.
                  </p>
                  <p>
                    Available polls appear in a dedicated Poll section. Users can open a poll, review the available choices, select their preferred option, and submit their response.
                  </p>
                  <p>
                    The SchoolsOS training material describes the workflow clearly: recent polls are listed for users to view, and the desired option can be selected and submitted using the Submit button.
                  </p>
                  <p>
                    This gives schools a structured way to collect responses without requiring users to move outside the school management platform.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Key Features Section */}
          <section className="w-full py-margin-lg bg-surface" id="features">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-xs max-w-3xl">
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  Key Features of SchoolsOS Polls
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between border border-surface-container hover:shadow-md transition-shadow">
                  <div className="flex flex-col gap-space-sm">
                    <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                      <Vote className="w-6 h-6" />
                    </div>
                    <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Poll List</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      Displays existing polls available to the user.
                    </p>
                  </div>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between border border-surface-container hover:shadow-md transition-shadow">
                  <div className="flex flex-col gap-space-sm">
                    <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                      <Search className="w-6 h-6" />
                    </div>
                    <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Poll Search</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      Helps users locate a poll from the available records.
                    </p>
                  </div>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between border border-surface-container hover:shadow-md transition-shadow">
                  <div className="flex flex-col gap-space-sm">
                    <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                      <FileText className="w-6 h-6" />
                    </div>
                    <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Poll Details</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      Opens the selected poll and its response options.
                    </p>
                  </div>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between border border-surface-container hover:shadow-md transition-shadow">
                  <div className="flex flex-col gap-space-sm">
                    <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                      <CheckSquare className="w-6 h-6" />
                    </div>
                    <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Option Selection</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      Allows the user to choose from the available answers.
                    </p>
                  </div>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between border border-surface-container hover:shadow-md transition-shadow">
                  <div className="flex flex-col gap-space-sm">
                    <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                      <Send className="w-6 h-6" />
                    </div>
                    <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Poll Submission</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      Submits the selected response through the platform.
                    </p>
                  </div>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between border border-surface-container hover:shadow-md transition-shadow">
                  <div className="flex flex-col gap-space-sm">
                    <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Submission Status</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      Indicates whether the poll has been submitted.
                    </p>
                  </div>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between border border-surface-container hover:shadow-md transition-shadow">
                  <div className="flex flex-col gap-space-sm">
                    <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                      <Clock className="w-6 h-6" />
                    </div>
                    <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Submission Date</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      Provides a place for submitted poll information.
                    </p>
                  </div>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between border border-surface-container hover:shadow-md transition-shadow">
                  <div className="flex flex-col gap-space-sm">
                    <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                      <Vote className="w-6 h-6" />
                    </div>
                    <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Result Status</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      The poll list includes a Show Results status field.
                    </p>
                  </div>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between border border-surface-container hover:shadow-md transition-shadow">
                  <div className="flex flex-col gap-space-sm">
                    <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                      <Smartphone className="w-6 h-6" />
                    </div>
                    <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Mobile Poll Access</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      Existing polls can also be accessed and submitted through the mobile workflow.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Walkthrough Section: How to Use Polls in SchoolsOS */}
          <section className="w-full py-margin-lg bg-surface-container-low" id="walkthrough">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-xs max-w-3xl">
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  How to Use Polls in SchoolsOS
                </h2>
              </div>

              <div className="flex flex-col gap-space-md">
                {/* Step 1 */}
                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm border border-surface-container flex flex-col lg:flex-row gap-space-lg items-start lg:items-center justify-between">
                  <div className="flex items-start gap-space-md max-w-3xl">
                    <div className="w-10 h-10 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-title-sm shrink-0 shadow-sm">
                      1
                    </div>
                    <div>
                      <h3 className="font-title-lg text-title-lg text-on-surface font-bold mb-space-xs">Open the Poll Section</h3>
                      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        Go to Communications and select Poll. The Poll screen displays the polls currently available to the user. The SchoolsOS training material describes this page as the area where recent polls are listed and can be viewed.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm border border-surface-container flex flex-col lg:flex-row gap-space-lg items-start lg:items-center justify-between">
                  <div className="flex items-start gap-space-md max-w-3xl">
                    <div className="w-10 h-10 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-title-sm shrink-0 shadow-sm">
                      2
                    </div>
                    <div>
                      <h3 className="font-title-lg text-title-lg text-on-surface font-bold mb-space-xs">Review the Available Polls</h3>
                      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        The Poll list provides information that helps users understand the current status of each poll. The interface shown in SchoolsOS contains fields such as Poll Name, Poll To, Created At, Is Submitted, Submitted At, and Show Results. This allows users to check whether they have already responded to a poll before opening it.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm border border-surface-container flex flex-col lg:flex-row gap-space-lg items-start lg:items-center justify-between">
                  <div className="flex items-start gap-space-md max-w-3xl">
                    <div className="w-10 h-10 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-title-sm shrink-0 shadow-sm">
                      3
                    </div>
                    <div>
                      <h3 className="font-title-lg text-title-lg text-on-surface font-bold mb-space-xs">Open the Required Poll</h3>
                      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        Select the required poll and use the View action. The selected poll opens on a dedicated screen where the poll question or topic and its available choices can be reviewed.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="p-space-lg sm:p-space-xl rounded-2xl bg-surface-container-lowest shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container hover:shadow-md transition-shadow">
                  <div className="lg:col-span-6 flex flex-col gap-space-md">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-8 h-8 rounded-full bg-[#f48120] text-white font-bold flex items-center justify-center text-xs shadow-xs shrink-0">
                        4
                      </span>
                      <span className="font-label-xs text-xs uppercase tracking-wider text-primary font-bold">
                        Step 4: Voting & Option Selection
                      </span>
                    </div>
                    <h3 className="font-headline-sm text-lg sm:text-xl text-on-surface font-bold">
                      Select an Option
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      <p>
                        Review the available options and choose the response you want to submit. The selected option is visually highlighted in real time with an active checkmark before submission.
                      </p>
                      <p>
                        SchoolsOS specifically documents that users can select their desired option before submitting the poll, ensuring clear visual confirmation of their choice before recording their vote.
                      </p>
                    </div>

                    {/* Highlights tags */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface-container-low text-on-surface text-xs font-medium border border-surface-container">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#f48120]" />
                        Active Option Highlight
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface-container-low text-on-surface text-xs font-medium border border-surface-container">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#f48120]" />
                        One-Click Choice Selection
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface-container-low text-on-surface text-xs font-medium border border-surface-container">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#f48120]" />
                        Instant Visual Confirmation
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <StepImagePlaceholder
                      stepNum={4}
                      title="Select an Option — Cast Your Vote"
                      src="/Schoolos Section/School Polls/step-4.png"
                      onOpenZoom={openZoom}
                    />
                  </div>
                </div>

                {/* Step 5 */}
                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm border border-surface-container flex flex-col lg:flex-row gap-space-lg items-start lg:items-center justify-between">
                  <div className="flex items-start gap-space-md max-w-3xl">
                    <div className="w-10 h-10 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-title-sm shrink-0 shadow-sm">
                      5
                    </div>
                    <div>
                      <h3 className="font-title-lg text-title-lg text-on-surface font-bold mb-space-xs">Submit Your Response</h3>
                      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        After selecting an option, click Submit Vote to submit the response. The selected option is then recorded through the poll workflow. SchoolsOS documentation confirms that the selected option can be submitted using the Submit button.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Step 6 */}
                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm border border-surface-container flex flex-col lg:flex-row gap-space-lg items-start lg:items-center justify-between">
                  <div className="flex items-start gap-space-md max-w-3xl">
                    <div className="w-10 h-10 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-title-sm shrink-0 shadow-sm">
                      6
                    </div>
                    <div>
                      <h3 className="font-title-lg text-title-lg text-on-surface font-bold mb-space-xs">Check the Updated Poll Status</h3>
                      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        After submission, users can return to the Poll section and view the updated poll status. The SchoolsOS mobile workflow also confirms that users can view the updated status after submitting their poll response.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Deep Dive Cards */}
          <section className="w-full py-margin-lg bg-surface" id="deep-dive">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-lg">
                {/* Deep Dive 1 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm border border-surface-container flex flex-col gap-space-sm">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    View All Available School Polls in One Place
                  </h3>
                  <div className="space-y-space-xs text-on-surface-variant font-body-md text-body-md leading-relaxed">
                    <p>The Poll tab gives users a centralized view of the polls available to them.</p>
                    <p>Instead of accessing separate links or communication channels, users can open the Poll section within SchoolsOS and review the existing poll records.</p>
                    <p>The training documentation specifically states that users can view all existing polls from the Poll tab.</p>
                    <p>This keeps school polling connected with the wider Communications module.</p>
                  </div>
                </div>

                {/* Deep Dive 2 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm border border-surface-container flex flex-col gap-space-sm">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Check Whether a Poll Has Been Submitted
                  </h3>
                  <div className="space-y-space-xs text-on-surface-variant font-body-md text-body-md leading-relaxed">
                    <p>The Poll list helps users distinguish between polls that have and have not yet been submitted.</p>
                    <p>The SchoolsOS interface includes an Is Submitted field along with a Submitted At field.</p>
                    <p>This makes it easier for users to understand their current response status directly from the Poll page.</p>
                  </div>
                </div>

                {/* Deep Dive 3 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm border border-surface-container flex flex-col gap-space-sm">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Choose and Submit a Poll Option
                  </h3>
                  <div className="space-y-space-xs text-on-surface-variant font-body-md text-body-md leading-relaxed">
                    <p>Once a poll is opened, users can review its available response options.</p>
                    <p>Selecting an answer marks that option as selected before the vote is submitted.</p>
                    <p>The Poll Submission screen then provides a Submit Vote button to complete the response.</p>
                    <p>This creates a simple flow from viewing the poll to choosing and submitting an answer.</p>
                  </div>
                </div>

                {/* Deep Dive 4 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm border border-surface-container flex flex-col gap-space-sm">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Polls as Part of School Communication
                  </h3>
                  <div className="space-y-space-xs text-on-surface-variant font-body-md text-body-md leading-relaxed">
                    <p>Polls sit within the SchoolsOS Communications section alongside Circulars and Messages.</p>
                    <p>Circulars can be used to access published school information, Messages support direct communication, and Polls provide a way for users to respond to a predefined choice.</p>
                    <p>Together, these functions give school users different ways to receive information and participate in communication from within SchoolsOS.</p>
                  </div>
                </div>

                {/* Deep Dive 5 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm border border-surface-container flex flex-col gap-space-sm">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Access and Submit Polls on Mobile
                  </h3>
                  <div className="space-y-space-xs text-on-surface-variant font-body-md text-body-md leading-relaxed">
                    <p>SchoolsOS also supports polls through its mobile workflow.</p>
                    <p>Users can access existing polls from the Poll tab, select an available option, submit their response, and view the updated poll status after submission.</p>
                    <p>This makes the Poll feature accessible to users who are working through the SchoolsOS mobile interface.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="w-full py-margin-lg bg-surface-container-low" id="benefits">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-md max-w-4xl">
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  Benefits of SchoolsOS Polls
                </h2>
                <div className="space-y-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                  <p>
                    SchoolsOS Polls provide a simple digital workflow for viewing and responding to school polls.
                  </p>
                  <p>
                    Users can see available polls in one place, identify whether a poll has already been submitted, open the required poll, choose an option, and submit the response through the same platform.
                  </p>
                  <p>
                    By keeping polls inside the Communications module, SchoolsOS connects digital participation with the school's existing communication workflow.
                  </p>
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
                          : "bg-surface-container-lowest border-surface-container hover:border-surface-container-high shadow-xs"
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
                            <IconComponent className="w-5 h-5 text-[#f48120]" />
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

          {/* CTA Banner */}
          <section className="w-full py-margin-lg bg-surface">
            <div className="max-w-7xl mx-auto px-margin">
              <div className="relative rounded-xl bg-gray-900 text-white p-space-lg lg:p-margin-md overflow-hidden shadow-xl">
                <div className="relative z-10 max-w-3xl flex flex-col gap-space-md">
                  <h2 className="font-headline-lg text-headline-lg font-extrabold tracking-tight leading-tight text-white">
                    Make School Poll Participation Simple with SchoolsOS
                  </h2>
                  <p className="font-body-lg text-body-lg text-gray-300 leading-relaxed">
                    Give users a straightforward way to access and respond to school polls from one connected platform. With SchoolsOS Polls, users can view available polls, choose an option, submit their response, and check the updated submission status through web and mobile workflows.
                  </p>
                  <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
                    <Link href="/SchoolsOS" className="px-space-xl py-space-md rounded-lg bg-[#f48120] text-white font-title-sm text-title-sm font-bold shadow-md hover:bg-[#d97018] transition-all active:scale-[0.98] flex items-center gap-2">
                      <Calendar className="w-5 h-5" /> Book a SchoolsOS Demo
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
