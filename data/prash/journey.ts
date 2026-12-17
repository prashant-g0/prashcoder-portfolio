import {
  achievements as sourceAchievements,
  education as sourceEducation,
  professionalDetails,
} from "@/data/prash/about";

export type EducationEntry = {
  id: number;
  institution: string;
  degree: string;
  field: string;
  startYear: number;
  endYear: number;
  grade: { value: number; unit: "CGPA" | "%" };
};

export type AchievementEntry = {
  id: number;
  year: number;
  position: string;
  detail?: string;
  event: string;
  description: string;
  issuer: string;
  media: string[];
  featured?: boolean;
};

export type StackCategoryId =
  | "languages"
  | "backend"
  | "frontend"
  | "databases"
  | "devops"
  | "platforms";

export type StackTool = {
  id: string;
  name: string;
  iconSlug: string | null;
  color: string;
  category: StackCategoryId;
};

const parseGrade = (grade: string): EducationEntry["grade"] => {
  const match = grade.match(/^(\d+(?:\.\d+)?)\s*(CGPA|%)$/);
  if (!match) throw new Error(`Unsupported education grade: ${grade}`);

  return {
    value: Number(match[1]),
    unit: match[2] as EducationEntry["grade"]["unit"],
  };
};

export const journeyEducation: EducationEntry[] = sourceEducation.map(
  (item) => ({
    id: item.id,
    institution: item.Institution,
    degree: item.Degree,
    field: item.FieldOfStudy,
    startYear: item.StartYear,
    endYear: item.EndYear,
    grade: parseGrade(item.Grade),
  }),
);

export const journeyAchievements: AchievementEntry[] = sourceAchievements.map(
  (item) => {
    const positionDetail = item.position.match(
      /^([^()]+?)(?:\s*\(([^)]+)\))?$/,
    );

    return {
      id: item.id,
      year: item.year,
      position: positionDetail?.[1].trim() ?? item.position,
      detail: positionDetail?.[2],
      event: item.eventTitle,
      description: item.description,
      issuer: item.issuer,
      media: item.media,
      featured: item.year === 2025,
    };
  },
);

const toolMetadata = {
  Python: { iconSlug: "SiPython", color: "#3776AB" },
  PHP: { iconSlug: "SiPhp", color: "#777BB4" },
  SQL: { iconSlug: "TbSql", color: "#336791" },
  JavaScript: { iconSlug: "SiJavascript", color: "#B79500" },
  TypeScript: { iconSlug: "SiTypescript", color: "#3178C6" },
  C: { iconSlug: "SiC", color: "#00599C" },
  "C++": { iconSlug: "SiCplusplus", color: "#00599C" },
  Java: { iconSlug: "FaJava", color: "#D45D00" },
  FastAPI: { iconSlug: "SiFastapi", color: "#009688" },
  "CodeIgniter 4": { iconSlug: "SiCodeigniter", color: "#EF4223" },
  Django: { iconSlug: "SiDjango", color: "#092E20" },
  Flask: { iconSlug: "SiFlask", color: "#343A40" },
  "Node.js": { iconSlug: "SiNodedotjs", color: "#5FA04E" },
  React: { iconSlug: "SiReact", color: "#087EA4" },
  "Next.js": { iconSlug: "SiNextdotjs", color: "#111111" },
  Flutter: { iconSlug: "SiFlutter", color: "#02569B" },
  "Tailwind CSS": { iconSlug: "SiTailwindcss", color: "#0891B2" },
  MySQL: { iconSlug: "SiMysql", color: "#4479A1" },
  PostgreSQL: { iconSlug: "SiPostgresql", color: "#4169E1" },
  MongoDB: { iconSlug: "SiMongodb", color: "#47A248" },
  Redis: { iconSlug: "SiRedis", color: "#D82C20" },
  Linux: { iconSlug: "SiLinux", color: "#A47E00" },
  Git: { iconSlug: "SiGit", color: "#F05032" },
  "GitHub Actions": { iconSlug: "SiGithubactions", color: "#2088FF" },
  Jenkins: { iconSlug: "SiJenkins", color: "#D24939" },
  Docker: { iconSlug: "SiDocker", color: "#2496ED" },
  Kubernetes: { iconSlug: "SiKubernetes", color: "#326CE5" },
  GitHub: { iconSlug: "SiGithub", color: "#424242" },
  Bitbucket: { iconSlug: "SiBitbucket", color: "#0052CC" },
  Supabase: { iconSlug: "SiSupabase", color: "#168A58" },
  Vercel: { iconSlug: "SiVercel", color: "#111111" },
  Netlify: { iconSlug: "SiNetlify", color: "#008F84" },
  Render: { iconSlug: "SiRender", color: "#168A68" },
  Streamlit: { iconSlug: "SiStreamlit", color: "#D63838" },
  Gradio: { iconSlug: "SiGradio", color: "#C65316" },
  Railway: { iconSlug: "SiRailway", color: "#36383A" },
} satisfies Record<string, { iconSlug: string | null; color: string }>;

const categoryOrder: Array<[StackCategoryId, string]> = [
  ["languages", "Languages"],
  ["backend", "Backend"],
  ["frontend", "Frontend"],
  ["databases", "Databases"],
  ["devops", "DevOps"],
  ["platforms", "Platforms"],
];

export const stackCategories = categoryOrder.map(([id, label]) => ({
  id,
  label,
  tools: (id === "devops"
    ? [...professionalDetails.techStack[id], "GitHub"]
    : professionalDetails.techStack[id]
  )
    .filter((name) => id !== "platforms" || name !== "GitHub")
    .map((name): StackTool => {
      const metadata = toolMetadata[name as keyof typeof toolMetadata];
      return {
        id: `${id}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
        name,
        iconSlug: metadata?.iconSlug ?? null,
        color: metadata?.color ?? "#64748B",
        category: id,
      };
    }),
}));

export const practices = professionalDetails.techStack.practices;
