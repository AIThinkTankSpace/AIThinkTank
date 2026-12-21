import { Young_Serif, Atkinson_Hyperlegible, Caveat } from "next/font/google";

const serif = Young_Serif({ weight: "400", subsets: ["latin"], variable: "--font-rp-serif", display: "swap" });
const sans = Atkinson_Hyperlegible({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-rp-sans", display: "swap" });
const hand = Caveat({ weight: ["500", "700"], subsets: ["latin"], variable: "--font-rp-hand", display: "swap" });

export const fontVariables = `${serif.variable} ${sans.variable} ${hand.variable}`;
