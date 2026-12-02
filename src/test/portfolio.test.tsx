import { renderToStaticMarkup } from "react-dom/server";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { describe, expect, it, vi } from "vitest";
import { Hero } from "@/components/site/Hero";
import { Skills } from "@/components/site/Skills";
import { Projects } from "@/components/site/Projects";
import { Experience } from "@/components/site/Experience";
import { Education } from "@/components/site/Education";
import { Contact, SiteFooter } from "@/components/site/Contact";
import { SiteNav } from "@/components/site/SiteNav";
import { EDUCATION, EXPERIENCE, PROFILE, PROJECTS, SKILL_GROUPS } from "@/content/portfolio";

describe("Hero", () => {
  it("renders the owner, role, contact routes and calls to action", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveAttribute(
      "aria-label",
      "V64 Digital — Mr Damilare",
    );
    expect(screen.getAllByText(PROFILE.role).length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: /Telegram: @v64digital/ })).toHaveAttribute(
      "href",
      "https://t.me/v64digital",
    );
    expect(screen.getByRole("link", { name: /Phone: \+2348071038973/ })).toHaveAttribute(
      "href",
      "tel:+2348071038973",
    );
    expect(screen.getByRole("button", { name: "View profile" })).toBeInTheDocument();
    expect(screen.getAllByText(/Nigeria/).length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: /Email me/ })).toHaveAttribute(
      "href",
      "mailto:info@v64digital.com",
    );
    expect(screen.getByRole("link", { name: /View projects/ })).toHaveAttribute(
      "href",
      "#projects",
    );
    expect(screen.getByRole("link", { name: "GitHub profile" })).toHaveAttribute(
      "href",
      "https://github.com/V64digital",
    );
  }, 30_000);

  it("is fully readable in server-rendered HTML before hydration", () => {
    const html = renderToStaticMarkup(<Hero />);
    expect(html).toContain("V64 Digital — Mr Damilare");
    expect(html).not.toMatch(/opacity:\s*0[;"]/);
  });
});

describe("Skills", () => {
  it("lists every skill with an icon", () => {
    const { container } = render(<Skills />);
    for (const g of SKILL_GROUPS) {
      expect(screen.getByRole("heading", { level: 3, name: g.title })).toBeInTheDocument();
      for (const s of g.skills) expect(screen.getByText(s)).toBeInTheDocument();
    }
    const total = SKILL_GROUPS.reduce((n, g) => n + g.skills.length, 0);
    expect(container.querySelectorAll("li svg").length).toBe(total);
  });
});

describe("Projects", () => {
  it("lists all nine service sites", () => {
    render(<Projects />);
    expect(PROJECTS).toHaveLength(9);
    for (const p of PROJECTS) {
      expect(screen.getByRole("button", { name: `${p.title}: view details` })).toBeInTheDocument();
    }
  });

  it("uses the exact live URLs, including the landscape spelling", () => {
    expect(PROJECTS.map((p) => p.liveUrl)).toEqual([
      "https://tiling.v64digital.com/",
      "https://roofing.v64digital.com/",
      "https://electrical.v64digital.com/",
      "https://plumbing.v64digital.com/",
      "https://lanscape.v64digital.com/",
      "https://cleaning.v64digital.com/",
      "https://catering.v64digital.com/",
      "https://carpenters.v64digital.com/",
      "https://builders.v64digital.com/",
    ]);
  });

  it("opens a details dialog with live and source links", () => {
    render(<Projects />);
    fireEvent.click(screen.getByRole("button", { name: "Tiling: view details" }));
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByRole("heading", { name: "Tiling" })).toBeInTheDocument();
    expect(within(dialog).getByRole("link", { name: "Open the live Tiling site" })).toHaveAttribute(
      "href",
      "https://tiling.v64digital.com/",
    );
    expect(within(dialog).getByRole("link", { name: "Tiling source on GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/V64digital",
    );
  });
});

describe("Experience and education", () => {
  it("shows every senior role", () => {
    render(<Experience />);
    for (const role of EXPERIENCE) {
      expect(screen.getAllByText(role.title).length).toBeGreaterThan(0);
      expect(screen.getAllByText(role.org).length).toBeGreaterThan(0);
    }
  });

  it("shows the civil engineering diploma and local school logo", () => {
    render(<Education />);
    const school = EDUCATION[0];
    expect(screen.getAllByText(school.title).length).toBeGreaterThan(0);
    expect(screen.getAllByText(school.org).length).toBeGreaterThan(0);
    expect(screen.getByText(school.period)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: `${school.org} logo` })).toHaveAttribute(
      "src",
      "/logos/osun-state-college-of-technology.jpg",
    );
  });
});

