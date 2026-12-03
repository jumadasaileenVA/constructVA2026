import {
  FileText, ClipboardList, Wrench, FileSpreadsheet, Presentation, ClipboardCheck,
  Folder, Cloud, Database, HardDrive,
} from "lucide-react";

// Replace with your real details. Leave empty to show the placeholder text.
export const contact = {
  email: "",       // e.g. "name@email.com"
  onlineJobs: "",  // e.g. "https://www.onlinejobs.ph/jobseekers/info/..."
  linkedin: "",    // e.g. "https://www.linkedin.com/in/..."
};

// Put your photo in /public/images and set e.g. "/images/profile.jpg"
export const profileImage = "";

export const nav = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "portfolio", label: "Portfolio" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const services = [
  { icon: FileText, title: "Construction Project Documentation",
    items: ["Weekly and monthly progress reports", "Project documentation organization", "Photo documentation", "Report preparation"] },
  { icon: ClipboardList, title: "Project Tracking and Administrative Support",
    items: ["Project tracking spreadsheets", "Data encoding and consolidation", "Document tracking", "Administrative coordination"] },
  { icon: Wrench, title: "Equipment and Maintenance Records",
    items: ["Equipment data management", "Servicing records", "Maintenance order monitoring", "Equipment record updates"] },
  { icon: FileSpreadsheet, title: "Spreadsheet and Data Management",
    items: ["Microsoft Excel", "Google Sheets", "Data organization", "Record monitoring and updating"] },
];

// "image" is optional: add a file to /public/images and set e.g. "/images/project-1.jpg"
export const projects = [
  { id: 1, icon: FileText, image: "", title: "Weekly Construction Progress Report",
    description: "A sample weekly infrastructure project report showing project details, physical accomplishments, site photographs, observations, and recommendations.",
    tools: ["Microsoft PowerPoint", "Excel"],
    covers: ["Project details", "Physical accomplishments", "Site photographs", "Observations", "Recommendations"] },
  { id: 2, icon: FileSpreadsheet, image: "", title: "Construction Project Tracking Spreadsheet",
    description: "A sample spreadsheet for monitoring construction projects, contract details, project duration, target accomplishments, actual accomplishments, and project status.",
    tools: ["Microsoft Excel", "Google Sheets"],
    covers: ["Contract details", "Project duration", "Target accomplishments", "Actual accomplishments", "Project status"] },
  { id: 3, icon: Wrench, image: "", title: "Equipment Servicing Records Management",
    description: "A sample equipment servicing tracker demonstrating how equipment details, servicing information, maintenance order references, and servicing status can be organized.",
    tools: ["SAP concepts", "Microsoft Excel"],
    covers: ["Equipment details", "Servicing information", "Maintenance order references", "Servicing status"] },
  { id: 4, icon: ClipboardCheck, image: "", title: "Site Inspection and Observation Report",
    description: "A sample site inspection report documenting construction activities, observations, photo documentation, and recommended corrective actions.",
    tools: ["Microsoft Word", "Excel"],
    covers: ["Construction activities", "Observations", "Photo documentation", "Recommended corrective actions"] },
  { id: 5, icon: Folder, image: "", title: "Construction Document Control Log",
    description: "A sample document register for tracking document numbers, submission dates, revisions, responsible persons, and approval status.",
    tools: ["Microsoft Excel", "Google Sheets"],
    covers: ["Document numbers", "Submission dates", "Revisions", "Responsible persons", "Approval status"] },
];

export const experience = [
  { org: "Department of Public Works and Highways (DPWH)",
    role: "Administrative Aide II–VI / Monitoring Staff",
    period: "December 2017 – August 2024",
    points: [
      "Supported monitoring and documentation of infrastructure projects.",
      "Prepared weekly and monthly accomplishment reports.",
      "Organized project photographs and supporting documents.",
      "Maintained project-related spreadsheets and records.",
      "Coordinated with engineers, contractors, and stakeholders.",
      "Assisted in tracking project progress and documentation requirements.",
    ] },
  { org: "Taganito Mining Corporation",
    role: "Assistant Maintenance Coordinator",
    period: "March 2025 – November 2025",
    points: [
      "Used SAP for Equipment Management data encoding and updates, particularly servicing-related records.",
      "Maintained equipment information and servicing records.",
      "Monitored maintenance orders and related documentation.",
      "Updated equipment logs and warranty/FMC records.",
      "Coordinated maintenance-related administrative activities.",
    ] },
];

export const tools = [
  { name: "Microsoft Excel", icon: FileSpreadsheet },
  { name: "Google Sheets", icon: FileSpreadsheet },
  { name: "Microsoft Word", icon: FileText },
  { name: "Microsoft PowerPoint", icon: Presentation },
  { name: "Google Workspace", icon: Cloud },
  { name: "SAP", icon: Database },
  { name: "Google Drive", icon: HardDrive },
];
