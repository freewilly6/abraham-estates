import { createClient } from "@/lib/supabase/server";
import AdminNav from "@/components/admin/AdminNav";
import SignOutButton from "@/components/admin/SignOutButton";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // The login page handles its own chrome; middleware redirects
  // unauthenticated users there before this layout runs for other pages.
  const configured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  if (!configured) {
    // Only /admin/login is reachable without Supabase (middleware enforces it)
    return <>{children}</>;
  }

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    // /admin/login — render bare
    return <>{children}</>;
  }

  // Is this signed-in user an authorized admin?
  const { data: adminRow } = await supabase
    .from("admins")
    .select("email")
    .eq("email", user.email)
    .maybeSingle();

  if (!adminRow) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6">
        <div className="w-full max-w-md bg-coal border border-cream/10 p-10 text-center">
          <p className="font-serif text-3xl">Not Authorized</p>
          <p className="mt-4 text-sm text-sand leading-relaxed">
            You&apos;re signed in as{" "}
            <span className="text-cream">{user.email}</span>, but this account
            isn&apos;t on the admin list. Add it to the{" "}
            <span className="text-cream">admins</span> table in Supabase to
            grant access.
          </p>
          <div className="mt-8">
            <SignOutButton />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <AdminNav email={user.email ?? ""} />
      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
    </div>
  );
}
