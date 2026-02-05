import type { Project } from "@/lib/types";

export const projects = [
 {
  name: "e-Salon Website",
  started: "2025-02-14T16:59:08Z",
  description: "eSalon is a responsive salon booking website with user login, service browsing, and appointment scheduling. Built using HTML, CSS, and JavaScript.",
  images: [
   {
    src: "/assets/projects/eSalon/eSalon.png",
    alt: "eSalon main page screenshot",
    width: 1898,
    height: 908,
   },
  ],
  technologies: [
   {
    name: "html",
    icon: "/assets/tech/html5.svg",
   },
   {
    name: "css",
    icon: "/assets/tech/css.svg",
   },
   {
    name: "JavaScript",
    icon: "/assets/tech/javascript.svg",
   },
  ],
  website: "https://varsha-s-beauty-salon-wmy6.vercel.app/",
  github: "https://github.com/rohitbhaw4r",
 },
 {
  name: "Internet Banking System",
  description:
   "The Online Banking System is an application for maintaining a person's account in a bank. In this project I've tried to show the working of a banking account system and cover the basic functionality of a Online Banking System.",
  images: [
   {
    src: "/assets/projects/bankingSystem/bankingSystem.png",
    alt: "Designed template for banking system",
    width: 1920,
    height: 1080,
   },
  ],
  technologies: [
   {
    name: "html",
    icon: "/assets/tech/html5.svg",
   },
   {
    name: "css",
    icon: "/assets/tech/css.svg",
   },
   {
    name: "javascript",
    icon: "/assets/tech/javascript.svg",
   },
   {
    name: "php",
    icon: "/assets/tech/php.svg",
   },
      {
    name: "phpmyadmin",
    icon: "/assets/tech/phpmyadmin.svg",
   },
      {
    name: "MySQL",
    icon: "/assets/tech/mysql.svg",
   },
  ],
  website: null,
  github: null,
 },
 {
  name: "The Farm Store",
  description:
   "The Farm Store is an online platform for purchasing fresh farm produce, with features like product browsing, cart management, and order placement. Built using HTML, CSS, JavaScript, PHP, and MySQL with phpMyAdmin for database management.",
  images: [
   {
    src: "/assets/projects/farmStore/FarmStore.png",
    alt: "FarmStore front page",
    width: 1920,
    height: 1080,
   },
  ],
  technologies: [
   {
    name: "HTML",
    icon: "/assets/tech/html5.svg",
   },
   {
    name: "CSS",
    icon: "/assets/tech/css.svg",
   },
   {
    name: "JavaScript",
    icon: "/assets/tech/javascript.svg",
   },
   {
    name: "PHP",
    icon: "/assets/tech/php.svg",
   },
    {
    name: "SQL",
    icon: "/assets/tech/mysql.svg",
   },
    {
    name: "phpMyAdmin",
    icon: "/assets/tech/phpmyadmin.svg",
   },
  ],
  website: null,
  github: null,
 },
 {
  name: "Real-time weather Forecast",
  started: "2023-22-05T00:00:00Z",
  description: "API for displaying Weather Forecast",
  images: [
   {
    src: "/assets/projects/weatherForecast/Screenshot.png",
    alt: "Weather Forecast Front page",
    width: 1920,
    height: 1080,
   },
  ],
  technologies: [
   {
    name: "HTML",
    icon: "/assets/tech/html5.svg",
   },
   {
    name: "CSS",
    icon: "/assets/tech/css.svg",
   },
   {
    name: "TypeScript",
    icon: "/assets/tech/typescript.svg",
   },
   {
    name: "Discord API",
    icon: "/assets/tech/discord.svg",
   },
  ],
  website: null,
  github: null,
 },

] satisfies Project[];
