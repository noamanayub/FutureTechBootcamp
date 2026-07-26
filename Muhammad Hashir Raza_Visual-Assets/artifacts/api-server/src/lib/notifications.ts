import { db, notificationsTable } from "@workspace/db";

export async function createNotification(params: {
  userId: number;
  title: string;
  message: string;
  type?: string;
  reportId?: number;
}) {
  await db.insert(notificationsTable).values({
    userId: params.userId,
    title: params.title,
    message: params.message,
    type: params.type ?? "info",
    reportId: params.reportId ?? null,
    isRead: false,
  });
}

export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    pending: "Pending",
    under_review: "Under Review",
    assigned: "Assigned",
    in_progress: "In Progress",
    resolved: "Resolved",
    rejected: "Rejected",
  };
  return labels[status] ?? status;
}
