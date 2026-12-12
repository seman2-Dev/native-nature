import { Section } from "./section";

export function TextPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Section>
      <h1 className="mb-8 text-title">{title}</h1>
      <div className="prose-nature">{children}</div>
    </Section>
  );
}
