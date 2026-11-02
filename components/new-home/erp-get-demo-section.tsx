"use client"

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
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
  const router = useRouter();
  const defaultBg = { background: 'linear-gradient(to bottom, #D9CBBA 0%, #FFFFFF 100%)' };
  
  const [pageData, setPageData] = useState<any>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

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
      const { name, value } = e.target;
      setFormData({ ...formData, [name]: value });
      if (isSuccess) setIsSuccess(false);
      if (fieldErrors[name]) {
          setFieldErrors((prev) => {
              const updated = { ...prev };
              delete updated[name];
              return updated;
          });
      }
      if (errorMessage) setErrorMessage("");
  };

  const handleSelectChange = (nameAttr: string, val: string) => {
      setFormData({ ...formData, [nameAttr]: val });
      if (isSuccess) setIsSuccess(false);
      if (fieldErrors[nameAttr]) {
          setFieldErrors((prev) => {
              const updated = { ...prev };
              delete updated[nameAttr];
              return updated;
          });
      }
      if (errorMessage) setErrorMessage("");
  };

  const validateForm = () => {
      const errors: Record<string, string> = {};
      const rawName = (formData.name || formData.fullname || "").trim();
      const rawEmail = (formData.officialemail || formData.email || "").trim();
      const rawPhone = (formData.phoneno || formData.phone || "").trim();
      const phoneDigits = rawPhone.replace(/\D/g, "");
      const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

      if (!rawName) {
          errors.name = "Full name is required.";
      } else if (rawName.length < 2) {
          errors.name = "Full name must be at least 2 characters.";
      }

      if (!rawEmail) {
          errors.officialemail = "Official email address is required.";
      } else if (!emailRegex.test(rawEmail)) {
          errors.officialemail = "Please enter a valid email address (e.g. name@school.edu).";
      }

      if (!rawPhone) {
          errors.phoneno = "Contact phone number is required.";
      } else if (phoneDigits.length < 10 || phoneDigits.length > 15) {
          errors.phoneno = "Please enter a valid phone number with 10 to 15 digits.";
      } else if (/^(\d)\1{9,}$/.test(phoneDigits)) {
          errors.phoneno = "Repeated digits (e.g. 0000000000) are not accepted.";
      }

      return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setErrorMessage("");

      const errors = validateForm();
      if (Object.keys(errors).length > 0) {
          setFieldErrors(errors);
          setErrorMessage("Please complete all required fields correctly before submitting.");
          const firstKey = Object.keys(errors)[0];
          const el = document.getElementById(firstKey);
          if (el) el.focus();
          return;
      }

      setIsSubmitting(true);
      try {
          const res = await fetch('/api/contact', {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json',
              },
              body: JSON.stringify(formData),
          });
          const data = await res.json();
          if (res.ok && data.success) {
              setIsSuccess(true);
              setErrorMessage("");
              const resetData: Record<string, string> = {};
              pageData?.Form?.FormField?.forEach((field: any) => {
                  const nameAttr = field.Label.toLowerCase().replace(/[^a-z0-9]/g, "");
                  resetData[nameAttr] = "";
              });
              setFormData(resetData);
              router.push("/thank-you");
          } else {
              setErrorMessage(data.error || "Failed to submit enquiry. Please try again.");
          }
      } catch (err) {
          console.error("Enquiry submission error:", err);
          setErrorMessage("Network error. Please check your connection and try again.");
      } finally {
          setIsSubmitting(false);
      }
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
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 sm:gap-x-8 gap-y-6 sm:gap-y-8">
                    {pageData.Form?.FormField?.map((field: any) => {
                        const isTextarea = field.Type === 'textarea';
                        const WrapperClass = isTextarea ? "sm:col-span-2" : "";
                        const nameAttr = field.Label.toLowerCase().replace(/[^a-z0-9]/g, "");
                        const isRequired = nameAttr === "name" || nameAttr === "officialemail" || nameAttr === "phoneno";
                        const hasError = Boolean(fieldErrors[nameAttr]);

                        return (
                            <div key={field.id} className={`space-y-2 ${WrapperClass}`}>
                                <Label htmlFor={nameAttr} className="text-base font-normal text-gray-700 flex items-center justify-between">
                                  <span>
                                    {field.Label}
                                    {isRequired && <span className="text-[#F48120] font-bold ml-1">*</span>}
                                  </span>
                                </Label>
                                
                                {field.Type === 'select' || field.Type === 'enumeration' ? (
                                    <Select onValueChange={(val) => handleSelectChange(nameAttr, val)} value={formData[nameAttr] || ""}>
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
                                        className={`bg-white border w-full text-base placeholder:text-gray-400 focus-visible:ring-2 resize-none rounded-xl p-4 min-h-[150px] transition-colors ${
                                            hasError
                                                ? "border-red-500 focus-visible:ring-red-500 bg-red-50/20"
                                                : "border-gray-200 focus-visible:ring-[#F48120]"
                                        }`}
                                    />
                                ) : (
                                    <Input
                                        id={nameAttr}
                                        type={field.Type === 'tel' || nameAttr === 'phoneno' ? 'tel' : field.Type === 'email' || nameAttr === 'officialemail' ? 'email' : 'text'}
                                        name={nameAttr}
                                        value={formData[nameAttr] || ""}
                                        onChange={handleChange}
                                        placeholder={field.Placeholder}
                                        className={`h-[56px] w-full bg-white border text-base placeholder:text-gray-400 focus-visible:ring-2 transition-colors ${
                                            hasError
                                                ? "border-red-500 focus-visible:ring-red-500 bg-red-50/20"
                                                : "border-gray-200 focus-visible:ring-[#F48120]"
                                        }`}
                                    />
                                )}

                                {hasError && (
                                    <p className="text-red-500 text-xs font-medium mt-1 flex items-center gap-1">
                                        <span>⚠</span> {fieldErrors[nameAttr]}
                                    </p>
                                )}
                            </div>
                        );
                    })}
                  </div>

                  {/* Success Feedback */}
                  {isSuccess && (
                    <div className="p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 text-sm text-center font-medium shadow-xs">
                      Thank you! Your enquiry has been submitted successfully. Our team will get back to you shortly.
                    </div>
                  )}

                  {/* Error Feedback */}
                  {errorMessage && (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm text-center font-medium shadow-xs">
                      {errorMessage}
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="flex justify-center pt-4">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-[#F48120] hover:bg-[#F48120]/90 text-black text-base font-bold px-16 py-6 rounded-xl shadow-lg transition-all active:scale-95 disabled:opacity-60 cursor-pointer"
                    >
                      {isSubmitting ? "Submitting..." : "Submit"}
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

