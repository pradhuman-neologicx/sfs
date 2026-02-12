"use client"

import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";


export default function ErpGetDemoSection() {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative flex flex-col w-full mx-auto">
        {/* Top Section: Orange Background - Contains text */}
        <div className="w-full bg-[#F48120] flex flex-col items-center justify-start px-4 sm:px-6 md:px-8 lg:px-10 xl:px-16 2xl:px-20 lg:pt-15 md:pt-12 sm:pt-10 pt-8">
          {/* Text Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-[1200px] mx-auto text-center"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-white leading-tight mb-4 sm:mb-6 md:mb-8 break-words">
              Get a Demo
            </h2>
            <div className="space-y-3 sm:space-y-4 md:space-y-6">
              <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-white leading-relaxed font-normal break-words px-2" style={{ fontFamily: '"Inter", sans-serif', fontWeight: 400, letterSpacing: '0.1em', wordBreak: 'break-word', overflowWrap: 'break-word' }}>
                Interested in seeing how it works in real classrooms and offices?
              </p>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-white leading-relaxed font-normal break-words px-2" style={{ fontFamily: '"Inter", sans-serif', fontWeight: 400, letterSpacing: '0.1em', wordBreak: 'break-word', overflowWrap: 'break-word' }}>
                Submit an enquiry and our team will get in touch.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section: Half Orange, Half White Background - Contains form */}
        <div className="relative w-full flex flex-col items-center justify-start px-4 sm:px-6 md:px-8 lg:px-10 xl:px-16 2xl:px-20 pb-12 sm:pb-16 md:pb-20 lg:pb-24 xl:pb-28 overflow-hidden">
          {/* Background Split */}
          <div className="absolute inset-0 flex flex-col">
            <div className="h-1/2 bg-[#F48120]"></div>
            <div className="h-1/2 bg-white"></div>
          </div>
          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative w-full max-w-4xl z-10"
          >
            {/* Form Card with Orange Border */}
            <div className="bg-white rounded-2xl sm:rounded-3xl md:rounded-4xl border-[6px] sm:border-[7px] md:border-[8px] lg:border-[10px] border-[#F48120] p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12 shadow-xl">
              <div className="w-full ">
                {/* Form Title */}
                <div className="my-4 sm:my-6 md:my-8 lg:my-10 xl:my-12 2xl:my-14 text-center space-y-2 sm:space-y-3 md:space-y-4 lg:space-y-5 xl:space-y-6 2xl:space-y-7">
                  <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#353535] leading-tight" style={{ fontFamily: '"Inter", sans-serif', fontWeight: 700 }}>
                    Send Us a Message
                  </h3>
                  <p className="text-base sm:text-sm md:text-md lg:text-lg xl:text-xl 2xl:text-2xl text-[#353535] leading-relaxed font-normal">
                    Please fill in the form below to get in touch with us.
                  </p>
                </div>

                {/* Form Fields */}
                <form className="space-y-3 sm:space-y-4 md:space-y-5">
                  {/* First Row: First Name and Last Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5">
                    <Input
                      type="text"
                      placeholder="First Name"
                      className="h-[50px] sm:h-[55px] md:h-[61px] w-full max-w-[360px] sm:max-w-none bg-gray-100 border-0 text-sm sm:text-base placeholder:text-gray-500 focus-visible:ring-2 focus-visible:ring-[#F48120] mx-auto sm:mx-0"
                    />
                    <Input
                      type="text"
                      placeholder="Last Name"
                      className="h-[50px] sm:h-[55px] md:h-[61px] w-full max-w-[360px] sm:max-w-none bg-gray-100 border-0 text-sm sm:text-base placeholder:text-gray-500 focus-visible:ring-2 focus-visible:ring-[#F48120] mx-auto sm:mx-0"
                    />
                  </div>

                  {/* Second Row: Email and Phone No */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5">
                    <Input
                      type="email"
                      placeholder="Email"
                      className="h-[50px] sm:h-[55px] md:h-[61px] w-full max-w-[360px] sm:max-w-none bg-gray-100 border-0 text-sm sm:text-base placeholder:text-gray-500 focus-visible:ring-2 focus-visible:ring-[#F48120] mx-auto sm:mx-0"
                    />
                    <Input
                      type="tel"
                      placeholder="Phone No."
                      className="h-[50px] sm:h-[55px] md:h-[61px] w-full max-w-[360px] sm:max-w-none bg-gray-100 border-0 text-sm sm:text-base placeholder:text-gray-500 focus-visible:ring-2 focus-visible:ring-[#F48120] mx-auto sm:mx-0"
                    />
                  </div>

                  {/* Third Row: Message */}
                  <Textarea
                    placeholder="Message"
                    rows={4}
                    className="bg-gray-100 border-0 h-[120px] sm:h-[130px] md:h-[140px] w-full text-sm sm:text-base placeholder:text-gray-500 focus-visible:ring-2 focus-visible:ring-[#F48120] resize-none"
                  />

                  {/* Agreement Checkbox */}
                  <div className="flex items-center justify-start sm:justify-center gap-2 sm:gap-3 pt-2 md:pt-0 flex-wrap sm:flex-nowrap">
                    <Checkbox
                      id="terms"
                      className="border-gray-300 data-[state=checked]:bg-[#F48120] data-[state=checked]:border-[#F48120] flex-shrink-0"
                    />
                    <Label
                      htmlFor="terms"
                      className="text-[10px] sm:text-xs md:text-sm text-[#353535] font-normal cursor-pointer leading-tight sm:leading-relaxed whitespace-nowrap"
                    >
                      I've read and agree{" "}
                      <a href="#" className="text-[#F48120] hover:underline">
                        Terms of Service
                      </a>{" "}
                      and{" "}
                      <a href="#" className="text-[#F48120] hover:underline">
                        Privacy Policy
                      </a>
                      .
                    </Label>
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-center pt-3 sm:pt-4 md:pt-5">
                    <Button
                      type="submit"
                      className="bg-[#F48120] hover:bg-[#F48120]/90 text-white text-sm sm:text-base font-bold px-8 sm:px-12 md:px-16 py-4 sm:py-5 md:py-6 rounded-lg"
                    >
                      Submit
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

