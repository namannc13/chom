export const projects = [
  {
    id: 1,
    name: "Daydrop",
    github: "github.com/namannc13/daydrop",
    githubLink: "https://github.com/namannc13/daydrop",
    deployment: "daydrop.vercel.app",
    deployedLink: "https://daydrop.vercel.app/",
    description: [
      [
        {
          text: "Developed a Calendar-based Journaling App with Next.js, allowing users to manage their daily logs with multiple tags",
          highlight: true,
        },
      ],
      [
        {
          text: "Implemented a high-performance Global Search using PostgreSQL indexing for optimized filtering, cutting log retrieval time by 60%",
          highlight: true,
        },
      ],
      [
        {
          text: "Integrated Google and GitHub OAuth via NextAuth.js, improving authentication success rates and enhancing user experience",
          highlight: true,
        },
      ],
    ],
    technologies: [
      {
        id: 1,
        name: "Next.js",
      },
      {
        id: 2,
        name: "TypeScript",
      },
      {
        id: 3,
        name: "Tailwind CSS",
      },
      {
        id: 4,
        name: "PostgreSQL",
      },
      {
        id: 5,
        name: "Drizzle ORM",
      },
      {
        id: 6,
        name: "tRPC",
      },
      {
        id: 7,
        name: "NextAuth.js",
      },
    ],
    year: "Jan 2025",
  },
  {
    id: 2,
    name: "EduStream",
    github: "github.com/namannc13/EduStream",
    githubLink: "https://github.com/namannc13/EduStream",
    deployment: undefined,
    deployedLink: undefined,
    description: [
      [
        {
          text: "Built a full-stack LMS with separate admin, instructor and learner roles, secured with JWT authentication, bcryptjs password hashing and protected routes",
          highlight: true,
        },
      ],
      [
        {
          text: "Implemented course creation, enrolment, tagging, video lessons and progress tracking",
          highlight: true,
        },
      ],
      [
        {
          text: "Managed persisted application state using Redux Toolkit",
          highlight: true,
        },
      ],
    ],
    technologies: [
      {
        id: 1,
        name: "React",
      },
      {
        id: 2,
        name: "Tailwind CSS",
      },
      {
        id: 3,
        name: "Node.js",
      },
      {
        id: 4,
        name: "Express",
      },
      {
        id: 5,
        name: "MongoDB",
      },
      {
        id: 6,
        name: "Redux Toolkit",
      },
      {
        id: 7,
        name: "JWT",
      },
      {
        id: 8,
        name: "bcryptjs",
      },
    ],
    year: "April 2024",
  },
  {
    id: 3,
    name: "Certificate Generator & Mailer",
    github: "github.com/namannc13/excel_to_json",
    githubLink: "https://github.com/namannc13/excel_to_json",
    deployment: undefined,
    deployedLink: undefined,
    description: [
      [
        {
          text: "Built REST APIs that read contributor data from Excel, store it in MongoDB and email each person a personalised HTML certificate",
          highlight: true,
        },
      ],
      [
        {
          text: "Cut manual data entry time by 50% by reading contributor details directly from uploaded Excel files",
          highlight: true,
        },
      ],
      [
        {
          text: "Boosted dispatch speed by 60% by automating certificate creation and email delivery with Nodemailer",
          highlight: true,
        },
      ],
    ],
    technologies: [
      {
        id: 1,
        name: "Node.js",
      },
      {
        id: 2,
        name: "Express",
      },
      {
        id: 3,
        name: "MongoDB",
      },
      {
        id: 4,
        name: "Nodemailer",
      },
      {
        id: 5,
        name: "api2pdf",
      },
      {
        id: 6,
        name: "XLSX",
      },
      {
        id: 7,
        name: "EJS",
      },
    ],
    year: "Nov 2023",
  },
];
