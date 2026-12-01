"use client";

import { useMemo, useState } from "react";
import { signOut } from "next-auth/react";

type Message = { id: string; name: string; email: string; message: string; read: boolean; createdAt: string };

const shortDateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const fullDateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "UTC",
});

export default function AdminInbox({ initialMessages, email }: { initialMessages: Message[]; email: string }) {
  const [messages, setMessages] = useState(initialMessages);
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [selected, setSelected] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const unread = messages.filter((item) => !item.read).length;
  const shown = useMemo(() => filter === "unread" ? messages.filter((item) => !item.read) : messages, [filter, messages]);
  const active = messages.find((item) => item.id === selected);

  async function update(id: string, action: "read" | "delete") {
    setBusy(id);
    const response = await fetch(`/api/admin/messages/${id}`, action === "delete"
      ? { method: "DELETE" }
      : { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ read: !messages.find((item) => item.id === id)?.read }) });
    if (response.ok) {
      if (action === "delete") { setMessages((items) => items.filter((item) => item.id !== id)); setSelected(null); }
      else setMessages((items) => items.map((item) => item.id === id ? { ...item, read: !item.read } : item));
    }
    setBusy(null);
  }

  return <main className="admin-shell min-h-screen">
    <aside className="admin-sidebar">
      <a href="/" className="font-display text-2xl tracking-wide">Bhim Pal<span className="text-terracotta">.</span></a>
      <p className="mt-1 text-[9px] uppercase tracking-[.24em] text-stone-light">Studio administration</p>
      <div className="mt-12 text-[10px] uppercase tracking-[.2em] text-stone-light">Workspace</div>
      <div className="mt-4 flex items-center justify-between border-l-2 border-terracotta bg-[#eee7dc] px-4 py-3 text-sm">
        <span>Enquiries</span><span className="rounded-full bg-terracotta px-2 py-0.5 text-[10px] text-white">{unread}</span>
      </div>
      <div className="mt-auto border-t border-[#ded5c8] pt-5">
        <div className="truncate text-xs">{email}</div>
        <button onClick={() => signOut({ callbackUrl: "/admin/login" })} className="mt-3 text-xs text-stone hover:text-terracotta">Sign out ↗</button>
      </div>
    </aside>
    <section className="admin-main">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ded5c8] px-6 py-5 sm:px-10">
        <div className="text-xs text-stone"><a href="/" className="hover:text-charcoal">Portfolio</a><span className="mx-2">/</span>Admin</div>
        <span className="text-[10px] uppercase tracking-[.18em] text-stone">Studio inbox</span>
      </header>
      <div className="px-6 py-9 sm:px-10 sm:py-12">
        <p className="text-[10px] uppercase tracking-[.28em] text-terracotta">Good to see you</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-5">
          <div><h1 className="font-display text-4xl sm:text-5xl">Enquiries</h1><p className="mt-2 text-sm text-stone">Messages sent through your portfolio contact form.</p></div>
          <div className="border border-[#ded5c8] bg-[#faf8f3] px-5 py-3"><span className="font-display text-3xl">{messages.length}</span><span className="ml-3 text-[10px] uppercase tracking-widest text-stone">Total messages</span></div>
        </div>
        <div className="mt-9 flex items-center gap-6 border-b border-[#ded5c8] text-xs uppercase tracking-[.16em]">
          <button onClick={() => setFilter("all")} className={`admin-tab ${filter === "all" ? "active" : ""}`}>All <span className="ml-1 text-stone">{messages.length}</span></button>
          <button onClick={() => setFilter("unread")} className={`admin-tab ${filter === "unread" ? "active" : ""}`}>Unread <span className="ml-1 text-stone">{unread}</span></button>
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(280px,.8fr)]">
          <div className="divide-y divide-[#e4ddd2] border-y border-[#ded5c8] bg-[#faf8f3]">
            {shown.length ? shown.map((item) => <button key={item.id} onClick={() => setSelected(item.id)} className={`w-full p-5 text-left transition hover:bg-[#f3eee5] ${selected === item.id ? "bg-[#f3eee5]" : ""}`}>
              <div className="flex items-start gap-3"><span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${item.read ? "bg-[#d0c8bc]" : "bg-terracotta"}`} />
                <div className="min-w-0 flex-1"><div className="flex flex-wrap justify-between gap-2"><span className={`text-sm ${item.read ? "" : "font-semibold"}`}>{item.name}</span><time className="text-[10px] text-stone">{shortDateFormatter.format(new Date(item.createdAt))}</time></div>
                  <div className="mt-1 text-xs text-stone">{item.email}</div><p className="mt-3 line-clamp-2 text-xs leading-5 text-[#62584e]">{item.message}</p></div>
              </div>
            </button>) : <div className="p-10 text-center text-sm text-stone">{filter === "unread" ? "You’re all caught up." : "No enquiries yet. New messages will appear here."}</div>}
          </div>
          <article className="min-h-[260px] border border-[#ded5c8] bg-[#faf8f3] p-6 sm:p-7">
            {active ? <><div className="flex items-start justify-between gap-3"><div><p className="text-[10px] uppercase tracking-[.22em] text-terracotta">Message details</p><h2 className="mt-3 font-display text-3xl">{active.name}</h2><a className="mt-1 inline-block text-xs text-stone hover:text-terracotta" href={`mailto:${active.email}`}>{active.email}</a></div><button title="Delete message" onClick={() => update(active.id, "delete")} disabled={busy === active.id} className="text-lg text-stone hover:text-red-700">×</button></div>
              <div className="my-5 border-t border-[#e4ddd2]"/><time className="text-[10px] uppercase tracking-wider text-stone">{fullDateFormatter.format(new Date(active.createdAt))} UTC</time><p className="mt-5 whitespace-pre-wrap text-sm leading-7">{active.message}</p>
              <div className="mt-7 flex flex-wrap gap-3"><a href={`mailto:${active.email}?subject=${encodeURIComponent("Re: Your enquiry")}`} className="bg-charcoal px-4 py-3 text-[10px] uppercase tracking-widest text-white hover:bg-terracotta">Reply by email ↗</a><button disabled={busy === active.id} onClick={() => update(active.id, "read")} className="border border-[#d8cec0] px-4 py-3 text-[10px] uppercase tracking-widest hover:border-charcoal">Mark as {active.read ? "unread" : "read"}</button></div>
            </> : <div className="flex h-full min-h-[220px] flex-col items-center justify-center text-center"><span className="font-display text-4xl text-[#c8bdb0]">✳</span><p className="mt-3 text-sm text-stone">Select an enquiry to read it</p><p className="mt-1 text-xs text-stone-light">Your correspondence stays private.</p></div>}
          </article>
        </div>
      </div>
    </section>
  </main>;
}
