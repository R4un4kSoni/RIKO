import { useCallback, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { projects, type ProjectCategory } from "@/data/projects";
import { About } from "@/components/riko/About";
import { Contact } from "@/components/riko/Contact";
import { Founder } from "@/components/riko/Founder";
import { Hero } from "@/components/riko/Hero";
import { Cursor } from "@/components/riko/motion";
import { Navigation } from "@/components/riko/Navigation";
import { ProjectLogos } from "@/components/riko/ProjectLogos";
import { ProjectShowcase, type FocusRequest } from "@/components/riko/ProjectShowcase";

const title = "RIKO — Independent Creative Studio";
const description =
  "RIKO is an independent creative studio by R4un4kSoni exploring software, web experiences, creative technology and experimental design.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [request, setRequest] = useState<FocusRequest | null>(null);

  const showProject = useCallback((id: string) => {
    setRequest((prev) => ({ id, nonce: (prev?.nonce ?? 0) + 1 }));
  }, []);

  const showCategory = useCallback(
    (category: ProjectCategory) => {
      const match = projects.find((p) => p.category === category);
      if (match) showProject(match.id);
      else document.getElementById("work")?.scrollIntoView();
    },
    [showProject],
  );

  return (
    <>
      <Cursor />
      <Navigation />
      <main>
        <Hero onCategory={showCategory} />
        <ProjectShowcase request={request} />
        <ProjectLogos onSelect={showProject} />
        <About />
        <Founder />
      </main>
      <Contact />
    </>
  );
}
