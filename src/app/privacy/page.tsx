import type { Metadata } from "next";
import { TextPage } from "@/components/layout/text-page";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("Privacy Policy", `What ${siteConfig.name} stores in your browser and what it never collects.`, "/privacy");

export default function PrivacyPage() {
  return (
    <TextPage title="Privacy Policy">
      <p>{siteConfig.name} has no accounts, database or analytics.</p>
      <h2>Stored in your browser</h2>
      <p>If you switch the colour theme, your choice is kept in your browser&apos;s local storage. If you bookmark something, only the identifier of that page is kept there too, so your collection survives a reload. Neither is sent anywhere. Clearing site data removes both, and you can empty the collection on its own page.</p>
      <h2>Search</h2>
      <p>Search runs in your browser. Your search words appear in the page address, so they can show in your history and in hosting logs.</p>
      <h2>Newsletter form</h2>
      <p>The form is a demonstration. The address you type is checked in your browser and is not sent or saved.</p>
      <h2>Hosting and links</h2>
      <p>The company that hosts the site may keep ordinary server logs. Some photographs may load from Pexels. Source links open other websites, which have their own policies.</p>
    </TextPage>
  );
}
