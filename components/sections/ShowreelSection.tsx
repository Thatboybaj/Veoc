import { showreel } from "@/data/home";
import { getVimeoThumbnail } from "@/lib/vimeo";
import { Showreel } from "./Showreel";

/** Showreel with its cover taken from the Vimeo video; falls back to the local poster. */
export async function ShowreelSection() {
  const cover = await getVimeoThumbnail(showreel.video.id);
  return <Showreel poster={cover ?? showreel.poster} />;
}
