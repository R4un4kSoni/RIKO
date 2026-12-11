import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, Disc3 } from "lucide-react";
import { getSpotify } from "@/lib/spotify.functions";
import { Reveal } from "./motion";
import { SectionHeading } from "./SectionHeading";

function Notice({ title, text }: { title: string; text: string }) {
  return (
    <div className="grid items-center gap-8 rounded-[2.5rem] bg-moss/20 p-8 sm:grid-cols-[auto_minmax(0,1fr)] sm:p-12">
      <div className="relative grid size-28 place-items-center rounded-full bg-foreground text-background">
        <Disc3 className="size-12 animate-[spin_9s_linear_infinite]" strokeWidth={1.2} />
        <span className="absolute -top-1 -right-1 size-5 rounded-full bg-moss" />
        <span className="absolute -bottom-1 -left-1 size-3.5 rounded-full bg-sun" />
      </div>
      <div>
        <p className="font-display text-xl font-semibold tracking-tight sm:text-2xl">{title}</p>
        <p className="mt-3 max-w-lg text-muted-foreground">{text}</p>
      </div>
    </div>
  );
}

function Cover({ src, alt }: { src: string | null; alt: string }) {
  return src ? (
    <img src={src} alt={alt} loading="lazy" className="size-full object-cover" />
  ) : (
    <div className="grid size-full place-items-center bg-sand" role="img" aria-label={alt}>
      <Disc3 className="size-8 text-muted-foreground" strokeWidth={1.2} />
    </div>
  );
}

export function Spotify() {
  const load = useServerFn(getSpotify);
  const spotify = useQuery({
    queryKey: ["spotify"],
    queryFn: () => load(),
    staleTime: 10 * 60 * 1000,
    retry: false,
  });
  const data = spotify.data;

  return (
    <section id="music" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading label="Listening" tone="moss">Currently on repeat.</SectionHeading>
        </Reveal>

        <Reveal className="mt-14">
          {spotify.isPending && (
            <div className="grid gap-4 sm:grid-cols-3" aria-label="Loading music">
              {[0, 1, 2].map((i) => (
                <div key={i} className="aspect-square animate-pulse rounded-[2rem] bg-sand" />
              ))}
            </div>
          )}

          {(spotify.isError || data?.status === "error") && (
            <Notice
              title="Spotify is quiet right now."
              text="The playlists could not be loaded at the moment. Please check back a little later."
            />
          )}

          {data?.status === "unconfigured" && (
            <Notice
              title="Spotify is not connected yet."
              text="Playlists and top tracks will appear here once the studio's Spotify account is linked."
            />
          )}

          {data?.status === "ok" && data.playlists.length === 0 && data.tracks.length === 0 && (
            <Notice
              title="Nothing on repeat yet."
              text="There are no public playlists or top tracks to show at the moment."
            />
          )}

          {data?.status === "ok" && (
            <div className="grid gap-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
              {data.playlists.length > 0 && (
                <div>
                  <p className="label-mono text-muted-foreground">Playlists</p>
                  <ul className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-3">
                    {data.playlists.map((playlist) => (
                      <li key={playlist.id}>
                        <a href={playlist.url} target="_blank" rel="noreferrer" className="group block">
                          <div className="aspect-square overflow-hidden rounded-[1.5rem] shadow-float transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:rotate-2">
                            <Cover src={playlist.image} alt={`${playlist.name} cover`} />
                          </div>
                          <p className="mt-4 flex items-center gap-1 font-medium">
                            <span className="truncate">{playlist.name}</span>
                            <ArrowUpRight className="size-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                          </p>
                          {playlist.description && (
                            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                              {playlist.description}
                            </p>
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {data.tracks.length > 0 && (
                <div>
                  <p className="label-mono text-muted-foreground">Top tracks</p>
                  <ol className="mt-5">
                    {data.tracks.map((track, i) => (
                      <li key={track.id} className="border-t border-foreground/12 last:border-b">
                        <a
                          href={track.url}
                          target="_blank"
                          rel="noreferrer"
                          className="group grid grid-cols-[auto_auto_minmax(0,1fr)_auto] items-center gap-4 py-3 transition-[padding] duration-500 hover:pl-2"
                        >
                          <span className="label-mono w-5 text-muted-foreground">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="size-12 overflow-hidden rounded-xl">
                            <Cover src={track.image} alt={`${track.name} artwork`} />
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate font-medium">{track.name}</span>
                            <span className="block truncate text-sm text-muted-foreground">
                              {track.artists}
                            </span>
                          </span>
                          <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-brand" />
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
