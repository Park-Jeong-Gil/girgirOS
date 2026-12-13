// BIOS Setup 과 MS-DOS 프롬프트(SKILLS.TXT)가 함께 쓰는 기술 스택 요약.
// 프로필 창의 Skills 탭은 아이콘 목록이라 Profile.tsx 에 따로 있다.
export type SkillRow = [label: string, value: string];

export const developmentSkills: SkillRow[] = [
  ["Language", "TypeScript / JavaScript"],
  ["Framework", "React / Next.js"],
  ["State", "Recoil / Zustand / React Query"],
  ["Interaction", "GSAP / WebGL / Three.js"],
  ["Style", "SCSS / CSS3"],
  ["Build", "Vite / Gulp / Node.js"],
];

export const toolSkills: SkillRow[] = [
  ["Design", "Photoshop / Illustrator / Figma"],
  ["3D", "Blender"],
  ["Collaboration", "Jira / Confluence / Notion / Slack"],
  ["VCS", "Git / Github / Gitlab"],
];
