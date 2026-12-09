import { ContactSection } from "@/components/contact_section";
import { Credentials } from "@/components/credentials";
import { Hero } from "@/components/hero";
import { WorkSection } from "@/components/work_section";

export default function Home() {
  return (
    <main>
      <Hero />
      <Credentials />
      <WorkSection />
      <ContactSection />
    </main>
  );
}
