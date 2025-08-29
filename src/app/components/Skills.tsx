import React from "react";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";

type Skills = {
  tags: string[];
  description: string | React.ReactNode;
};

interface SkillsListProps {
  tags: Skills['tags'];
  className?: string;
}

/**
 * Renders a list of skills as badges
 */
function SkillsList({ tags, className }: SkillsListProps) {
  return (
    <ul
      className={cn("flex list-none flex-wrap gap-1 p-0", className)}
      aria-label="List of skills"
    >
      {tags.map((tag) => (
        <li key={tag}>
          <Badge className="print:text-[10px]" aria-label={`Skill: ${tag}`}>
            {tag}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

interface SkillsItemProps {
  description: Skills["description"];
}

/**
 * Individual  skills description component
 */
function SkillsItem({ description }: SkillsItemProps) {
  return (
    <div className="mt-2 text-sm text-foreground/80 print:mt-1 print:text-sm text-pretty">
      {description}
    </div>
  );
}
interface SkillsProps {
  skills: Skills;
  className?: string;
}

/**
 * Skills section component
 * Displays a list of professional skills as badges
 */
export function Skills({ skills, className }: SkillsProps) {
  return (
    <Section className={className}>
      <h2 className="text-xl font-bold" id="skills-section">
        技能
      </h2>
      <SkillsList tags={skills.tags} aria-labelledby="skills-section" />
      <SkillsItem description={skills.description} />
    </Section>
  );
}
