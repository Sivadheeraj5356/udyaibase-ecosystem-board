import { NextResponse } from "next/server";

export type Startup = {
  id: number;
  name: string;
  sector: string;
  tagline: string;
  stage: string;
  location: string;
  openRoles: number;
  hiring: boolean;
};

// Seeded demo data. In production this would be served from Postgres.
const startups: Startup[] = [
  {
    id: 1,
    name: "PromptForge",
    sector: "DevTools",
    tagline: "Evaluation harness that grades LLM outputs in CI before merge.",
    stage: "Seed",
    location: "Remote, India",
    openRoles: 3,
    hiring: true,
  },
  {
    id: 2,
    name: "ClinixAI",
    sector: "HealthTech",
    tagline: "Triages radiology scans and drafts reports for radiologists.",
    stage: "Series A",
    location: "Bengaluru",
    openRoles: 5,
    hiring: true,
  },
  {
    id: 3,
    name: "LedgerMind",
    sector: "FinTech",
    tagline: "Reconciles UPI payouts for SMEs and flags anomalies in real time.",
    stage: "Seed",
    location: "Mumbai",
    openRoles: 2,
    hiring: true,
  },
  {
    id: 4,
    name: "ShikshaLoop",
    sector: "EdTech",
    tagline: "Adaptive practice plans for board exams, tuned per student weekly.",
    stage: "Pre-seed",
    location: "Remote, India",
    openRoles: 1,
    hiring: true,
  },
  {
    id: 5,
    name: "GridSense",
    sector: "Climate",
    tagline: "Forecasts rooftop solar output to balance apartment microgrids.",
    stage: "Seed",
    location: "Pune",
    openRoles: 0,
    hiring: false,
  },
  {
    id: 6,
    name: "RepoPilot",
    sector: "DevTools",
    tagline: "Turns issue tickets into reviewed pull requests with test runs.",
    stage: "Series A",
    location: "Remote, India",
    openRoles: 4,
    hiring: true,
  },
  {
    id: 7,
    name: "AarogyaPath",
    sector: "HealthTech",
    tagline: "Voice-first follow-up care plans for post-surgery patients.",
    stage: "Pre-seed",
    location: "Hyderabad",
    openRoles: 2,
    hiring: true,
  },
  {
    id: 8,
    name: "VyaparScore",
    sector: "FinTech",
    tagline: "Credit scoring for kirana stores from ledger photos and UPI history.",
    stage: "Seed",
    location: "Delhi NCR",
    openRoles: 3,
    hiring: true,
  },
];

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sector = searchParams.get("sector");
  const filtered = sector
    ? startups.filter((s) => s.sector.toLowerCase() === sector.toLowerCase())
    : startups;
  return NextResponse.json({ total: filtered.length, startups: filtered });
}
