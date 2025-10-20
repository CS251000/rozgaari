import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { Button } from "@/components/ui/button"; // added
import { signout } from "@/lib/auth-actions";

// ...existing code...
const UserProfile = ({ user = null }) => {
  // safe getters with fallbacks for different user shapes
  const avatarUrl =
    user?.user_metadata?.avatar_url ?? user?.avatar_url ?? user?.avatar ?? null;
  const fullName =
    user?.user_metadata?.full_name ??
    user?.full_name ??
    user?.name ??
    user?.email ??
    "";

  const initials =
    (fullName &&
      fullName
        .split(" ")
        .map((p) => p[0])
        .join("")
        .slice(0, 2)) ||
    (user?.email && user.email.slice(0, 2)) ||
    "";

  return (
    <div>
      {user ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="rounded-full focus:outline-none">
              <Avatar>
                {avatarUrl ? (
                  <AvatarImage src={avatarUrl} alt={fullName || "User"} />
                ) : (
                  <AvatarFallback>{initials}</AvatarFallback>
                )}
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
    </div>
  );
};

export default UserProfile;
// ...existing code...
