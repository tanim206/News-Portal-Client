"use client";

import { useMemo, useState } from "react";

import { Search, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";

import {
  useConfirmInvitation,
  useGetAdminUsers,
  useGetMe,
  useSendAdminCredentials,
  useUpdateAdminStatus,
} from "@/hooks";

import { UsersHeader } from "./users-header";
import { UsersTable } from "./users-table";
import { InvitationsCard } from "./invitations-card";
import { InviteAdminDialog } from "./invite-admin-dialog";
import { DeleteAdminDialog } from "./delete-admin-dialog";
import { CancelInvitationDialog } from "./cancel-invitation-dialog";
import {
  AssignPasswordDialog,
  type AssignPasswordMode,
} from "./assign-password-dialog";

import type { IAdminInvitation, IUser } from "@/types";

export default function UsersPageClient() {
  const { data: meData, isLoading: isMeLoading } = useGetMe();
  const { data, isLoading } = useGetAdminUsers();

  const confirmInvitation = useConfirmInvitation();
  const sendCredentials = useSendAdminCredentials();
  const updateStatus = useUpdateAdminStatus();

  const [search, setSearch] = useState("");
  const [inviteOpen, setInviteOpen] = useState(false);

  const [passwordUser, setPasswordUser] = useState<IUser | null>(null);
  const [passwordMode, setPasswordMode] = useState<AssignPasswordMode>("set");
  const [deleteUser, setDeleteUser] = useState<IUser | null>(null);
  const [cancelTarget, setCancelTarget] = useState<IAdminInvitation | null>(
    null,
  );

  const [sendingUserId, setSendingUserId] = useState<string | null>(null);
  const [confirmingEmail, setConfirmingEmail] = useState<string | null>(null);

  const users = data?.users ?? [];
  const invitations = data?.invitations ?? [];

  const currentUserId = meData?.data?.userId;

  const filteredUsers = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return users;

    return users.filter(
      (user) =>
        user.fullName.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term) ||
        user.role.toLowerCase().includes(term),
    );
  }, [users, search]);

  const openPasswordDialog = (user: IUser, mode: AssignPasswordMode) => {
    setPasswordMode(mode);
    setPasswordUser(user);
  };

  const handleSendEmail = (user: IUser, password: string) => {
    if (password.length < 8) {
      toast.add({
        title: "পাসওয়ার্ড অসম্পূর্ণ",
        description: "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।",
        type: "error",
      });

      return;
    }

    setSendingUserId(user.userId);

    sendCredentials.mutate(
      { userId: user.userId, password },
      {
        onSettled: () => setSendingUserId(null),
      },
    );
  };

  const handleToggleStatus = (user: IUser) => {
    if (user.userId === currentUserId) {
      toast.add({
        title: "অনুমতি নেই",
        description: "নিজের অ্যাকাউন্ট ব্লক করা যাবে না।",
        type: "error",
      });

      return;
    }

    updateStatus.mutate({
      userId: user.userId,
      status: user.status === "ACTIVE" ? "BLOCKED" : "ACTIVE",
    });
  };

  const handleConfirm = (invitation: IAdminInvitation) => {
    setConfirmingEmail(invitation.email);

    confirmInvitation.mutate(invitation.email, {
      onSettled: () => setConfirmingEmail(null),
    });
  };

  return (
    <div className="space-y-6">
      <UsersHeader
        userCount={users.length}
        invitationCount={invitations.length}
        onInvite={() => setInviteOpen(true)}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold text-[#173B2A]">অ্যাডমিন তালিকা</h2>

          <p className="text-sm text-muted-foreground">
            রোল, আর্টিকেল এক্সেস ও পাসওয়ার্ড ব্যবস্থাপনা
          </p>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="নাম বা ইমেইল খুঁজুন"
            className="h-9 w-64 pl-8"
          />

          {search && (
            <button
              type="button"
              aria-label="অনুসন্ধান মুছুন"
              onClick={() => setSearch("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
      </div>

      <InvitationsCard
        invitations={invitations}
        confirmingEmail={confirmingEmail}
        onConfirm={handleConfirm}
        onCancel={setCancelTarget}
      />

      <div className="overflow-hidden rounded-2xl border border-[#DCE7DF] bg-white shadow-sm">
        <UsersTable
          users={filteredUsers}
          isLoading={isLoading || isMeLoading}
          onAction={openPasswordDialog}
          onToggleStatus={handleToggleStatus}
          onDelete={setDeleteUser}
          onSendEmail={handleSendEmail}
          sendingUserId={sendingUserId}
        />
      </div>

      <InviteAdminDialog open={inviteOpen} onOpenChange={setInviteOpen} />

      <AssignPasswordDialog
        open={Boolean(passwordUser)}
        onOpenChange={(open) => {
          if (!open) setPasswordUser(null);
        }}
        user={passwordUser}
        mode={passwordMode}
      />

      <DeleteAdminDialog
        open={Boolean(deleteUser)}
        onOpenChange={(open) => {
          if (!open) setDeleteUser(null);
        }}
        user={deleteUser}
      />

      <CancelInvitationDialog
        open={Boolean(cancelTarget)}
        onOpenChange={(open) => {
          if (!open) setCancelTarget(null);
        }}
        invitation={cancelTarget}
      />
    </div>
  );
}
