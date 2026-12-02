export type SkillCategoryId =
  | "languages"
  | "web-mobile"
  | "databases"
  | "tools";

export interface Skill {
  name: string;
  icon: string;
  category: SkillCategoryId;
  description: string;
  color: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  gameLabel: string;
  description: string;
  accent: "violet" | "cyan" | "mint" | "gold";
}
