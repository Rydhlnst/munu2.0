"use client";
import { Button } from "@/components/ui/button";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function NavbarDemo() {
  const navItems = [
    { name: "Home", link: "/" },
    { name: "Features", link: "/#features" },
    { name: "Pricing", link: "/#pricing" },
    { name: "About Us", link: "/#about" },
    { name: "Contact", link: "/#contact" },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="relative w-full flex items-center">
      <Navbar className="fixed top-0 left-0 right-0 flex items-center justify-center shadow-sm z-50">
        {/* Desktop Navigation */}
        <NavBody className="px-8">
          <Link href={"/"}>
            <h1 className="text-lg font-bold text-foreground text-pretty">MUNU</h1>
          </Link>
          <NavItems items={navItems} />
          <div className="flex items-center gap-2">
            <Button variant="outline">Login</Button>
            <Button variant="default">
              Sign Up 
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav className="px-8 !rounded-full py-4">
          <MobileNavHeader className="rounded-full px-4">
            <div>
              <h1 className="text-lg font-bold text-foreground">MUNU</h1>
            </div>
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
          </MobileNavHeader>

          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          >
            {navItems.map((item, idx) => (
              <a
                key={`mobile-link-${idx}`}
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className="relative text-foreground/80 hover:text-foreground transition-colors"
              >
                <span className="block">{item.name}</span>
              </a>
            ))}
            <div className="flex w-full flex-col gap-4 mt-4">
              <Button
                onClick={() => setIsMobileMenuOpen(false)}
                variant="outline"
                className="w-full"
              >
                Login
              </Button>
              <Button
                onClick={() => setIsMobileMenuOpen(false)}
                variant="default"
                className="w-full flex items-center gap-1"
              >
                Sign Up
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
    </div>
  );
}
