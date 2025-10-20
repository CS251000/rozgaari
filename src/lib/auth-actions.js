"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { createClient } from "@/utils/supabase/server";

export async function login(formData) {
  const supabase = await createClient();

  // debug guard
  if (!supabase || typeof supabase.auth === "undefined") {
    console.error(
      "createClient() returned invalid supabase in login:",
      supabase
    );
    redirect("/error");
  }

  // type-casting here for convenience
  // in practice, you should validate your inputs
  const data = {
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const { error } = await supabase.auth.signInWithPassword(data);

  if (error) {
    redirect("/error");
  }

  revalidatePath("/", "layout");
  redirect("/");
}

export async function signup(formData) {
  const supabase = await createClient();

  // debug guard
  if (!supabase || typeof supabase.auth === "undefined") {
    console.error("createClient() returned invalid supabase:", supabase);
    return redirect("/error?message=Could not create Supabase client.");
  }

  const firstName = formData.get("first-name");
  const lastName = formData.get("last-name");
  const role = formData.get("role");
  const email = formData.get("email");
  const password = formData.get("password");

  const { data: existingUser, error: existingUserError } = await supabase
    .from("users")
    .select("email")
    .eq("email", email)
    .single();

  if (existingUser) {
    return redirect("/error?message=User with this email already exists.");
  }

  const data = {
    email: email,
    password: password,
    options: {
      data: {
        full_name: `${firstName} ${lastName}`,
        email: email,
        role: role,
      },
    },
  };

  const { data: signUpData, error: signUpError } = await supabase.auth.signUp(
    data
  );

  if (signUpError) {
    console.error("Sign up error:", signUpError);
    return redirect(`/error?message=${signUpError.message}`);
  }

  if (signUpData.user) {
    const { error: insertError } = await supabase.from("users").insert([
      {
        user_id: signUpData.user.id,
        email: email,
        role: role,
      },
    ]);

    if (insertError) {
      console.error("Error inserting user into public.users:", insertError);
      return redirect(`/error?message=${insertError.message}`);
    }
  }

  revalidatePath("/", "layout");
  redirect("/");
}

export async function signout() {
  const supabase = await createClient();

  if (!supabase || typeof supabase.auth === "undefined") {
    console.error(
      "createClient() returned invalid supabase in signout:",
      supabase
    );
    redirect("/error");
  }

  const { error } = await supabase.auth.signOut();
  if (error) {
    console.log(error);
    redirect("/error");
  }

  redirect("/");
}

export async function signInWithGoogle() {
  const supabase = await createClient();

  if (!supabase || typeof supabase.auth === "undefined") {
    console.error(
      "createClient() returned invalid supabase in signInWithGoogle:",
      supabase
    );
    redirect("/error");
  }

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      queryParams: {
        access_type: "offline",
        prompt: "consent",
      },
    },
  });

  if (error) {
    console.log(error);
    redirect("/error");
  }

  redirect(data.url);
}
