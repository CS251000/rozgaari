import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

import LandingPage from "@/components/LandingPage/LandingPage";

export default async function Home() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();

  if (data.user) {
    const { data: user, error } = await supabase
      .from("users")
      .select("role")
      .eq("user_id", data.user.id)
      .single();

    if (user) {
      if (user.role === "JobSeeker") {
        redirect("/seeker-dashboard");
      } else if (user.role === "JobGiver") {
        redirect("/giver-dashboard");
      }
    }
  }

  return (
    <main className="bg-gray-100 min-h-screen text-black flex flex-col">
      <LandingPage />
    </main>
  );
}

