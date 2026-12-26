import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import {
  Bell,
  Check,
  ChevronLeft,
  ChevronRight,
  Globe,
  LifeBuoy,
  Lock,
  LogOut,
  ShieldCheck,
  UserCog,
} from "lucide-react";
import { MobileShell } from "@/components/tian/mobile-shell";
import { ProfileCard } from "@/components/tian/profile-card";
import { useContacts } from "@/lib/contacts-store";
import { setMessagePrivacy, useMessagePrivacy, type MessagePrivacy } from "@/lib/chat-store";
import {
  setStatusPrivacy,
  useStatusPrivacy,
  useStatusExceptIds,
  useStatusOnlyIds,
  toggleStatusExcept,
  toggleStatusOnly,
  PRIVACY_LABEL,
  type StatusPrivacy,
} from "@/lib/status-store";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — TIAN" },
      {
        name: "description",
        content: "Manage your TIAN account, privacy, notifications and Award verification.",
      },
      { property: "og:title", content: "Settings — TIAN" },
      { property: "og:description", content: "Account, privacy and notification settings." },
    ],
  }),
  component: SettingsScreen,
});

const GROUPS: { title: string; items: { icon: typeof Bell; label: string; hint: string }[] }[] = [
  {
    title: "Account",
    items: [
      { icon: UserCog, label: "Account details", hint: "Name, email, country" },
      { icon: ShieldCheck, label: "Award verification", hint: "Pending review" },
      { icon: Globe, label: "Language & region", hint: "English (UK)" },
    ],
  },
  {
    title: "Preferences",
    items: [
      { icon: Bell, label: "Notifications", hint: "All activity" },
      { icon: Lock, label: "Privacy", hint: "Public profile" },
      { icon: LifeBuoy, label: "Help & support", hint: "Contact TIAN" },
    ],
  },
];

function SettingsScreen() {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [signingOut, setSigningOut] = useState(false);
  async function logout() {
    setSigningOut(true);
    try {
      await queryClient.cancelQueries();
      queryClient.clear();
      await signOut();
      await navigate({ to: "/sign-in", replace: true });
    } catch {
      toast.error("Couldn't sign out. Please try again.");
    } finally {
      setSigningOut(false);
    }
  }
  return (
    <MobileShell>
      <header className="flex items-center gap-3 px-5 pb-2 pt-6">
        <Link
          to="/profile"
          aria-label="Back to profile"
          className="grid size-9 place-items-center rounded-full border border-border bg-card text-foreground"
        >
          <ChevronLeft className="size-4" />
        </Link>
        <h1 className="font-display text-xl font-extrabold tracking-tight text-foreground">
          Settings
        </h1>
      </header>

      <div className="space-y-4 px-5 py-4">
        {GROUPS.map((group, gi) => (
          <ProfileCard
            key={group.title}
            title={group.title}
            style={{ animationDelay: `${gi * 70}ms` }}
          >
            <ul className="space-y-1">
              {group.items.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    className="flex w-full items-center gap-3 rounded-2xl p-2.5 text-left transition-colors hover:bg-surface"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                      <item.icon className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-bold text-foreground">
                        {item.label}
                      </span>
                      <span className="block truncate text-[11.5px] text-muted-foreground">
                        {item.hint}
                      </span>
                    </span>
                    <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
                  </button>
                </li>
              ))}
            </ul>
          </ProfileCard>
        ))}

        <MessagePrivacyCard />

        <StatusPrivacyCard />



        <Button
          type="button"
          variant="outline"
          onClick={logout}
          disabled={signingOut}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-border bg-card py-3 text-sm font-bold text-destructive shadow-soft"
        >
          <LogOut className="size-4" /> Log out
        </Button>
      </div>
    </MobileShell>
  );
}

const PRIVACY_OPTIONS: { value: MessagePrivacy; label: string; hint: string }[] = [
  { value: "everyone", label: "Everyone", hint: "Any TIAN member can message you" },
  { value: "connections", label: "My connections", hint: "Only people you've connected with" },
  { value: "verified", label: "Verified Award members", hint: "Only verified accounts" },
  { value: "nobody", label: "Nobody", hint: "Turn off new message requests" },
];

