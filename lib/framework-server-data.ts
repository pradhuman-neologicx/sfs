import "server-only";

import { fetchStrapi } from "@/lib/strapi";
import {
  getStrapiRecords,
  getStrapiString,
  isStrapiRecord,
} from "@/lib/strapi-rich-text";

type FrameworkSection = Record<string, unknown>;

const FRAMEWORK_SECTIONS_ENDPOINT =
  "api/schools-o-sin-actionframeworksections?populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[KeyFeatureCard][populate][FeatureCards][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";

async function getFrameworkSections(): Promise<FrameworkSection[]> {
  const response = await fetchStrapi<unknown>(FRAMEWORK_SECTIONS_ENDPOINT, {
    next: { revalidate: 60 },
  });

  return isStrapiRecord(response) ? getStrapiRecords(response.data) : [];
}

export function selectProfileSettingsSection(
  records: FrameworkSection[]
): FrameworkSection | null {
  const matches = records.filter((item) => {
    const heading = getStrapiString(item.Heading).toLowerCase();
    return (
      heading.includes("profile") ||
      heading.includes("account settings") ||
      getStrapiRecords(item.CardOverview).some((card) =>
        getStrapiString(card.Heading).toLowerCase().includes("profile")
      )
    );
  });

  return (
    matches.find((item) => getStrapiRecords(item.StepsToResult).length > 0) ??
    matches[0] ??
    null
  );
}

export function selectStudentManagementSection(
  records: FrameworkSection[]
): FrameworkSection | null {
  const matches = records
    .filter((item) => {
      const heading = getStrapiString(item.Heading).toLowerCase();
      return (
        heading.includes("student management") ||
        heading.includes("organized student records") ||
        (heading.includes("student") &&
          !heading.includes("attendance") &&
          !heading.includes("report card") &&
          !heading.includes("result")) ||
        getStrapiRecords(item.CardOverview).some((card) =>
          getStrapiString(card.Heading)
            .toLowerCase()
            .includes("student management")
        )
      );
    })
    .sort((a, b) => {
      const aId = typeof a.id === "number" ? a.id : Number(a.id) || 0;
      const bId = typeof b.id === "number" ? b.id : Number(b.id) || 0;
      return bId - aId;
    });

  return (
    matches.find((item) => getStrapiRecords(item.KeyFeaturesTabel).length > 0) ??
    matches[0] ??
    null
  );
}

export function selectTimetableSection(
  records: FrameworkSection[]
): FrameworkSection | null {
  const matches = records.filter((item) => {
    const heading = getStrapiString(item.Heading).toLowerCase();
    return (
      heading.includes("timetable") ||
      heading.includes("time table") ||
      getStrapiRecords(item.CardOverview).some((card) => {
        const cardHeading = getStrapiString(card.Heading).toLowerCase();
        return cardHeading.includes("timetable") || cardHeading.includes("time table");
      })
    );
  });

  return (
    matches.find((item) => getStrapiRecords(item.StepsToResult).length > 0) ??
    matches[0] ??
    null
  );
}

export async function getProfileSettingsData(): Promise<FrameworkSection | null> {
  return selectProfileSettingsSection(await getFrameworkSections());
}

export async function getStudentManagementData(): Promise<FrameworkSection | null> {
  return selectStudentManagementSection(await getFrameworkSections());
}

export async function getTimetableData(): Promise<FrameworkSection | null> {
  return selectTimetableSection(await getFrameworkSections());
}

export async function getFrameworkDataForTab(
  tab: string
): Promise<FrameworkSection | null> {
  const selectors: Record<string, (records: FrameworkSection[]) => FrameworkSection | null> = {
    "profile-settings": selectProfileSettingsSection,
    "student-management": selectStudentManagementSection,
    timetable: selectTimetableSection,
  };
  const selector = selectors[tab];
  return selector ? selector(await getFrameworkSections()) : null;
}
