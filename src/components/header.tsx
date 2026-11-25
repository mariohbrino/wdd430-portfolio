import NavLink from "@/components/nav-link";
import { ThemeToggle } from "@/components/theme-toggle";
import { connection } from "next/server";
import { Suspense } from "react";

import { AuthControls } from "@/components/auth-controls";

const NavItem = async ({
  href,
  label,
  requireAuth,
}: {
  href: string;
  label: string;
  requireAuth: boolean;
}) => {
  if (requireAuth) {
    await connection();
    const { auth } = await import("@/auth");
    const session = await auth();

    if (!session) {
      return null;
    }
  }

  return (
    <li key={href}>
      <NavLink
        href={href}
        activeStyle="font-bold"
        className="text-black hover:text-gray-600 dark:text-white dark:hover:text-gray-200"
      >
        {label}
      </NavLink>
    </li>
  );
};

const navMenu = [
  { href: "/", label: "Home", requireAuth: false },
  { href: "/projects", label: "Projects", requireAuth: true },
  { href: "/about", label: "About", requireAuth: false },
  { href: "/contact", label: "Contact", requireAuth: false },
];

export default function Header() {
  return (
    <header className="border-border bg-background-accent sticky top-0 z-50 border-b">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
        <div className="text-xl font-bold text-black dark:text-white">
          Mario Brino
        </div>
        <div className="flex items-center space-x-4">
          <nav className="space-x-4">
            <ul className="flex space-x-4">
              {navMenu.map(({ href, label, requireAuth }) => (
                <Suspense
                  key={href}
                  fallback={null}
                >
                  <NavItem
                    href={href}
                    label={label}
                    requireAuth={requireAuth}
                  />
                </Suspense>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
          <Suspense fallback={<span role="status">Loading...</span>}>
            <AuthControls />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