describe("Contact", () => {
  it("offers every canonical contact route and the CV", () => {
    render(<Contact />);
    expect(screen.getByRole("link", { name: PROFILE.email })).toHaveAttribute(
      "href",
      "mailto:info@v64digital.com",
    );
    expect(screen.getByRole("button", { name: /Copy email address/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "github.com/V64digital" })).toHaveAttribute(
      "href",
      "https://github.com/V64digital",
    );
    expect(screen.getByRole("link", { name: "Telegram: @v64digital" })).toHaveAttribute(
      "href",
      "https://t.me/v64digital",
    );
    expect(screen.getByRole("link", { name: "Facebook: @v64digital" })).toHaveAttribute(
      "href",
      "https://www.facebook.com/v64digital",
    );
    expect(screen.getByRole("link", { name: /Download CV/ })).toHaveAttribute(
      "href",
      "/Mr-Damilare-Cv.pdf",
    );
  });

  it("asks for a name, email and message before sending", () => {
    render(<Contact />);
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    expect(screen.getByText(/Add your name/)).toBeInTheDocument();
    expect(screen.getByText(/Write a short message/)).toBeInTheDocument();
    expect(screen.getByText(/Add an email/)).toBeInTheDocument();
    expect(screen.getByLabelText("Name")).toHaveAttribute("aria-invalid", "true");
  });

  it("submits a valid message to Formspark", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(null, { status: 200 }));
    render(<Contact />);
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Ada" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "ada@example.com" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hello there" } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    await waitFor(() => expect(fetchSpy).toHaveBeenCalledTimes(1));
    expect(fetchSpy.mock.calls[0]![0]).toBe("https://submit-form.com/pqyIEbg3K");
    expect(await screen.findByText("Message sent. Thank you!")).toBeInTheDocument();
    fetchSpy.mockRestore();
  });

  it("links the design system and V64 Digital from the footer", async () => {
    const rootRoute = createRootRoute({ component: SiteFooter });
    const router = createRouter({
      routeTree: rootRoute.addChildren([
        createRoute({ getParentRoute: () => rootRoute, path: "/" }),
        createRoute({ getParentRoute: () => rootRoute, path: "/design-system" }),
      ]),
      history: createMemoryHistory({ initialEntries: ["/"] }),
    });
    render(<RouterProvider router={router} />);
    expect(await screen.findByRole("link", { name: "Design system" })).toHaveAttribute(
      "href",
      "/design-system",
    );
    expect(screen.getByRole("link", { name: "V64 Digital" })).toHaveAttribute(
      "href",
      "https://v64digital.com",
    );
  });
});

describe("Navigation", () => {
  it("links all six sections, the CV and the theme toggle", () => {
    render(<SiteNav />);
    const nav = screen.getByRole("navigation", { name: "Primary" });
    for (const label of ["About", "Skills", "Projects", "Experience", "Education", "Contact"]) {
      expect(within(nav).getByRole("link", { name: label })).toBeInTheDocument();
    }
    expect(within(nav).getByRole("link", { name: /Download CV/ })).toHaveAttribute(
      "href",
      "/Mr-Damilare-Cv.pdf",
    );
    expect(
      within(nav).getByRole("button", { name: /Switch to (dark|light) theme/ }),
    ).toBeInTheDocument();
  });
});
