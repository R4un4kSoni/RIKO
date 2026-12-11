import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight } from "lucide-react";
import { studio } from "@/data/config";
import { BrandIcon } from "./BrandIcons";
import { Magnetic, Reveal } from "./motion";
import { SectionHeading } from "./SectionHeading";

interface GithubProfile {
  avatarUrl: string;
  publicRepos: number;
  followers: number;
}

async function fetchGithubProfile(): Promise<GithubProfile> {
  const res = await fetch(`https://api.github.com/users/${studio.githubUser}`, {
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
  const json = (await res.json()) as {
    avatar_url?: string;
    public_repos?: number;
    followers?: number;
  };
  if (!json.avatar_url) throw new Error("GitHub profile has no avatar");
  return {
    avatarUrl: json.avatar_url,
    publicRepos: json.public_repos ?? 0,
    followers: json.followers ?? 0,
  };
}

function AvatarFallback() {
  return (
    <div
      data-testid="founder-avatar-fallback"
      className="grid size-full place-items-center bg-foreground text-background"
      role="img"
      aria-label={`${studio.founderHandle} monogram`}
    >
      <span className="font-display text-6xl font-extrabold">R4</span>
    </div>
  );
}

export function Founder() {
  const profile = useQuery({
    queryKey: ["github-profile", studio.githubUser],
    queryFn: fetchGithubProfile,
    staleTime: 60 * 60 * 1000,
    retry: false,
  });
  const [imageBroken, setImageBroken] = useState(false);

  return (
    <section id="founder" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading label="The founder" tone="rose">The person behind RIKO.</SectionHeading>
        </Reveal>

        <Reveal className="mt-14 grid gap-10 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:items-end md:gap-16">
          <div className="relative aspect-square w-full max-w-80 -rotate-3 overflow-hidden rounded-[2.5rem] bg-rose/30 shadow-float transition-transform duration-700 ease-out hover:rotate-0">
            {profile.isPending ? (
              <div className="size-full animate-pulse bg-foreground/8" aria-label="Loading photo" />
            ) : profile.data && !imageBroken ? (
              <img
                src={`${profile.data.avatarUrl}&s=640`}
                alt={`${studio.founderHandle} on GitHub`}
                loading="lazy"
                width={640}
                height={640}
                onError={() => setImageBroken(true)}
                className="size-full object-cover"
              />
            ) : (
              <AvatarFallback />
            )}
          </div>

          <div className="min-w-0">
            <p className="label-mono text-muted-foreground">{studio.founderRole}</p>
            <h3 className="mt-3 font-display text-3xl font-bold tracking-tight break-words sm:text-5xl">
              {studio.founderHandle}
            </h3>

            {profile.data && (
              <dl className="mt-8 flex gap-10">
                <div>
                  <dt className="label-mono text-muted-foreground">Public repos</dt>
                  <dd className="mt-1 font-display text-2xl font-semibold text-sky">
                    {profile.data.publicRepos}
                  </dd>
                </div>
                <div>
                  <dt className="label-mono text-muted-foreground">Followers</dt>
                  <dd className="mt-1 font-display text-2xl font-semibold text-rose">
                    {profile.data.followers}
                  </dd>
                </div>
              </dl>
            )}

            <div className="mt-8 border-t border-foreground/15 pt-6">
              <p className="label-mono text-muted-foreground">Biography</p>
              {/* Stays empty until studio.founderBio is written in src/data/config.ts. */}
              <p data-testid="founder-bio" className="mt-3 min-h-7 max-w-xl text-lg leading-relaxed">
                {studio.founderBio}
              </p>
            </div>

            <Magnetic className="mt-6">
              <a
                href={studio.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="label-mono inline-flex items-center gap-3 rounded-full bg-foreground px-6 py-4 text-background transition-colors hover:bg-rose hover:text-brand-foreground"
              >
                <BrandIcon id="github" className="size-4" />
                GitHub profile
                <ArrowUpRight className="size-3.5" />
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
