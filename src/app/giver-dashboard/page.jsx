import { createClient } from "@/utils/supabase/server";
import GiverDashboard from "@/components/GiverDashboard/GiverDashboard";
import GiverNavbar from "@/components/GiverDashboard/Navbar";

export default async function GiverDashboardPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();

  var user = null;
  if (data?.user) {
    const { data: dbUser } = await supabase
      .from("users")
      .select("*")
      .eq("user_id", data.user.id)
      .single();

    user = dbUser ?? { id: data.user.id, email: data.user.email };
  }

  return (
    <div>
      <GiverNavbar user={user} />
      <GiverDashboard />
    </div>
  );
}
