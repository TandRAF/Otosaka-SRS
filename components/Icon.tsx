import CreateIcon from "../assets/icons/create.svg";
import ProfileIcon from "../assets/icons/profile.svg";
import DecksIcon from "../assets/icons/decks.svg";
import CheckIcon from "../assets/icons/check.svg";
import PlayIcon from "../assets/icons/play.svg";
const ICONS = {
  create: CreateIcon,
  profile: ProfileIcon,
  decks: DecksIcon,
  check: CheckIcon,
  play: PlayIcon,
} as const;

type IconName = keyof typeof ICONS;

type Props = {
  name: IconName;
  size?: number;
  color?: string;
};

export default function Icon({ name, size = 24, color = "#ffffff" }: Props) {
  const SvgIcon = ICONS[name];
  return <SvgIcon width={size} height={size} color={color} />;
}