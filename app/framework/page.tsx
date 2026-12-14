import FrameworkClient from "@/components/framework/framework-client";
import { getFrameworkDataForTab } from "@/lib/framework-server-data";
import { getActiveFrameworkTab } from "@/lib/framework-tabs";

type SearchParamValue = string | string[] | undefined;

function firstValue(value: SearchParamValue): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function FrameworkPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, SearchParamValue>>;
}) {
  const params = await searchParams;
  const section = firstValue(params.section) ?? firstValue(params.tab) ?? "dashboard";
  const activeTab = getActiveFrameworkTab(section);
  const initialData = await getFrameworkDataForTab(activeTab);

  return <FrameworkClient initialData={initialData} />;
}
