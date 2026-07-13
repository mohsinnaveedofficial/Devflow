import DocsClient from "@/components/DocsClient";



function getDocs() {
  return [
    { id: "eng", t: "Engineering", body: "# Engineering\n\nInternal engineering handbook.", icon: "⚙️" },
    { id: "rfc", t: "RFC: Webhook v2 (Ed25519)", parent: "eng", icon: "🔐", tags: ["security", "api"],
      body: "We are migrating from HMAC-SHA256 to Ed25519 signatures for outbound webhooks to improve verification ergonomics for partners and harden against length-extension and key-leak scenarios." },
    { id: "arch", t: "Architecture overview", parent: "eng", icon: "🏛️", body: "High-level system architecture, service boundaries, and data flows." },
    { id: "run", t: "Runbooks", parent: "eng", icon: "📗", body: "Playbooks for on-call." },
    { id: "ci", t: "Incident: CI flake", parent: "run", icon: "🧯", body: "Steps to triage and quarantine flaky tests in main." },
    { id: "rb", t: "Rollback procedure", parent: "run", icon: "⏪", body: "Standard operating procedure for rolling back production deploys." },
    { id: "prod", t: "Product", body: "# Product\n\nRoadmaps and personas.", icon: "🎯" },
    { id: "road", t: "Roadmap H2 2026", parent: "prod", icon: "🗺️", body: "H2 2026 initiatives and milestones." },
    { id: "per", t: "Personas & ICP", parent: "prod", icon: "👥", body: "Ideal customer profile and personas." },
    { id: "onb", t: "Onboarding", body: "# Onboarding\n\nGet started guides.", icon: "🚀" },
    { id: "wel", t: "Welcome to DevSphere", parent: "onb", icon: "👋", body: "Everything a new teammate needs on day one." },
    { id: "con", t: "Repo conventions", parent: "onb", icon: "📐", body: "Commit style, branch naming, and PR expectations." },
  ];
}

export const metadata = {
  title: "Docs · Atlas",
};

export default function DocsPage() {
  const docs = getDocs();
  return <DocsClient intialDoc={docs} />;
}