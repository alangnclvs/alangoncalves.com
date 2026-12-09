// Every certification Alan has passed. The home counts the AWS ones, so the "5×" grows when one is added here.

export type Certification = {
  name: string;
  /** Short name shown as a tag on the home. */
  shortName: string;
  issuer: "AWS" | "Microsoft" | "Dynatrace" | "Red Hat";
  code?: string;
};

export const certifications: Certification[] = [
  { name: "AWS Certified Solutions Architect – Associate", shortName: "Solutions Architect", issuer: "AWS", code: "SAA-C03" },
  { name: "AWS Certified Developer – Associate", shortName: "Developer", issuer: "AWS", code: "DVA-C02" },
  { name: "AWS Certified AI Business Strategist", shortName: "AI Business Strategist", issuer: "AWS", code: "AIB-C01" },
  { name: "AWS Certified AI Practitioner", shortName: "AI Practitioner", issuer: "AWS", code: "AIF-C01" },
  { name: "AWS Certified Cloud Practitioner", shortName: "Cloud Practitioner", issuer: "AWS", code: "CLF-C02" },
  { name: "Azure AI Fundamentals", shortName: "Azure AI Fundamentals", issuer: "Microsoft", code: "AI-900" },
  { name: "Dynatrace Essentials", shortName: "Dynatrace Essentials", issuer: "Dynatrace" },
  { name: "Red Hat System Administration I", shortName: "RH124", issuer: "Red Hat", code: "RH124" },
  { name: "Red Hat System Administration II", shortName: "RH134", issuer: "Red Hat", code: "RH134" },
];

export const awsCertifications = certifications.filter((certification) => certification.issuer === "AWS");
