import Image from "next/image";
import type { Client } from "@/data/clients";

/**
 * Sizes marks by visual area rather than height, so a wide wordmark and a square
 * icon carry the same weight in a row. Source files are white: `invert` makes them ink.
 */
export function ClientLogo({
  client,
  scale = 1,
  className = "",
}: {
  client: Client;
  scale?: number;
  className?: string;
}) {
  const ratio = client.logo.width / client.logo.height;
  const height = Math.min(34, Math.sqrt(2600 / ratio)) * scale;
  const width = height * ratio;
  return (
    <Image
      src={client.logo.src}
      alt={`${client.name} logo`}
      width={Math.round(width)}
      height={Math.round(height)}
      style={{ width: Math.round(width), height: Math.round(height) }}
      className={`shrink-0 ${className}`}
    />
  );
}
