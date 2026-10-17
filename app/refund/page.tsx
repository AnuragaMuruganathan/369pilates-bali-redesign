import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { refund } from "@/lib/policies";

export const metadata: Metadata = { title: refund.title };

export default function RefundPage() {
  return <PolicyPage policy={refund} />;
}
