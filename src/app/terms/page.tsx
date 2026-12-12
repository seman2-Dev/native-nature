import type { Metadata } from "next";
import { TextPage } from "@/components/layout/text-page";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("Terms", `Terms for using ${siteConfig.name}, a demonstration project about natural heritage.`, "/terms");

export default function TermsPage() {
  return (
    <TextPage title="Terms">
      <p>{siteConfig.name} is a demonstration project offered as is, without any warranty.</p>
      <p>Its content is for general interest. Do not use it to identify plants for eating or medicine, or as an authority on conservation status. Check the linked sources.</p>
      <p>Linked material belongs to its publishers.</p>
    </TextPage>
  );
}
