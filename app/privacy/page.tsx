import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { privacy } from "@/lib/policies";

export const metadata: Metadata = { title: privacy.title };

export default function PrivacyPage() {
  return <PolicyPage policy={privacy} />;
}
