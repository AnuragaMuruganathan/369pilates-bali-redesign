import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { terms } from "@/lib/policies";

export const metadata: Metadata = { title: terms.title };

export default function TermsPage() {
  return <PolicyPage policy={terms} />;
}
