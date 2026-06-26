import { ListItemReveal, SectionReveal } from "@/components/SectionReveal";
import { CertificationItem } from "@/components/CertificationItem";
import { certifications } from "@/lib/certifications";

export function Certifications() {
  return (
    <section className="border-t border-border py-20">
      <SectionReveal>
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="mb-10 text-2xl font-semibold">Certifications</h2>

          <ul className="space-y-6">
            {certifications.map((cert, index) => (
              <ListItemReveal key={cert.name} index={index}>
                <CertificationItem cert={cert} />
              </ListItemReveal>
            ))}
          </ul>
        </div>
      </SectionReveal>
    </section>
  );
}
