import { ClientLogoCard } from "@/components/clients/client-logo-card";
import { clients } from "@/lib/clients";
import { cn } from "@/lib/utils";

export function ClientLogoGrid({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap justify-center gap-4 sm:gap-6", className)}>
      {clients.map((client) => (
        <li key={client.name} className="w-[calc(50%-0.5rem)] sm:w-52">
          <ClientLogoCard {...client} />
        </li>
      ))}
    </ul>
  );
}
