"use client"

import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"


interface ErpGetDemoSectionProps {
  bgStyle?: React.CSSProperties;
}

export default function ErpGetDemoSection({ bgStyle }: ErpGetDemoSectionProps = {}) {
  const defaultBg = { background: 'linear-gradient(to bottom, #D9CBBA 0%, #FFFFFF 100%)' };
  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative flex flex-col w-full mx-auto">
        {/* Top Section: Gradient Background - Contains text */}
        <div
          className="w-full flex flex-col items-center justify-start px-4 sm:px-6 md:px-8 lg:px-10 xl:px-16 2xl:px-20 lg:pt-15 md:pt-12 sm:pt-10 pt-8 pb-8 sm:pb-10 md:pb-12"
          style={bgStyle || defaultBg}
        >
          {/* Text Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-[1200px] mx-auto text-center"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-[#353535] leading-tight break-words">
              Reach Us For More
            </h2>
            <div>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-[#353535] leading-relaxed font-normal break-words px-2 text-center" style={{ fontFamily: '"Inter", sans-serif', fontWeight: 400, letterSpacing: '0.1em', wordBreak: 'break-word', overflowWrap: 'break-word' }}>
                Submit an enquiry and our team will get in touch
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section: White Background - Contains form */}
        <div className="relative w-full flex flex-col items-center justify-start px-4 sm:px-6 md:px-8 lg:px-10 xl:px-16 2xl:px-20 pb-12 sm:pb-16 md:pb-20 lg:pb-24 xl:pb-28 overflow-hidden">
          {/* Background Split - All White now */}
          <div className="absolute inset-0 bg-white"></div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative w-full max-w-4xl z-10"
          >
            {/* Form Card with Bottom Fade (No Border, No Shadow) */}
            <div
              className="rounded-2xl sm:rounded-3xl md:rounded-4xl p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12 relative overflow-hidden"
              style={defaultBg}
            >
              <div className="w-full">
                {/* Form Fields */}
                <form className="space-y-6">
                  {/* First Row: Name and Institution Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-base font-normal text-gray-700">Name</Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Name"
                        className="h-[56px] w-full bg-white border border-gray-200 text-base placeholder:text-gray-400 focus-visible:ring-2 focus-visible:ring-[#F48120]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="institution" className="text-base font-normal text-gray-700">Institution Name</Label>
                      <Input
                        id="institution"
                        type="text"
                        placeholder="Institution name"
                        className="h-[56px] w-full bg-white border border-gray-200 text-base placeholder:text-gray-400 focus-visible:ring-2 focus-visible:ring-[#F48120]"
                      />
                    </div>
                  </div>

                  {/* Second Row: Designation and Interest */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                    <div className="space-y-2">
                      <Label htmlFor="designation" className="text-base font-normal text-gray-700">Designation</Label>
                      <Input
                        id="designation"
                        type="text"
                        placeholder="Type"
                        className="h-[56px] w-full bg-white border border-gray-200 text-base placeholder:text-gray-400 focus-visible:ring-2 focus-visible:ring-[#F48120]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="interest" className="text-base font-normal text-gray-700">I'm interested in</Label>
                      <Select>
                        <SelectTrigger className="!h-[56px] w-full bg-white border border-gray-200 text-base font-normal data-[placeholder]:text-gray-400 focus:ring-2 focus:ring-[#F48120]">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="stem-labs">Robotics-AI-STEM</SelectItem>
                          <SelectItem value="sfs-erp">The SchoolsOS</SelectItem>
                          <SelectItem value="not-sure">Not sure yet</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Third Row: Official Email and Phone No */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-base font-normal text-gray-700">Official Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Email"
                        className="h-[56px] w-full bg-white border border-gray-200 text-base placeholder:text-gray-400 focus-visible:ring-2 focus-visible:ring-[#F48120]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-base font-normal text-gray-700">Phone No</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91"
                        className="h-[56px] w-full bg-white border border-gray-200 text-base placeholder:text-gray-400 focus-visible:ring-2 focus-visible:ring-[#F48120]"
                      />
                    </div>
                  </div>

                  {/* Fourth Row: Message */}
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-base font-normal text-gray-700">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Write your message here..."
                      rows={5}
                      className="bg-white border border-gray-200 w-full text-base placeholder:text-gray-400 focus-visible:ring-2 focus-visible:ring-[#F48120] resize-none rounded-xl p-4 min-h-[150px]"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-center pt-8">
                    <Button
                      type="submit"
                      className="bg-[#F48120] hover:bg-[#F48120]/90 text-black text-base font-bold px-16 py-6 rounded-xl shadow-lg transition-all active:scale-95"
                    >
                      Submit
                    </Button>
                  </div>
                </form>
              </div>

              {/* Bottom Fade Overlay */}
              <div
                className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none rounded-b-2xl sm:rounded-b-3xl md:rounded-b-4xl"
                style={{ background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.95) 100%)' }}
              ></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

