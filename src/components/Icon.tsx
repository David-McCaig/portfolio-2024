import { Github, Globe, Linkedin, Mail, type LucideProps } from "lucide-react";
import type { IconLink } from "@/lib/schemas";

const icons = { github: Github, globe: Globe, linkedin: Linkedin, mail: Mail };

interface IconProps extends Omit<LucideProps, "ref"> {
  name: IconLink["icon"];
}

export default function Icon({ name, ...props }: IconProps) {
  const LucideIcon = icons[name];
  return <LucideIcon {...props} />;
}
