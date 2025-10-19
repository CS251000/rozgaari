"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import logo from "../../../public/assets/logo.png";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { signout } from "@/lib/auth-actions";
import { Button } from "../ui/button";

export default function LandingNavbar({ user = null }) {
  return (
    <header className="w-full bg-transparent">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav className="flex h-16 items-center justify-between">
          {/* left: logo */}
          <div className="flex items-center gap-4">
            <Image src={logo} alt="Rozgaari Logo" width={40} height={40} />
            <Link href="/" className="text-xl font-bold">
              Rozgaari
            </Link>
          </div>

          {/* center: nav links (hidden on small screens) */}
          <div className="hidden md:flex md:items-center md:space-x-6">
            <Link href="/" className="text-sm font-medium hover:underline">
              Home
            </Link>
            <Link
              href="/features"
              className="text-sm font-medium hover:underline"
            >
              Features
            </Link>
            <Link
              href="/pricing"
              className="text-sm font-medium hover:underline"
            >
              Pricing
            </Link>
            <Link href="/docs" className="text-sm font-medium hover:underline">
              Docs
            </Link>
          </div>

          {/* authentication */}
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="rounded-full focus:outline-none">
                  <Avatar>
                    <AvatarImage
                      src={user.user_metadata.avatar_url}
                      alt={user.user_metadata.full_name}
                    />
                    <AvatarFallback>
                      {user.user_metadata.full_name?.slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link href="/dashboard">Dashboard</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/profile">Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/settings">Settings</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <form action={signout}>
                    <button type="submit">Sign out</button>
                  </form>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link href="/auth/login">
                <Button variant="ghost" size="sm">
                  Sign in
                </Button>
              </Link>
              <Link href="/auth/signup">
                <Button size="sm">Sign up</Button>
              </Link>
            </div>
          )}

          {/* mobile menu trigger */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 px-4">
                <div className="flex items-center justify-between py-4">
                  <SheetTitle className="sr-only">Menu</SheetTitle>
                  <Image
                    src={logo}
                    alt="Rozgaari Logo"
                    width={40}
                    height={40}
                  />
                  {/* <SheetTrigger asChild>
                      <Button variant="ghost" size="icon" aria-label="Close menu">
                        <X className="h-5 w-5" />
                      </Button>
                    </SheetTrigger> */}
                </div>

                <div className="mt-4 space-y-4">
                  <Input
                    placeholder="Search jobs, companies..."
                    aria-label="Search"
                  />

                  <div className="flex flex-col gap-2">
                    <Link
                      href="/"
                      className="block rounded-lg px-3 py-2 font-medium hover:bg-muted/60"
                    >
                      Home
                    </Link>
                    <Link
                      href="/features"
                      className="block rounded-lg px-3 py-2 font-medium hover:bg-muted/60"
                    >
                      Features
                    </Link>
                    <Link
                      href="/pricing"
                      className="block rounded-lg px-3 py-2 font-medium hover:bg-muted/60"
                    >
                      Pricing
                    </Link>
                    <Link
                      href="/docs"
                      className="block rounded-lg px-3 py-2 font-medium hover:bg-muted/60"
                    >
                      Docs
                    </Link>
                  </div>

                  <div className="pt-4">
                    {user ? (
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage
                            src={user.user_metadata.avatar_url}
                            alt={user.user_metadata.full_name}
                          />
                          <AvatarFallback>
                            {user.user_metadata.full_name?.slice(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-semibold">
                            {user.user_metadata.full_name}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {user.email}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <Link href="/signin" className="w-full">
                          <Button variant="ghost" className="w-full">
                            Sign in
                          </Button>
                        </Link>
                        <Link href="/signup" className="w-full">
                          <Button className="w-full">Sign up</Button>
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>
    </header>
  );
}
