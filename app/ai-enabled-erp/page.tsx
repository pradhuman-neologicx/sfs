import type { Metadata } from "next"
import ErpContent from "@/components/erp/erp-content"

export const metadata: Metadata = {
  title: "ERP Solutions | School For Schools",
  description: "Enterprise Resource Planning solutions designed specifically for educational institutions. Streamline operations, manage resources, and enhance efficiency.",
}

export default function ErpPage() {
  return <ErpContent />
}

