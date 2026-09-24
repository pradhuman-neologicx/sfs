"use client"

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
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
  
  const [pageData, setPageData] = useState<any>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});

  useEffect(() => {
      const fetchContactData = async () => {
          try {
              const response = await fetch('https://strapi.schoolforschools.ai/api/contact-us-pages?populate[Form][populate][FormField][populate]=*');
              const result = await response.json();
              if (result.data && result.data.length > 0) {
                  const data = result.data[0];
                  setPageData(data);
                  
                  const initialData: Record<string, string> = {};
                  data.Form?.FormField?.forEach((field: any) => {
                      const nameAttr = field.Label.toLowerCase().replace(/[^a-z0-9]/g, "");
                      initialData[nameAttr] = "";
                  });
                  setFormData(initialData);
              }
          } catch (error) {
              console.error("Failed to fetch contact us data:", error);
          }
      };

      fetchContactData();
  }, []);

  const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      console.log(formData);
      // Handle form submission logic here
  };

  if (!pageData) return null;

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
            <h2 className="font-montserrat font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-[48px] text-[#353535] leading-tight lg:leading-[100%] tracking-normal text-center capitalize break-words">
              {pageData.Heading?.split(' ').map((word: string, i: number) => (
                <span key={i} className={word === 'Our' ? 'text-[#F48120]' : ''}>
                  {word}{' '}
                </span>
              ))}
            </h2>
            <div className="mt-4">
                {pageData.Description?.map((block: any, idx: number) => {
                    if (block.type === 'paragraph') {
                        const text = block.children?.map((c: any) => c.text).join('') || "";
                        if (!text) return null;
                        return (
                            <p key={idx} className="font-montserrat font-medium text-sm sm:text-base md:text-xl lg:text-[24px] text-[#353535] leading-relaxed lg:leading-[36px] tracking-normal text-center align-middle break-words px-2">
                                {text}
                            </p>
                        );
                    }
                    return null;
                })}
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
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 sm:gap-x-8 gap-y-6 sm:gap-y-8">
                    {pageData.Form?.FormField?.map((field: any) => {
                        const isTextarea = field.Type === 'textarea';
                        const WrapperClass = isTextarea ? "sm:col-span-2" : "";
                        const nameAttr = field.Label.toLowerCase().replace(/[^a-z0-9]/g, "");

                        return (
                            <div key={field.id} className={`space-y-2 ${WrapperClass}`}>
                                <Label htmlFor={nameAttr} className="text-base font-normal text-gray-700">{field.Label}</Label>
                                
                                {field.Type === 'select' || field.Type === 'enumeration' ? (
                                    <Select onValueChange={(val) => setFormData({ ...formData, [nameAttr]: val })} value={formData[nameAttr] || ""}>
                                        <SelectTrigger id={nameAttr} aria-label={field.Label || field.Placeholder || "Select option"} className="!h-[56px] w-full bg-white border border-gray-200 text-base font-normal data-[placeholder]:text-gray-400 focus:ring-2 focus:ring-[#F48120]">
                                            <SelectValue placeholder={field.Placeholder} />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {field.Options?.map((opt: any) => (
                                                <SelectItem key={opt.id} value={opt.Value}>
                                                    {opt.Label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                ) : isTextarea ? (
                                    <Textarea
                                        id={nameAttr}
                                        name={nameAttr}
                                        value={formData[nameAttr] || ""}
                                        onChange={handleChange}
                                        placeholder={field.Placeholder}
                                        rows={5}
                                        className="bg-white border border-gray-200 w-full text-base placeholder:text-gray-400 focus-visible:ring-2 focus-visible:ring-[#F48120] resize-none rounded-xl p-4 min-h-[150px]"
                                    />
                                ) : (
                                    <Input
                                        id={nameAttr}
                                        type={field.Type}
                                        name={nameAttr}
                                        value={formData[nameAttr] || ""}
                                        onChange={handleChange}
                                        placeholder={field.Placeholder}
                                        className="h-[56px] w-full bg-white border border-gray-200 text-base placeholder:text-gray-400 focus-visible:ring-2 focus-visible:ring-[#F48120]"
                                    />
                                )}
                            </div>
                        );
                    })}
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

