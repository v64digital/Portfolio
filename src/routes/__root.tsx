import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { ChatbotWidget } from "@/components/site/ChatbotWidget";

const primaryBtn =
  "press inline-flex h-10 items-center justify-center rounded-control bg-fg px-4 text-[14px] font-medium text-bg transition-[transform,opacity] duration-150 hover:opacity-90";
const secondaryBtn =
  "press inline-flex h-10 items-center justify-center rounded-control border border-line-strong px-4 text-[14px] font-medium text-fg transition-[transform,background-color] duration-150 hover:bg-raised";

function StatusShell({ code, children }: { code: string; children: ReactNode }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-bg px-5 py-12 text-fg">
      <div className="w-full max-w-md">
        <p className="font-mono text-[13px] text-fg-subtle">{code}</p>
        {children}
      </div>
    </main>
  );
}

function NotFoundComponent() {
  return (
    <StatusShell code="404">
      <h1 className="mt-3 text-[28px] font-semibold leading-tight tracking-[-0.03em]">
        This page doesn&rsquo;t exist.
      </h1>
      <p className="mt-3 text-fg-muted">The link may be broken or the page may have moved.</p>
      <div className="mt-8">
        <Link to="/" className={primaryBtn}>
          Back to home
        </Link>
      </div>
    </StatusShell>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  const errorMessage = error instanceof Error ? error.message : "Unexpected error";

  return (
    <StatusShell code="500">
      <h1 className="mt-3 text-[28px] font-semibold leading-tight tracking-[-0.03em]">
        Something went wrong.
      </h1>
      <p className="mt-3 text-fg-muted">The page hit an error while loading. Try again.</p>
      <pre className="panel mt-6 overflow-x-auto p-3 font-mono text-[12px] text-fg-muted">
        {errorMessage}
      </pre>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className={primaryBtn}
        >
          Try again
        </button>
        <a href="/" className={secondaryBtn}>
          Back to home
        </a>
      </div>
    </StatusShell>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "author", content: "V64 Digital — Mr Damilare" },
      { title: "V64 Digital — Mr Damilare, Senior Web Developer | Nigeria" },
      {
        name: "description",
        content:
          "Portfolio of V64 Digital — Mr Damilare, a senior web developer in Nigeria leading nine V64digital service websites. Responsive, fast and production-ready web development.",
      },
      {
        property: "og:title",
        content: "V64 Digital — Mr Damilare, Senior Web Developer | Nigeria",
      },
      {
        property: "og:description",
        content:
          "Senior web developer in Nigeria building and leading nine V64digital service websites with React, TypeScript and a shared design system.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_NG" },
      { property: "og:image", content: "/v64-photo.png" },
      { property: "og:image:width", content: "1342" },
      { property: "og:image:height", content: "1172" },
      { property: "og:image:alt", content: "V64 Digital — Mr Damilare, Senior Web Developer" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "V64 Digital — Mr Damilare, Senior Web Developer | Nigeria",
      },
      {
        name: "twitter:description",
        content:
          "Senior web developer in Nigeria building and leading nine V64digital service websites with React, TypeScript and a shared design system.",
      },
      { name: "twitter:image", content: "/v64-photo.png" },
      { name: "twitter:image:alt", content: "V64 Digital — Mr Damilare, Senior Web Developer" },
      { name: "theme-color", content: "#174a8b", media: "(prefers-color-scheme: light)" },
      { name: "theme-color", content: "#174a8b", media: "(prefers-color-scheme: dark)" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Geist+Mono:wght@400;500&family=Kantumruy+Pro:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600..800&family=Allura&display=swap",
      },
      
      { rel: "icon", href: "/v64-photo.png", type: "image/png" },
      { rel: "icon", href: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var d=document.documentElement;d.classList.add('js');try{if(localStorage.getItem('theme')==='dark'){d.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      
      <Outlet />
      <ChatbotWidget />
    </QueryClientProvider>
  );
}
