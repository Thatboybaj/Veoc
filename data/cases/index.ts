import { mockups } from "../mockups";
import afritana from "./afritana";
import billboxx from "./billboxx";
import certin from "./certin";
import circle from "./circle";
import dot from "./dot";
import fanntrax from "./fanntrax";
import gasleet from "./gasleet";
import greatiby from "./greatiby";
import letdem from "./letdem";
import pepped from "./pepped";
import pipsherpa from "./pipsherpa";
import qypher from "./qypher";
import scaleon from "./scaleon";
import tatizo from "./tatizo";
import tatizoPitchDeck from "./tatizo-pitch-deck";
import type { Project } from "./types";
import valuedLogic from "./valued-logic";

/**
 * Makes a project's mockup still its first image everywhere: tiles, cards, previews,
 * share images and structured data. The case's own hero and section images stay as they are.
 */
function withMockup(project: Project): Project {
  const mockup = mockups[project.slug];
  if (!mockup) return project;
  const { still: src, alt, tone } = mockup;
  return {
    ...project,
    mockup,
    image: src,
    cover: project.cover && { ...project.cover, src, alt, tone },
    // Keeps the card image visible at rest, with no client label over it.
    coverShowsBrand: true,
  };
}

/**
 * Case studies in works-mosaic order. Use these rather than importing a case file
 * directly, which would skip its mockup.
 */
export const cases: Project[] = [certin, circle, scaleon, tatizo, gasleet, letdem, billboxx, fanntrax, valuedLogic, tatizoPitchDeck, greatiby, pepped, qypher, dot, afritana, pipsherpa].map(withMockup);
