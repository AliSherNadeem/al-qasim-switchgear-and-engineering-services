import type { SiteAddress } from "@/lib/site-config";

type AddressTextProps = Pick<SiteAddress, "text" | "map">;

// Links the address to Google Maps when a map location is available.
export function AddressText({ text, map }: AddressTextProps) {
  if (!map) {
    return <>{text}</>;
  }

  return (
    <a
      href={map.href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline-offset-4 hover:underline"
    >
      {text}
    </a>
  );
}
