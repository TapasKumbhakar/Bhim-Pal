import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AdminInbox from "./ui/AdminInbox";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/admin/login");
  const messages = await prisma.message.findMany({ orderBy: { createdAt: "desc" } });
  return <AdminInbox initialMessages={messages.map((message: any) => ({ ...message, createdAt: message.createdAt.toISOString() }))} email={session.user?.email || "Admin"} />;
}