/** Chat privacy control — local state today, backend-backed later. */
function MessagePrivacyCard() {
  const privacy = useMessagePrivacy();
  return (
    <ProfileCard title="Who can message me?">
      <ul className="space-y-1" role="radiogroup" aria-label="Who can message me?">
        {PRIVACY_OPTIONS.map((option) => {
          const active = option.value === privacy;
          return (
            <li key={option.value}>
              <button
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setMessagePrivacy(option.value)}
                className="flex min-h-11 w-full items-center gap-3 rounded-2xl p-2.5 text-left transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
              >
                <span
                  className={
                    active
                      ? "grid size-5 shrink-0 place-items-center rounded-full border-2 border-primary"
                      : "grid size-5 shrink-0 place-items-center rounded-full border-2 border-border"
                  }
                >
                  {active ? <span className="size-2.5 rounded-full bg-primary" /> : null}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-bold text-foreground">
                    {option.label}
                  </span>
                  <span className="block truncate text-[11.5px] text-muted-foreground">
                    {option.hint}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </ProfileCard>
  );
}


const STATUS_PRIVACY_OPTIONS: { value: StatusPrivacy; hint: string }[] = [
  { value: "everyone", hint: "Any TIAN member can see your updates" },
  { value: "contacts", hint: "Only people in your contacts" },
  { value: "verified", hint: "Only verified Award accounts" },
  { value: "except", hint: "All contacts apart from the people you pick" },
  { value: "only", hint: "Just the contacts you pick" },
  { value: "nobody", hint: "Turn off Status sharing" },
];

/** Contact picker used by the "except" and "only" audiences. */
function ContactPicker({
  mode,
  selected,
  onToggle,
}: {
  mode: "except" | "only";
  selected: string[];
  onToggle: (id: string) => void;
}) {
  const contacts = useContacts();
  if (contacts.length === 0) {
    return (
      <p className="mt-2 rounded-2xl bg-surface p-3 text-[12px] leading-relaxed text-muted-foreground">
        You have no contacts yet, so nobody can be picked. Add contacts first — until then this
        audience shows your Status to no one.
      </p>
    );
  }
  return (
    <div className="mt-2 rounded-2xl bg-surface p-2">
      <p className="px-1 pb-1 text-[11.5px] font-semibold text-muted-foreground">
        {mode === "except" ? "Hide my Status from" : "Share my Status with"} · {selected.length}{" "}
        selected
      </p>
      <ul className="max-h-64 space-y-0.5 overflow-y-auto">
        {contacts.map((person) => {
          const checked = selected.includes(person.id);
          return (
            <li key={person.id}>
              <button
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => onToggle(person.id)}
                className="flex min-h-11 w-full items-center gap-3 rounded-xl px-2 text-left transition-colors hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
              >
                <span
                  className={
                    checked
                      ? "grid size-5 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground"
                      : "grid size-5 shrink-0 place-items-center rounded-md border-2 border-border"
                  }
                >
                  {checked ? <Check className="size-3.5" aria-hidden="true" /> : null}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-bold text-foreground">
                    {person.name}
                  </span>
                  <span className="block truncate text-[11.5px] text-muted-foreground">
                    @{person.username}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Status audience control — enforced by the Status feed and viewer. */
function StatusPrivacyCard() {
  const privacy = useStatusPrivacy();
  const exceptIds = useStatusExceptIds();
  const onlyIds = useStatusOnlyIds();
  return (
    <ProfileCard title="Who can view my Status?">
      <ul className="space-y-1" role="radiogroup" aria-label="Who can view my Status?">
        {STATUS_PRIVACY_OPTIONS.map((option) => {
          const active = option.value === privacy;
          return (
            <li key={option.value}>
              <button
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setStatusPrivacy(option.value)}
                className="flex min-h-11 w-full items-center gap-3 rounded-2xl p-2.5 text-left transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
              >
                <span
                  className={
                    active
                      ? "grid size-5 shrink-0 place-items-center rounded-full border-2 border-primary"
                      : "grid size-5 shrink-0 place-items-center rounded-full border-2 border-border"
                  }
                >
                  {active ? <span className="size-2.5 rounded-full bg-primary" /> : null}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-bold text-foreground">
                    {PRIVACY_LABEL[option.value]}
                  </span>
                  <span className="block truncate text-[11.5px] text-muted-foreground">
                    {option.hint}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {privacy === "except" ? (
        <ContactPicker mode="except" selected={exceptIds} onToggle={toggleStatusExcept} />
      ) : null}
      {privacy === "only" ? (
        <ContactPicker mode="only" selected={onlyIds} onToggle={toggleStatusOnly} />
      ) : null}
      <p className="mt-2 px-1 text-[11px] leading-relaxed text-muted-foreground">
        Saved on this device only. Status privacy moves to your TIAN account when accounts go
        online.
      </p>
    </ProfileCard>
  );
}
