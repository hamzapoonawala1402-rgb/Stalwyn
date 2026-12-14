import { PageHero } from "@/components/page-hero";
import { hero } from "@/lib/content";
import { heroes } from "@/lib/heroes";

export function Hero() {
  return (
    <PageHero
      title={hero.title}
      summary={hero.summary}
      image={heroes.home}
      primary={hero.primary}
      secondary={hero.secondary}
    />
  );
}
