export function getActiveFrameworkTab(section: string): string {
  const lower = section.toLowerCase();

  if (lower.includes("self")) return "self-attendance";
  if (lower.includes("bus") || lower.includes("transport")) return "transport-bus-attendance";
  if (lower.includes("profile") || lower.includes("account-setting") || lower.includes("account setting") || lower.includes("settings")) {
    return "profile-settings";
  }
  if (lower.includes("attendance")) return "student-attendance";
  if (lower.includes("progress") || lower.includes("course")) return "course-progress";
  if (lower.includes("mark")) return "marks-entry-on-the-go";
  if (lower.includes("report") || lower.includes("card")) return "digital-report-cards";
  if (lower.includes("event") || lower.includes("holiday")) return "events-holidays";
  if (lower.includes("leave")) return "leave-management";
  if (lower.includes("student") && (lower.includes("management") || !lower.includes("attendance"))) {
    return "student-management";
  }
  if (lower.includes("timetable") || lower.includes("time-table") || lower.includes("time table")) {
    return "timetable";
  }
  if (lower.includes("circular") || lower.includes("message") || lower.includes("messaging")) {
    return "circular-messages";
  }
  if (lower.includes("poll") || lower.includes("polls")) return "school-polls";
  if (lower.includes("diary") || lower.includes("teacher-diary")) return "teacher-diary";
  return "dashboard";
}
