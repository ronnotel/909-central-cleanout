"use client";

import { useDeferredValue, useEffect, useMemo, useState, startTransition } from "react";
import type { LotView, ProgressStats } from "@/lib/types";
import { DISPOSITIONS, STATUSES, dispositionLabel } from "@/lib/types";
import { featuredPhotoSrc, photoSrc } from "@/lib/photos";

type AuthState = {
  authenticated: boolean;
  sampleAccess: boolean;
  codeConfigured?: boolean;
  mode?: "cursor" | "local-sim" | "access" | "code" | "none";
  email?: string | null;
  name?: string | null;
};

type LotsPayload = {
  lots: LotView[];
  meta: {
    title: string;
    property: string;
    album_url: string;
    photos_in_album: number;
  };
  rooms: string[];
  categories: string[];
  sections: string[];
  assignees: string[];
};

type ProgressPayload = {
  progress: ProgressStats;
  closerLook: { topic: string; detail: string; photos: string }[];
  albumUrl: string;
};

const HELPER_KEY = "cleanout-helper-name";

function formatWhen(iso: string | null): string {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Chicago",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function CleanoutApp() {
  const [auth, setAuth] = useState<AuthState | null>(null);
  const [code, setCode] = useState("");
  const [authError, setAuthError] = useState("");
  const [helperName, setHelperName] = useState("");
  const [q, setQ] = useState("");
  const deferredQ = useDeferredValue(q);
  const [room, setRoom] = useState("");
  const [category, setCategory] = useState("");
  const [section, setSection] = useState("");
  const [disposition, setDisposition] = useState("");
  const [status, setStatus] = useState("");
  const [assignee, setAssignee] = useState("");
  const [data, setData] = useState<LotsPayload | null>(null);
  const [progress, setProgress] = useState<ProgressPayload | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");
  const [draft, setDraft] = useState({
    disposition: "TBD",
    status: "open",
    assignee: "",
    dueNote: "",
    resolutionNote: "",
  });

  useEffect(() => {
    const stored = window.localStorage.getItem(HELPER_KEY) ?? "";
    void fetch("/api/auth")
      .then((r) => r.json())
      .then((j) => {
        const state = j as AuthState;
        setAuth(state);
        if (stored) {
          setHelperName(stored);
        } else if (state.name) {
          setHelperName(state.name);
        } else if (state.email) {
          setHelperName(state.email.split("@")[0] || state.email);
        } else {
          setHelperName("");
        }
      })
      .catch(() =>
        setAuth({ authenticated: false, sampleAccess: false, mode: "none" }),
      );
  }, []);

  async function unlock(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    });
    if (!res.ok) {
      const err = (await res.json().catch(() => ({}))) as { error?: string };
      setAuthError(err.error || "That code did not work. Try again.");
      return;
    }
    setAuth({
      authenticated: true,
      sampleAccess: false,
      mode: "code",
      email: auth?.email ?? null,
      name: auth?.name ?? null,
    });
  }

  async function refresh() {
    setLoading(true);
    const params = new URLSearchParams();
    if (deferredQ) params.set("q", deferredQ);
    if (room) params.set("room", room);
    if (category) params.set("category", category);
    if (section) params.set("section", section);
    if (disposition) params.set("disposition", disposition);
    if (status) params.set("status", status);
    if (assignee) params.set("assignee", assignee);
    try {
      const [lotsRes, progRes] = await Promise.all([
        fetch(`/api/lots?${params}`),
        fetch("/api/progress"),
      ]);
      if (lotsRes.status === 401 || progRes.status === 401) {
        setAuth({
          authenticated: false,
          sampleAccess: Boolean(auth?.sampleAccess),
          mode: "none",
        });
        return;
      }
      const lotsJson = (await lotsRes.json()) as LotsPayload;
      const progJson = (await progRes.json()) as ProgressPayload;
      startTransition(() => {
        setData(lotsJson);
        setProgress(progJson);
        setSelectedId((prev) => {
          if (prev && lotsJson.lots.some((l) => l.id === prev)) return prev;
          return lotsJson.lots[0]?.id ?? null;
        });
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!auth?.authenticated) return;
    void refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auth?.authenticated, deferredQ, room, category, section, disposition, status, assignee]);

  const selected = useMemo(
    () => data?.lots.find((l) => l.id === selectedId) ?? null,
    [data, selectedId],
  );

  useEffect(() => {
    if (!selected) return;
    setDraft({
      disposition: selected.disposition,
      status: selected.status,
      assignee: selected.assignee,
      dueNote: selected.dueNote,
      resolutionNote: selected.resolutionNote,
    });
    setSaveMsg("");
  }, [selected]);

  async function saveLot(extra?: Partial<typeof draft>) {
    if (!selected) return;
    const name = helperName.trim();
    if (!name) {
      setSaveMsg("Add your name above before saving.");
      return;
    }
    window.localStorage.setItem(HELPER_KEY, name);
    setSaving(true);
    setSaveMsg("");
    const body = { ...draft, ...extra, actor: name };
    const res = await fetch(`/api/lots/${selected.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    setSaving(false);
    if (!res.ok) {
      const err = (await res.json().catch(() => ({}))) as { error?: string };
      setSaveMsg(err.error || "Could not save.");
      return;
    }
    setSaveMsg("Saved.");
    await refresh();
  }

  if (!auth) {
    return (
      <main className="mx-auto flex min-h-screen max-w-lg items-center px-6 py-16">
        <p className="animate-fade text-[var(--ink-soft)]">Opening the cleanout board…</p>
      </main>
    );
  }

  if (!auth.authenticated) {
    return (
      <main className="relative mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 py-16">
        <div className="animate-rise panel rounded-[1.75rem] p-8 sm:p-10">
          <p className="mb-3 text-sm uppercase tracking-[0.18em] text-[var(--mist)]">
            Wilmette · Closing Jan 4, 2027
          </p>
          <h1 className="brand-mark text-4xl leading-tight text-[var(--ink)] sm:text-5xl">
            909 Central
            <span className="block text-[var(--leaf)]">Cleanout</span>
          </h1>
          <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed text-[var(--ink-soft)]">
            A shared board for family and friends clearing the house before close.
            Production uses Cloudflare Access (email OTP). Optional household code
            is a fallback when Access is not in front.
          </p>
          {auth.codeConfigured ? (
            <form onSubmit={unlock} className="mt-8 space-y-4">
              <label className="block text-sm text-[var(--ink-soft)]">
                Access code
                <input
                  className="field mt-2"
                  type="password"
                  autoComplete="current-password"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Household code"
                />
              </label>
              {authError ? (
                <p className="text-sm text-[var(--clay)]">{authError}</p>
              ) : null}
              {auth.sampleAccess ? (
                <p className="text-sm text-[var(--ink-soft)]">
                  Local development only: sample code is available on this machine.
                </p>
              ) : null}
              <button className="btn btn-primary w-full sm:w-auto" type="submit">
                Open the board
              </button>
            </form>
          ) : (
            <p className="mt-8 text-sm leading-relaxed text-[var(--ink-soft)]">
              Open{" "}
              <a
                className="underline decoration-[var(--leaf)] underline-offset-2"
                href="https://909cleanout.baakkonen.org"
              >
                909cleanout.baakkonen.org
              </a>{" "}
              and complete the Cloudflare Access email sign-in. Ask Ron to add your
              email to the allow-list if you are blocked.
            </p>
          )}
        </div>
      </main>
    );
  }

  const done = progress?.progress.byStatus.done ?? 0;
  const total = progress?.progress.total ?? 0;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const albumUrl = progress?.albumUrl || data?.meta.album_url || "";

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <header className="animate-rise mb-8 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <p className="mb-2 text-sm uppercase tracking-[0.18em] text-[var(--mist)]">
            {data?.meta.property || "Cleanout board"}
          </p>
          <h1 className="brand-mark text-4xl leading-[1.05] text-[var(--ink)] sm:text-5xl">
            {data?.meta.title?.includes("Sample")
              ? "Cleanout preview"
              : "909 Central Cleanout"}
          </h1>
          <p className="mt-3 max-w-xl text-[1.05rem] leading-relaxed text-[var(--ink-soft)]">
            Browse lots, claim what you can move, and log gift / donate / sell / haul
            decisions before closing.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              className="btn btn-ghost"
              href={albumUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open photo album ({data?.meta.photos_in_album ?? 37})
            </a>
            <label className="flex items-center gap-2 text-sm text-[var(--ink-soft)]">
              Working as
              <input
                className="field !w-44 !py-2"
                value={helperName}
                onChange={(e) => setHelperName(e.target.value)}
                placeholder="Your name"
              />
            </label>
          </div>
        </div>

        <div className="panel animate-rise rounded-3xl p-5" style={{ animationDelay: "80ms" }}>
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <p className="text-sm text-[var(--ink-soft)]">Days to closing</p>
              <p className="brand-mark text-3xl text-[var(--leaf-deep)]">
                {progress?.progress.daysRemaining ?? "—"}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-[var(--ink-soft)]">Resolved</p>
              <p className="text-2xl font-semibold tabular-nums">
                {done}/{total}
              </p>
            </div>
          </div>
          <div className="progress-bar mt-4">
            <span style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs sm:text-sm">
            {STATUSES.map((s) => (
              <div key={s} className="rounded-2xl bg-white/60 px-2 py-2">
                <div className="status-pill mx-auto" data-status={s}>
                  {s}
                </div>
                <div className="mt-1 font-semibold tabular-nums">
                  {progress?.progress.byStatus[s] ?? 0}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {DISPOSITIONS.map((d) => (
              <span
                key={d}
                className="rounded-full border border-[var(--line)] bg-white/50 px-2.5 py-1 text-xs text-[var(--ink-soft)]"
              >
                {dispositionLabel(d)}: {progress?.progress.byDisposition[d] ?? 0}
              </span>
            ))}
          </div>
        </div>
      </header>

      <section className="animate-fade mb-5 grid gap-3 rounded-3xl border border-[var(--line)] bg-white/50 p-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
        <input
          className="field sm:col-span-2 xl:col-span-2"
          placeholder="Search name, room, notes…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <select className="field" value={section} onChange={(e) => setSection(e.target.value)}>
          <option value="">All sections</option>
          {(data?.sections ?? []).map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select className="field" value={room} onChange={(e) => setRoom(e.target.value)}>
          <option value="">All rooms</option>
          {(data?.rooms ?? []).map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
        <select
          className="field"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All categories</option>
          {(data?.categories ?? []).map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          className="field"
          value={disposition}
          onChange={(e) => setDisposition(e.target.value)}
        >
          <option value="">All dispositions</option>
          {DISPOSITIONS.map((d) => (
            <option key={d} value={d}>
              {dispositionLabel(d)}
            </option>
          ))}
        </select>
        <select className="field" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <input
          className="field xl:col-span-1 sm:col-span-2"
          list="assignee-list"
          placeholder="Filter by assignee"
          value={assignee}
          onChange={(e) => setAssignee(e.target.value)}
        />
        <datalist id="assignee-list">
          {(data?.assignees ?? []).map((a) => (
            <option key={a} value={a} />
          ))}
        </datalist>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="panel overflow-hidden rounded-[1.5rem]">
          <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
            <h2 className="font-semibold">
              Lots{" "}
              <span className="font-normal text-[var(--ink-soft)]">
                ({data?.lots.length ?? 0}
                {loading ? " · updating" : ""})
              </span>
            </h2>
            <button className="btn btn-ghost !py-2 !px-3 text-sm" type="button" onClick={() => void refresh()}>
              Refresh
            </button>
          </div>
          <ul className="max-h-[70vh] divide-y divide-[var(--line)] overflow-y-auto">
            {(data?.lots ?? []).map((lot) => {
              const thumb = featuredPhotoSrc(lot.photoList);
              return (
              <li key={lot.id}>
                <button
                  type="button"
                  className="lot-row flex w-full items-stretch gap-3 border-l-2 border-transparent px-4 py-3 text-left"
                  data-active={selectedId === lot.id}
                  onClick={() => setSelectedId(lot.id)}
                >
                  {thumb ? (
                    <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[var(--paper)] sm:h-[4.5rem] sm:w-[4.5rem]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={thumb}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </span>
                  ) : (
                    <span
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-[var(--paper)] text-[0.65rem] uppercase tracking-wide text-[var(--mist)] sm:h-[4.5rem] sm:w-[4.5rem]"
                      aria-hidden
                    >
                      No photo
                    </span>
                  )}
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-medium uppercase tracking-wide text-[var(--mist)]">
                        {lot.id}
                      </span>
                      <span className="status-pill" data-status={lot.status}>
                        {lot.status}
                      </span>
                      <span className="rounded-full bg-[var(--paper-deep)] px-2 py-0.5 text-xs text-[var(--ink-soft)]">
                        {dispositionLabel(lot.disposition)}
                      </span>
                    </span>
                    <span className="font-medium leading-snug">{lot.name}</span>
                    <span className="text-sm text-[var(--ink-soft)]">
                      {lot.room} · {lot.category}
                      {lot.assignee ? ` · ${lot.assignee}` : ""}
                    </span>
                  </span>
                </button>
              </li>
              );
            })}
            {!loading && (data?.lots.length ?? 0) === 0 ? (
              <li className="px-4 py-10 text-center text-[var(--ink-soft)]">
                No lots match these filters.
              </li>
            ) : null}
          </ul>
        </section>

        <aside className="panel animate-fade rounded-[1.5rem] p-5 sm:p-6">
          {selected ? (
            <div className="space-y-5">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[var(--mist)]">
                  {selected.id} · {selected.section}
                </p>
                <h2 className="brand-mark mt-1 text-3xl leading-tight">{selected.name}</h2>
                <p className="mt-2 text-[var(--ink-soft)]">
                  {selected.room} · {selected.category}
                </p>
              </div>

              <p className="leading-relaxed text-[var(--ink)]">{selected.description}</p>
              {selected.notes ? (
                <p className="rounded-2xl bg-[var(--paper)] px-3 py-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                  Catalog note: {selected.notes}
                </p>
              ) : null}

              <div>
                <div className="mb-2 flex items-baseline justify-between gap-3">
                  <p className="text-sm font-medium">Photos</p>
                  {albumUrl ? (
                    <a
                      className="text-xs text-[var(--mist)] underline-offset-2 hover:underline"
                      href={albumUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Full album
                    </a>
                  ) : null}
                </div>
                {selected.photoList.length ? (
                  <div className="grid grid-cols-2 gap-2">
                    {selected.photoList.map((p, index) => {
                      const src = photoSrc(p);
                      const featured = index === 0 && selected.photoList.length > 1;
                      if (!src) {
                        return (
                          <a
                            key={p}
                            className="rounded-xl border border-[var(--line)] bg-white/70 px-3 py-2 text-sm"
                            href={albumUrl || undefined}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {p}
                          </a>
                        );
                      }
                      return (
                        <a
                          key={p}
                          href={src}
                          target="_blank"
                          rel="noreferrer"
                          className={`group block overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--paper)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--leaf)] ${
                            featured ? "col-span-2" : ""
                          }`}
                          title={`${p} — open larger`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={src}
                            alt={`${selected.name} — ${p}`}
                            loading="lazy"
                            className={`w-full object-cover transition duration-300 group-hover:scale-[1.02] ${
                              featured ? "aspect-[16/10]" : "aspect-[4/3]"
                            }`}
                          />
                          <span className="block px-2 py-1.5 text-xs text-[var(--ink-soft)]">
                            {p}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                ) : (
                  <span className="text-sm text-[var(--ink-soft)]">No photo numbers listed</span>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-sm text-[var(--ink-soft)]">
                  Disposition
                  <select
                    className="field mt-1"
                    value={draft.disposition}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, disposition: e.target.value }))
                    }
                  >
                    {DISPOSITIONS.map((d) => (
                      <option key={d} value={d}>
                        {dispositionLabel(d)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-sm text-[var(--ink-soft)]">
                  Status
                  <select
                    className="field mt-1"
                    value={draft.status}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, status: e.target.value }))
                    }
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-sm text-[var(--ink-soft)]">
                  Assignee
                  <input
                    className="field mt-1"
                    value={draft.assignee}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, assignee: e.target.value }))
                    }
                    placeholder="Who is taking this?"
                  />
                </label>
                <label className="text-sm text-[var(--ink-soft)]">
                  Due note
                  <input
                    className="field mt-1"
                    value={draft.dueNote}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, dueNote: e.target.value }))
                    }
                    placeholder="This weekend / before Dec 20"
                  />
                </label>
              </div>

              <label className="block text-sm text-[var(--ink-soft)]">
                Resolution note
                <textarea
                  className="field mt-1 min-h-24"
                  value={draft.resolutionNote}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, resolutionNote: e.target.value }))
                  }
                  placeholder="What happened, pickup booked, gifted to…"
                />
              </label>

              <div className="flex flex-wrap gap-2">
                <button
                  className="btn btn-ghost"
                  type="button"
                  disabled={saving}
                  onClick={() => {
                    const name = helperName.trim() || "helper";
                    const next = {
                      assignee: draft.assignee || name,
                      status:
                        draft.status === "open" ? "in progress" : draft.status,
                    };
                    setDraft((d) => ({ ...d, ...next }));
                    void saveLot(next);
                  }}
                >
                  Claim lot
                </button>
                <button
                  className="btn btn-primary"
                  type="button"
                  disabled={saving}
                  onClick={() => void saveLot()}
                >
                  {saving ? "Saving…" : "Save resolution"}
                </button>
              </div>
              {saveMsg ? (
                <p className="text-sm text-[var(--leaf-deep)]">{saveMsg}</p>
              ) : null}
              {selected.updatedAt ? (
                <p className="text-xs text-[var(--mist)]">
                  Last update {formatWhen(selected.updatedAt)}
                  {selected.updatedBy ? ` by ${selected.updatedBy}` : ""}
                  <span className="ml-1">(America/Chicago)</span>
                </p>
              ) : null}
            </div>
          ) : (
            <p className="text-[var(--ink-soft)]">Select a lot to assign or resolve it.</p>
          )}
        </aside>
      </div>

      {progress?.closerLook?.length ? (
        <section className="panel mt-8 rounded-[1.5rem] p-5 sm:p-6">
          <h2 className="brand-mark text-2xl">Needs a closer look</h2>
          <p className="mt-1 text-sm text-[var(--ink-soft)]">
            Open questions from the catalog — still worth an on-site pass.
          </p>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {progress.closerLook.map((item) => (
              <li
                key={item.topic}
                className="rounded-2xl border border-[var(--line)] bg-white/60 px-4 py-3"
              >
                <div className="font-medium">{item.topic}</div>
                <p className="mt-1 text-sm leading-relaxed text-[var(--ink-soft)]">
                  {item.detail}
                </p>
                {item.photos ? (
                  <p className="mt-2 text-xs text-[var(--mist)]">{item.photos}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  );
}
