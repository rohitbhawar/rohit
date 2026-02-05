import type { Header, Meta } from "@/lib/types";

export const meta = {
 title: "Rohit Bhawar - Full-stack developer",
 description: "I’m a full-stack developer based in India. I have a passion for building web applications and solving problems.",
 shortDescription: "Full-stack developer, designer, and creator",
 keywords: ["full-stack", "developer", "designer", "creator", "web", "applications"],
 //url: process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : `http://localhost:${process.env.PORT || 3000}`,
 url: "https://rohitbhawar.netlify.app/",
 accounts: {
  github: {
   username: "rohitbhaw4r",
   repo: "rohit-bhawar",
  },
  twitter: {
   username: "@rxhitbhawar",
  },
  discord: {
   username: "rohit_bhawar",
   invite: "https://discord.gg/UaWAedsNVq",
   id: "1399666851214131251",
  },
  instagram: {
   username: "rohietbhawar",
  },
 },
} satisfies Meta;

export const header = {
 title: "Rohit Bhawar",
 description: meta.description,
} satisfies Header;
