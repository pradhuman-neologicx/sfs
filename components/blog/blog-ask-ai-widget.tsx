"use client"

import React, { useState } from "react"
import { Bot, Sparkles, X, Send, ArrowRight, CornerDownLeft, MessageSquare } from "lucide-react"

interface Message {
  role: "user" | "assistant"
  text: string
}

const KNOWLEDGE_BASE_ANSWERS: Record<string, string> = {
  "what is school for schools":
    "School For Schools is an education technology company focused on helping schools bring technology and learning together. Through SchoolsOS, its school management ecosystem, it aims to make everyday school operations simpler, more connected and easier for administrators, teachers, students and parents to navigate.",
  "what is schoolsos":
    "SchoolsOS is School For Schools' school management ecosystem. It brings school-related functions and information into a connected digital platform, covering attendance, timetables, student information, academic activity, communication and transport management.",
  "what is sofisto":
    "SOFISTO is the built-in AI chatbot integrated into SchoolsOS. It allows teachers and administrators to ask questions about school information in plain English, eliminating the need to search through multiple screens.",
  "what information can sofisto provide":
    "School For Schools currently identifies student details, timetables, attendance summaries, exam marks, and transport information as key examples of information SOFISTO can retrieve instantly.",
  "attendance":
    "Attendance is one of the core everyday management functions in SchoolsOS. Digitising attendance creates an organised flow of information, making records easy to maintain and instantly accessible to authorized users.",
  "parents and students":
    "The School For Schools mobile application brings students, parents and teachers together on a single platform, giving access to timetables, homework, notifications, and student dashboards.",
  "why is ai useful":
    "AI is useful when it eliminates unnecessary friction. With conversational tools like SOFISTO, authorized users can ask for information naturally instead of manually navigating through multiple menus, screens, and filters.",
  "future-ready":
    "A future-ready school uses technology purposefully to improve operations and support educators while keeping human learning and students at the center of education.",
}

const QUICK_PROMPTS = [
  "What is School For Schools?",
  "What information can SOFISTO provide?",
  "How does attendance management work?",
  "Why is AI useful in school management?",
]

export default function BlogAskAiWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hello! I'm SOFISTO, your SchoolsOS assistant. Ask me anything about School For Schools, our connected school features, or how AI simplifies everyday operations.",
    },
  ])

  const handleAsk = (queryText: string) => {
    if (!queryText.trim()) return

    const userMsg: Message = { role: "user", text: queryText }
    const qLower = queryText.toLowerCase()

    let response =
      "SchoolsOS is designed to simplify everyday operations through connected technology, dedicated portals for parents and teachers, and conversational retrieval via SOFISTO. Explore the chapters on this page for in-depth insights!"

    for (const [key, answer] of Object.entries(KNOWLEDGE_BASE_ANSWERS)) {
      if (qLower.includes(key)) {
        response = answer
        break
      }
    }

    setMessages((prev) => [...prev, userMsg, { role: "assistant", text: response }])
    setInput("")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleAsk(input)
  }

  return (
    <>
      {/* Floating Action Button matching CommandBar Ask AI pill (spaced from mascot) */}
      <div className="fixed bottom-6 right-28 sm:right-32 z-40 select-none">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs sm:text-sm font-semibold shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer border border-neutral-700/60"
          aria-label="Ask AI Assistant"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Ask AI</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        </button>
      </div>

      {/* Floating Chat Popover */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 sm:right-28 w-[calc(100vw-2rem)] sm:w-[400px] max-w-[420px] bg-white rounded-2xl shadow-2xl border border-neutral-200 z-50 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="bg-[#0F172A] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-orange-500/20 text-[#f48120] flex items-center justify-center border border-orange-400/30">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold flex items-center gap-1.5">
                  Meet SOFISTO AI
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-sm bg-orange-500/20 text-orange-300">
                    BETA
                  </span>
                </h3>
                <p className="text-[11px] text-neutral-400">SchoolsOS Conversational Guide</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="p-4 flex-1 max-h-80 overflow-y-auto space-y-3 text-xs leading-relaxed">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-2 ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.role === "assistant" && (
                  <div className="w-6 h-6 rounded-md bg-orange-100 text-[#f48120] flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`p-3 rounded-xl max-w-[85%] ${
                    msg.role === "user"
                      ? "bg-[#f48120] text-white rounded-br-xs"
                      : "bg-neutral-100 text-neutral-800 rounded-bl-xs"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Prompts */}
          <div className="px-4 py-2 bg-neutral-50 border-t border-neutral-100 flex flex-wrap gap-1.5">
            <span className="text-[10px] text-neutral-400 w-full font-medium">
              Suggested questions:
            </span>
            {QUICK_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleAsk(prompt)}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-white border border-neutral-200 text-neutral-600 hover:text-[#f48120] hover:border-[#f48120]/40 transition-colors cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-neutral-200 bg-white flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask SOFISTO about SchoolsOS..."
              className="flex-1 text-xs text-neutral-800 placeholder:text-neutral-400 bg-neutral-50 px-3 py-2 rounded-xl border border-neutral-200 focus:outline-hidden focus:border-[#f48120]"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="p-2 rounded-xl bg-[#f48120] text-white disabled:opacity-40 hover:bg-[#e07212] transition-colors cursor-pointer shrink-0"
              aria-label="Send"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  )
}

