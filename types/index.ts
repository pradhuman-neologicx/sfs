/**
 * Core Type Definitions for School For Schools (SFS) UI Platform
 */

import type { ComponentType, SVGProps } from 'react'

// Generic Strapi API Response Shapes
export interface StrapiMedia {
  id?: number | string;
  url: string;
  mime?: string;
  name?: string;
  width?: number;
  height?: number;
  alternativeText?: string;
}

export interface StrapiAttributes {
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string;
  [key: string]: unknown;
}

export interface StrapiItem<T = StrapiAttributes> {
  id: number | string;
  attributes?: T;
  [key: string]: unknown;
}

export interface StrapiResponse<T = unknown> {
  data: T | null;
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
  error?: {
    status: number;
    name: string;
    message: string;
    details?: unknown;
  };
}

// Navigation & Links
export interface NavItem {
  id: string;
  label: string;
  href: string;
  isExternal?: boolean;
}

// Offerings Section
export interface OfferingItem {
  id: number | string;
  title: string;
  description: string;
  info_footer: string;
  svg?: string | null;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
}

// Feature & Hero Cards
export interface FeatureCard {
  id?: string | number;
  title: string;
  description: string;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  svg_icon?: string | null;
  badge?: string;
  href?: string;
}

// Testimonials
export interface TestimonialItem {
  id: number | string;
  name: string;
  role: string;
  institution?: string;
  feedback: string;
  avatarUrl?: string;
  rating?: number;
}

// Contact Form Submissions
export interface ContactFormData {
  fullName: string;
  email: string;
  phone?: string;
  schoolName?: string;
  role?: string;
  message: string;
  [key: string]: string | undefined;
}

// SchoolsOS Platform Modules
export type SchoolsOsModule =
  | 'dashboard'
  | 'student-attendance'
  | 'course-progress'
  | 'circular-messages'
  | 'school-polls'
  | 'teacher-diary';

// Robotics & STEM Stages
export interface StemProgramStage {
  step: number | string;
  title: string;
  description: string;
  gradeLevel?: string;
  outcomes?: string[];
}
