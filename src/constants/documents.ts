import type { DocumentResource } from "@/types";

export const COMPANY_DOCUMENTS: DocumentResource[] = [
  {
    id: "collection-record",
    title: "Collection Record",
    description:
      "Operational collection record template for documenting completed waste paper pickups.",
    href: "/documents/Synergy_Collection_Record.docx",
    filename: "Synergy_Collection_Record.docx",
    category: "Operations",
  },
  {
    id: "partnership-agreement",
    title: "Partnership Agreement",
    description:
      "Company agreement template for schools, offices, and institutional recycling partners.",
    href: "/documents/Synergy_Partnership_Agreement.docx",
    filename: "Synergy_Partnership_Agreement.docx",
    category: "Partnerships",
  },
  {
    id: "registration-form",
    title: "Registration Form",
    description:
      "Client registration form for onboarding new schools, offices, and homes to Synergy.",
    href: "/documents/Synergy_Registration_Form.docx",
    filename: "Synergy_Registration_Form.docx",
    category: "Registration",
  },
  {
    id: "school-proposal",
    title: "School Proposal",
    description:
      "Proposal deck document for school partnership outreach and sustainability programs.",
    href: "/documents/Synergy_School_Proposal.docx",
    filename: "Synergy_School_Proposal.docx",
    category: "School Outreach",
  },
];
