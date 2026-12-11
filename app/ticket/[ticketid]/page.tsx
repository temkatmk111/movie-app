import { get } from "@vercel/blob";
import { TicketView } from "./TicketView";

export const instant = false;

export default async function TicketPage({
  params,
}: {
  params: Promise<{ ticketid: string }>;
}) {
  const { ticketid } = await params;

  try {
    const result = await get(`tickets/${encodeURIComponent(ticketid)}.json`, {
      access: "private",
      useCache: false,
    });

    if (!result) {
      return <TicketView ticket={null} error="Ticket not found" />;
    }

    const ticket = await new Response(result.stream).json();
    return <TicketView ticket={ticket} />;
  } catch (error) {
    console.error("Failed to load ticket:", error);
    return <TicketView ticket={null} error="Ticket not found" />;
  }
}
