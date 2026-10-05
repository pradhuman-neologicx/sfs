"use client";

import React from 'react';
import Link from 'next/link';
import { 
  Home, 
  ChevronRight, 
  Calendar, 
  Vote, 
  Search, 
  FileText, 
  CheckSquare, 
  Send, 
  CheckCircle2, 
  Clock, 
  Smartphone
} from 'lucide-react';

interface SchoolPollFrameworkProps {
  onTabChange?: (tab: string) => void;
  activeTab?: string;
}

export default function SchoolPollFramework({ onTabChange, activeTab = "school-polls" }: SchoolPollFrameworkProps) {
  const faqItems = [
    {
      question: "What is the SchoolsOS Poll feature?",
      answer: "SchoolsOS Poll is a feature within the Communications module that allows users to view existing polls, select an option, and submit their response."
    },
    {
      question: "Where can users find polls in SchoolsOS?",
      answer: "Polls are available in the Poll section under Communications. The training material confirms that existing polls can be viewed from the Poll tab."
    },
    {
      question: "Can users view all available polls?",
      answer: "Yes. SchoolsOS provides a list of existing polls that users can access from the Poll tab."
    },
    {
      question: "How do users respond to a poll?",
      answer: "Users open the required poll, choose one of the available options, and submit the selected response using the Submit button."
    },
    {
      question: "Can users see whether they have already submitted a poll?",
      answer: "The SchoolsOS Poll list includes an Is Submitted field, allowing users to see the submission status of the poll."
    },
    {
      question: "Does SchoolsOS show when a poll was submitted?",
      answer: "The Poll interface includes a Submitted At field for poll submission information."
    },
    {
      question: "Can users search for a poll?",
      answer: "The SchoolsOS Poll interface shown in the training material contains a search field that can be used to locate a poll from the available list."
    },
    {
      question: "Can users view their poll status after submission?",
      answer: "Yes. The SchoolsOS training material confirms that users can view the updated poll status after submitting a response."
    },
    {
      question: "Are polls available on the SchoolsOS mobile interface?",
      answer: "Yes. The mobile workflow allows users to view existing polls, choose an option, submit a poll, and review the updated status."
    },
    {
      question: "Is Poll part of the SchoolsOS Communications module?",
      answer: "Yes. Poll is included within the Communications area alongside Circulars and Messages, as shown in the SchoolsOS interface."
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
                <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm border border-surface-container flex flex-col lg:flex-row gap-space-lg items-start lg:items-center justify-between">
                  <div className="flex items-start gap-space-md max-w-3xl">
                    <div className="w-10 h-10 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-title-sm shrink-0 shadow-sm">
                      4
                    </div>
                    <div>
                      <h3 className="font-title-lg text-title-lg text-on-surface font-bold mb-space-xs">Select an Option</h3>
                      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        Review the available options and choose the response you want to submit. The selected option is visually highlighted before submission. SchoolsOS specifically documents that users can select their desired option before submitting the poll.
                      </p>
                    </div>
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

          {/* FAQ Section */}
          <section className="w-full py-margin-lg bg-surface" id="faq">
            <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
              <div className="max-w-3xl flex flex-col gap-space-xs">
                <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">Frequently Asked Questions</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                {faqItems.map((item, idx) => (
                  <div key={idx} className="p-space-lg rounded-xl bg-surface-container-lowest border border-surface-container shadow-sm flex flex-col gap-space-xs">
                    <h3 className="font-title-sm text-title-sm font-bold text-on-surface flex items-start gap-2">
                      <span className="text-primary font-extrabold">{idx + 1}.</span> {item.question}
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed pl-5">
                      {item.answer}
                    </p>
                  </div>
                ))}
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
