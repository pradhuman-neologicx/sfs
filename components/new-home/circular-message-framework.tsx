"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Home, 
  ChevronRight, 
  Calendar, 
  Bell, 
  Send, 
  Inbox, 
  Mail, 
  Plus, 
  FileText, 
  ListOrdered,
  ChevronDown,
  MessageSquare,
  Users,
  HelpCircle,
  Smartphone
} from 'lucide-react';

interface CircularMessageFrameworkProps {
  onTabChange?: (tab: string) => void;
  activeTab?: string;
}

export default function CircularMessageFramework({ onTabChange, activeTab = "circular-messages" }: CircularMessageFrameworkProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqItems = [
    {
      question: "What is the SchoolsOS Circular & Messages feature?",
      answer: "SchoolsOS Circular & Messages is part of the Communications module. It allows users to view published circulars and manage received, sent, and newly created messages.",
      icon: MessageSquare
    },
    {
      question: "Can teachers view all published circulars?",
      answer: "Yes. The Circulars section displays published circulars and provides an option to open individual circular details.",
      icon: ListOrdered
    },
    {
      question: "Can circular attachments be viewed in SchoolsOS?",
      answer: "Yes. The circular details screen allows users to view the details and attachments associated with a circular.",
      icon: FileText
    },
    {
      question: "Can teachers receive messages in SchoolsOS?",
      answer: "Yes. Messages received by teachers are displayed in the Inbox section of the Messages module.",
      icon: Inbox
    },
    {
      question: "Can teachers reply to student messages?",
      answer: "Yes. SchoolsOS allows teachers to reply to student messages from the message view when replies are available.",
      icon: Send
    },
    {
      question: "Can teachers create new messages?",
      answer: "Yes. Class teachers can create new messages within the SchoolsOS Communications module.",
      icon: Plus
    },
    {
      question: "Who can teachers send messages to?",
      answer: "The SchoolsOS training material shows that class teachers can create messages for either staff or students.",
      icon: Users
    },
    {
      question: "Can replies be disabled for a message?",
      answer: "Yes. While creating a message, the teacher can enable or disable the reply option.",
      icon: HelpCircle
    },
    {
      question: "Can teachers view previously sent messages?",
      answer: "Yes. Messages sent by a teacher are available in the Sent tab, where they can be reviewed.",
      icon: Mail
    },
    {
      question: "Are Circulars and Messages available on mobile?",
      answer: "Yes. SchoolsOS mobile workflows support viewing circulars and accessing messages. Users can view received messages, switch between Inbox and Sent, review sent messages, and create new messages.",
      icon: Smartphone
    }
  ];

  return (
    <div className="bg-background font-body-md text-on-surface min-h-screen">
      {/* SEO JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "SoftwareApplication",
                "name": "SchoolsOS School Circular & Messaging System",
                "operatingSystem": "Web-based, Android, iOS",
                "applicationCategory": "EducationalApplication",
                "description": "Manage school circulars and messages with SchoolsOS. View circulars, attachments, inbox and sent messages, reply to users, and create messages easily.",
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
                    "name": "Circular & Messages",
                    "item": "https://yourwebsite.com/framework?section=circular-messages"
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
                  <span className="text-primary font-bold">Feature: Circular & Messages</span>
                </nav>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest shadow-sm border border-surface-container">
                  <span className="w-2 h-2 rounded-full bg-[#f48120] animate-pulse"></span>
                  <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-extrabold">SchoolsOS Communication Hub • Circular & Messaging</span>
                </div>
              </div>

              {/* Hero Header & Copy */}
              <div className="flex flex-col gap-space-md max-w-4xl">
                <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface font-extrabold leading-tight">
                  School Circular & Messaging System <span className="text-[#f48120]">for</span> Better Communication
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                  Manage school circulars and messages with SchoolsOS. View circulars, attachments, inbox and sent messages, reply to users, and create messages easily.
                </p>
                <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed pt-space-xs">
                  <p>
                    Clear communication is essential for keeping teachers, students, staff, and school teams informed.
                  </p>
                  <p>
                    SchoolsOS Circular & Messages brings important school communication into one organized module where authorized users can view published circulars, open circular details and attachments, receive messages, reply to messages, create new messages, and review sent communication.
                  </p>
                  <p>
                    The SchoolsOS Communications module includes dedicated areas for Circulars, Messages, and Polls, helping users access different types of school communication from one place.
                  </p>
                </div>
              </div>

              {/* Center Circular & Messaging Overview Image */}
              <div className="w-full mt-space-md flex justify-center">
                <div className="w-full rounded-2xl overflow-hidden bg-surface-container-lowest border border-surface-container shadow-sm p-2 sm:p-4">
                  <img 
                    src="/Schoolos Section/Circular & Messaging/overview.png" 
                    alt="SchoolsOS School Circular & Messaging Overview" 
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
                  What is the <span className="text-[#f48120]">SchoolsOS Circular & Messages System</span>?
                </h2>
                <div className="space-y-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                  <p>
                    SchoolsOS Circular & Messages is a school communication feature designed to help users access official circulars and exchange messages through the school platform.
                  </p>
                  <p>
                    Circulars can be viewed from a published list, while the Messages section provides separate Inbox and Sent areas for managing received and outgoing communication.
                  </p>
                  <p>
                    Teachers can also create messages for staff or students and control whether recipients are allowed to reply.
                  </p>
                  <p>
                    This creates a structured communication workflow inside SchoolsOS rather than relying on separate channels for everyday school communication.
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
                  Key Features of Circular & Messages
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-sm border border-surface-container hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                    <ListOrdered className="w-6 h-6" />
                  </div>
                  <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Published Circular List</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    SchoolsOS displays published circulars in an organized list. Users can view circular information such as the circular name, type, number, date, and recipient type before opening the circular for more details. The training material describes this area as a Circular List containing all published circulars with dates.
                  </p>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-sm border border-surface-container hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                    <FileText className="w-6 h-6" />
                  </div>
                  <h3 className="font-title-lg text-title-lg text-on-surface font-bold">View Circular Details</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    Users can open a circular to review its complete details. The circular view can include the circular content along with any associated attachments.
                  </p>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-sm border border-surface-container hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                    <Inbox className="w-6 h-6" />
                  </div>
                  <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Message Inbox</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    Received messages are organized inside the Inbox. Teachers can open messages from the inbox and review the communication they have received.
                  </p>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-sm border border-surface-container hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                    <Send className="w-6 h-6" />
                  </div>
                  <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Reply to Messages</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    SchoolsOS allows teachers to reply to student messages from within the message view. The reply area also supports attachments, as shown in the SchoolsOS interface.
                  </p>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-sm border border-surface-container hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                    <Plus className="w-6 h-6" />
                  </div>
                  <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Create New Messages</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    Class teachers can create new messages and send them to either staff or students. The system also provides an option to enable or disable replies for the message.
                  </p>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-sm border border-surface-container hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                    <Mail className="w-6 h-6" />
                  </div>
                  <h3 className="font-title-lg text-title-lg text-on-surface font-bold">Sent Messages</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    The Sent tab provides access to messages that have already been sent by the teacher. Users can open previously sent messages and review their details.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Walkthrough Section A: How to Use Circulars in SchoolsOS */}
          <section className="w-full py-margin-lg bg-surface-container-low" id="walkthrough-circulars">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-xs max-w-3xl">
                <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">CIRCULARS WALKTHROUGH & WORKFLOW</span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  How to Use Circulars in SchoolsOS
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Follow a simple step-by-step workflow to access published school circulars, review circular details, and view attached documents.
                </p>
              </div>

              {/* Steps Stack */}
              <div className="flex flex-col gap-gutter-lg">
                {/* Step 1 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container">
                  <div className="lg:col-span-8 flex flex-col gap-space-md">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">1</span>
                      <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 1: Open Section</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Open the Circulars Section
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>Open Communications from the SchoolsOS navigation menu and select Circulars.</p>
                      <p>The Circulars screen displays a list of published circulars.</p>
                      <p>The circular list includes published circulars and their dates, with a View option for opening individual circulars.</p>
                    </div>
                  </div>
                  {/* Step 1 Media Mock Container */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl flex items-center justify-center">
                    <img 
                      src="/Schoolos Section/Circular & Messaging/1/1.png" 
                      alt="Step 1: Open the Circulars Section" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                    />
                  </div>
                </div>

                {/* Step 2 - No Image Placeholder */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-md border border-surface-container">
                  <div className="flex items-center gap-space-sm">
                    <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">2</span>
                    <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 2: Locate Circular</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Find the Required Circular
                  </h3>
                  <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    <p>Users can review the list of circulars and identify the circular they want to read. The interface displays information such as:</p>
                    <ul className="space-y-1 pl-2 font-body-md text-body-md text-on-surface-variant my-1">
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#f48120]"></span><span>Circular name & type</span></li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#f48120]"></span><span>Circular number & date</span></li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#f48120]"></span><span>Recipient type</span></li>
                    </ul>
                    <p>This makes it easier to identify the relevant school communication before opening it.</p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container">
                  {/* Step 3 Media Mock Container */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl order-2 lg:order-1 flex items-center justify-center">
                    <img 
                      src="/Schoolos Section/Circular & Messaging/1/3.png" 
                      alt="Step 3: Open the Circular" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                    />
                  </div>
                  <div className="lg:col-span-8 flex flex-col gap-space-md order-1 lg:order-2">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">3</span>
                      <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 3: Open Details</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Open the Circular
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>Use the available View action to open the selected circular.</p>
                      <p>The Circular Details screen provides the content associated with that circular.</p>
                      <p>SchoolsOS allows users to view both the circular details and its attachments.</p>
                    </div>
                  </div>
                </div>

                {/* Step 4 - No Image Placeholder */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-md border border-surface-container">
                  <div className="flex items-center gap-space-sm">
                    <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">4</span>
                    <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 4: View Attachments</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    View Circular Attachments
                  </h3>
                  <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    <p>If an attachment has been included with the circular, it appears inside the circular details screen.</p>
                    <p>Users can access the associated file directly from the circular view.</p>
                    <p>This keeps the circular message and its supporting material together in one place.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Walkthrough Section B: How to Use Messages in SchoolsOS */}
          <section className="w-full py-margin-lg bg-surface" id="walkthrough-messages">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-xs max-w-3xl">
                <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">MESSAGES WALKTHROUGH & WORKFLOW</span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  How to Use Messages in SchoolsOS
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Follow a step-by-step process to navigate the message inbox, read received messages, and send replies.
                </p>
              </div>

              {/* Steps Stack */}
              <div className="flex flex-col gap-gutter-lg">
                {/* Step 1 - No Image Placeholder */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-md border border-surface-container">
                  <div className="flex items-center gap-space-sm">
                    <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">1</span>
                    <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 1: Open Messages</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Open Messages
                  </h3>
                  <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    <p>Go to Communications and select Message from the navigation sidebar.</p>
                    <p>The Messages area contains separate sections for Inbox and Sent communication.</p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container">
                  {/* Step 2 Media Mock Container */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl order-2 lg:order-1 flex items-center justify-center">
                    <img 
                      src="/Schoolos Section/Circular & Messaging/2/2.png" 
                      alt="Step 2: View Received Messages in the Inbox" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                    />
                  </div>
                  <div className="lg:col-span-8 flex flex-col gap-space-md order-1 lg:order-2">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">2</span>
                      <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 2: View Inbox</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      View Received Messages in the Inbox
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>The Inbox displays messages received by the teacher.</p>
                      <p>Users can review the available messages and open a specific message using the View action.</p>
                      <p>The SchoolsOS documentation confirms that received messages are visible in the Inbox and can be opened by the teacher.</p>
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container">
                  <div className="lg:col-span-8 flex flex-col gap-space-md">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">3</span>
                      <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 3: Read Message</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Open and Read a Message
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>Select the required message to open its detailed view.</p>
                      <p>The message screen displays the original communication along with information related to the sender and message content.</p>
                    </div>
                  </div>
                  {/* Step 3 Media Mock Container */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl flex items-center justify-center">
                    <img 
                      src="/Schoolos Section/Circular & Messaging/2/3.png" 
                      alt="Step 3: Open and Read a Message" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                    />
                  </div>
                </div>

                {/* Step 4 - No Image Placeholder */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-md border border-surface-container">
                  <div className="flex items-center gap-space-sm">
                    <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">4</span>
                    <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 4: Send Reply</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Reply to a Message
                  </h3>
                  <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    <p>When replies are available, the teacher can enter a response in the Reply to Message section.</p>
                    <p>An attachment can also be added to the reply before it is sent.</p>
                    <p>The SchoolsOS material specifically notes that teachers can reply to student messages directly from the Inbox.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Walkthrough Section C: How to Create a New Message */}
          <section className="w-full py-margin-lg bg-surface-container-low" id="walkthrough-create">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-xs max-w-3xl">
                <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">MESSAGE CREATION WALKTHROUGH & WORKFLOW</span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  How to Create a New Message
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Follow a simple step-by-step workflow to compose and send new messages to staff or students with tags, attachments, and reply options.
                </p>
              </div>

              {/* Steps Stack */}
              <div className="flex flex-col gap-gutter-lg">
                {/* Step 1 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container">
                  <div className="lg:col-span-8 flex flex-col gap-space-md">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">1</span>
                      <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 1: Start Message</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Click Create Message
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>From the Messages section, select Create Message.</p>
                      <p>The Create Message screen provides the fields needed to prepare a new communication.</p>
                      <p>Class teachers are able to create messages for staff or students.</p>
                    </div>
                  </div>
                  {/* Step 1 Media Mock Container */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl flex items-center justify-center">
                    <img 
                      src="/Schoolos Section/Circular & Messaging/3/1.png" 
                      alt="Step 1: Click Create Message" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                    />
                  </div>
                </div>

                {/* Step 2 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container">
                  {/* Step 2 Media Mock Container */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl order-2 lg:order-1 flex items-center justify-center">
                    <img 
                      src="/Schoolos Section/Circular & Messaging/3/2.png" 
                      alt="Step 2: Choose the Recipient Type" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                    />
                  </div>
                  <div className="lg:col-span-8 flex flex-col gap-space-md order-1 lg:order-2">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">2</span>
                      <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 2: Recipient Selection</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Choose the Recipient Type
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>Select who should receive the message.</p>
                      <p>The interface allows the teacher to choose between Staff and Student recipients.</p>
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container">
                  <div className="lg:col-span-8 flex flex-col gap-space-md">
                    <div className="flex items-center gap-space-sm">
                      <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">3</span>
                      <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 3: Select Tag</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      Select the Message Tag
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>Choose the relevant tag for the message. Available tag options include:</p>
                      <ul className="space-y-1 pl-2 font-body-md text-body-md text-on-surface-variant my-1">
                        <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#f48120]"></span><span>Information</span></li>
                        <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#f48120]"></span><span>Feedback</span></li>
                        <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#f48120]"></span><span>Others</span></li>
                      </ul>
                    </div>
                  </div>
                  {/* Step 3 Media Mock Container */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl flex items-center justify-center">
                    <img 
                      src="/Schoolos Section/Circular & Messaging/3/3.png" 
                      alt="Step 3: Select the Message Tag" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                    />
                  </div>
                </div>

                {/* Step 4 - No Image Placeholder */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-md border border-surface-container">
                  <div className="flex items-center gap-space-sm">
                    <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">4</span>
                    <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 4: Subject & Body</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Add the Subject and Message
                  </h3>
                  <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    <p>Enter a clear subject for communication.</p>
                    <p>Then add the required message in the Message Body area.</p>
                    <p>The message editor provides formatting controls for creating rich message content.</p>
                  </div>
                </div>

                {/* Step 5 - No Image Placeholder */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-md border border-surface-container">
                  <div className="flex items-center gap-space-sm">
                    <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">5</span>
                    <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 5: Attachments</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Add Attachments
                  </h3>
                  <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    <p>Attachments can be added to the message when supporting information or documents need to be shared.</p>
                    <p>This allows the message and relevant files to remain connected within the same communication.</p>
                  </div>
                </div>

                {/* Step 6 - No Image Placeholder */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-md border border-surface-container">
                  <div className="flex items-center gap-space-sm">
                    <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">6</span>
                    <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">Step 6: Reply Settings</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Choose Whether Replies Are Allowed
                  </h3>
                  <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    <p>The Create Message screen includes a <strong>Disable reply for this message</strong> option.</p>
                    <p>This gives the sender control over whether the communication should allow recipient responses.</p>
                    <p>The SchoolsOS documentation confirms that class teachers can enable or disable replies while creating messages.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Walkthrough Section D: View Sent Messages */}
          <section className="w-full py-margin-lg bg-surface" id="walkthrough-sent">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-xs max-w-3xl">
                <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">SENT MESSAGES WALKTHROUGH</span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                  View Sent Messages
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Access outgoing school communications and view individual message details along with recipient records.
                </p>
              </div>

              {/* Steps Stack */}
              <div className="flex flex-col gap-gutter-lg">
                {/* View Sent Messages */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container">
                  <div className="lg:col-span-8 flex flex-col gap-space-md">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      View Sent Messages
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>Messages that have already been sent can be accessed through the Sent tab.</p>
                      <p>This allows teachers to review their outgoing communication without mixing it with received messages.</p>
                      <p>The SchoolsOS training material states that messages sent by the teacher are visible in the Sent tab.</p>
                    </div>
                  </div>
                  {/* Step 1 Media Container Placeholder */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl flex items-center justify-center min-h-[220px]">
                    <img 
                      src="/Schoolos Section/Circular & Messaging/sent-messages.png" 
                      alt="View Sent Messages" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                      onError={(e) => {
                        // Fallback placeholder display if image is not uploaded yet
                        (e.target as HTMLElement).style.display = 'none';
                        (e.target as HTMLElement).parentElement!.classList.add('border-2', 'border-dashed', 'border-outline-variant');
                        (e.target as HTMLElement).parentElement!.innerHTML = '<div class="text-center text-on-surface-variant font-label-md p-4 flex flex-col items-center gap-2"><span class="text-xs font-bold uppercase tracking-wider text-primary">Image Placeholder</span><span class="text-xs text-outline">Add: /Schoolos Section/Circular & Messaging/sent-messages.png</span></div>';
                      }}
                    />
                  </div>
                </div>

                {/* View Sent Message Details */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container">
                  {/* Step 2 Media Container Placeholder */}
                  <div className="lg:col-span-4 bg-surface-container-low p-space-md rounded-xl order-2 lg:order-1 flex items-center justify-center min-h-[220px]">
                    <img 
                      src="/Schoolos Section/Circular & Messaging/sent-message-details.png" 
                      alt="View Sent Message Details" 
                      className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                      onError={(e) => {
                        // Fallback placeholder display if image is not uploaded yet
                        (e.target as HTMLElement).style.display = 'none';
                        (e.target as HTMLElement).parentElement!.classList.add('border-2', 'border-dashed', 'border-outline-variant');
                        (e.target as HTMLElement).parentElement!.innerHTML = '<div class="text-center text-on-surface-variant font-label-md p-4 flex flex-col items-center gap-2"><span class="text-xs font-bold uppercase tracking-wider text-primary">Image Placeholder</span><span class="text-xs text-outline">Add: /Schoolos Section/Circular & Messaging/sent-message-details.png</span></div>';
                      }}
                    />
                  </div>
                  <div className="lg:col-span-8 flex flex-col gap-space-md order-1 lg:order-2">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      View Sent Message Details
                    </h3>
                    <div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <p>Teachers can open an individual sent message to review its details.</p>
                      <p>The interface can display the original message together with recipient information.</p>
                      <p>This gives users a clear record of communication that has already been sent through the platform.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Deep Dive Cards */}
          <section className="w-full py-margin-lg bg-surface-container-low" id="deep-dive">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-lg">
                {/* Deep Dive 1 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm border border-surface-container flex flex-col gap-space-sm">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Manage School Circulars in One Place
                  </h3>
                  <div className="space-y-space-xs text-on-surface-variant font-body-md text-body-md leading-relaxed">
                    <p>School circulars often contain important information that needs to remain easy to find after it has been published.</p>
                    <p>SchoolsOS keeps published circulars in a dedicated Circulars section where users can review the available records and open the circular they need.</p>
                    <p>Circular details and attachments can then be accessed together from the same screen.</p>
                    <p>This provides a structured way to access school announcements and supporting documents.</p>
                  </div>
                </div>

                {/* Deep Dive 2 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm border border-surface-container flex flex-col gap-space-sm">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Organize Received and Sent Messages
                  </h3>
                  <div className="space-y-space-xs text-on-surface-variant font-body-md text-body-md leading-relaxed">
                    <p>SchoolsOS separates received and outgoing communication into Inbox and Sent tabs.</p>
                    <p>The Inbox allows users to access messages they have received, while the Sent area provides access to messages they have already sent.</p>
                    <p>Users can switch between Inbox and Sent in the SchoolsOS Messages workflow.</p>
                    <p>This makes it easier to distinguish incoming communication from messages that have already been shared.</p>
                  </div>
                </div>

                {/* Deep Dive 3 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm border border-surface-container flex flex-col gap-space-sm">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Communicate with Staff and Students
                  </h3>
                  <div className="space-y-space-xs text-on-surface-variant font-body-md text-body-md leading-relaxed">
                    <p>The Create Message feature allows class teachers to send messages to either staff members or students.</p>
                    <p>Teachers can add a subject, create the message body, include attachments, select a message category, and decide whether replies should be enabled.</p>
                    <p>This provides schools with a structured communication option directly within the SchoolsOS platform.</p>
                  </div>
                </div>

                {/* Deep Dive 4 */}
                <div className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm border border-surface-container flex flex-col gap-space-sm">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    View Circulars and Messages on Mobile
                  </h3>
                  <div className="space-y-space-xs text-on-surface-variant font-body-md text-body-md leading-relaxed">
                    <p>SchoolsOS also provides access to communication functions through its mobile workflow.</p>
                    <p>Users can access circulars from Recent Updates, where they can view available circulars.</p>
                    <p className="font-medium text-on-surface">The mobile Messages workflow allows users to:</p>
                    <ul className="space-y-1 pl-2">
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#f48120]"></span><span>View received messages in the Inbox</span></li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#f48120]"></span><span>Switch between Inbox and Sent</span></li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#f48120]"></span><span>View sent messages</span></li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#f48120]"></span><span>Create new messages</span></li>
                    </ul>
                    <p>This gives teachers another way to access school communication when they are away from the desktop interface.</p>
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
                  Benefits of SchoolsOS Circular & Messages
                </h2>
                <div className="space-y-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                  <p>
                    SchoolsOS Circular & Messages brings official circulars and direct communication into one structured module.
                  </p>
                  <p>
                    Teachers can review published circulars, access attachments, check incoming messages, reply when permitted, create new communication for staff or students, and review sent messages.
                  </p>
                  <p>
                    Keeping these functions together gives school users a clear place to access the communication relevant to their work.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Frequently Asked Questions Section */}
          <section className="w-full py-margin-lg bg-surface-container-low/70 border-t border-surface-container" id="faq">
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
                        onClick={() => setOpenFaq(isOpen ? null : index)}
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
                            <IconComponent className="w-5 h-5" />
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
                    Keep School Communication Organized with SchoolsOS
                  </h2>
                  <p className="font-body-lg text-body-lg text-gray-300 leading-relaxed">
                    Bring circulars and everyday school messaging into one connected communication system. With SchoolsOS Circular & Messages, teachers can access official circulars, view attachments, manage incoming and sent messages, reply to communication, and create new messages for staff or students.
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
