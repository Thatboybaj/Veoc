import {
  GithubLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  XLogoIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react/dist/ssr";

const icons = {
  x: XLogoIcon,
  github: GithubLogoIcon,
  linkedin: LinkedinLogoIcon,
  youtube: YoutubeLogoIcon,
  instagram: InstagramLogoIcon,
};

export type SocialName = keyof typeof icons;

export function SocialIcon({ name, size = 20, weight = "regular" }: { name: SocialName; size?: number; weight?: "regular" | "fill" }) {
  const Icon = icons[name];
  return <Icon aria-hidden size={size} weight={weight} />;
}
