import SeekerDashboard from "@/components/SeekerDashboard/SeekerDashboard";
import SeekerNavbar from "@/components/SeekerDashboard/Navbar";
import { createClient } from "@/utils/supabase/server";

export default async function SeekerDashboardPage({ user = null }) {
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
      <SeekerNavbar user={user} />
      <SeekerDashboard />
    </div>
  );
}
