import { FaArrowPointer, FaBolt, FaBrain, FaCalculator, FaKeyboard, FaMusic } from "react-icons/fa6";
import type { Slug } from "./list";

export const ICONS: Record<Slug, typeof FaBolt> = {
  reaction: FaBolt,
  typing: FaKeyboard,
  memory: FaBrain,
  song: FaMusic,
  aim: FaArrowPointer,
  math: FaCalculator,
};
