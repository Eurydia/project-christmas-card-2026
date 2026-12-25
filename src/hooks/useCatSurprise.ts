import { useEffect, useRef, useState } from "react";
import { Sampler } from "tone";
import meow from "../assets/meow.wav";

const catChance = 0.05;
// The 300 ms C5 sample lasts about 400 ms at the final G4.
const finalMeowMs = 400;

export function useCatSurprise() {
	const sampler = useRef<Sampler | null>(null);
	const endingsLeft = useRef(0);
	const [mode, setMode] = useState<"tree" | "cat" | "lastMeow">("tree");

	useEffect(() => {
		const cat = new Sampler({
			urls: { C5: meow },
			volume: -12,
		}).toDestination();
		sampler.current = cat;
		return () => {
			cat.dispose();
			sampler.current = null;
		};
	}, []);

	useEffect(() => {
		if (mode !== "lastMeow") return;
		const timeout = window.setTimeout(() => setMode("tree"), finalMeowMs);
		return () => window.clearTimeout(timeout);
	}, [mode]);

	function playCatNote(pitch: string, time: number, isLast: boolean) {
		const cat = sampler.current;
		if (!cat?.loaded) return false;
		if (!endingsLeft.current && Math.random() < catChance) {
			// Finish the current chorus, then play one full chorus as the cat.
			endingsLeft.current = 2;
		}

		const playing = endingsLeft.current > 0;
		if (playing) {
			cat.triggerAttack(pitch, time);
			if (isLast) endingsLeft.current--;
		}
		const nextMode = !playing
			? "tree"
			: endingsLeft.current
				? "cat"
				: "lastMeow";
		cat.context.draw.schedule(() => {
			if (!cat.disposed) setMode(nextMode);
		}, time);
		return playing;
	}

	return { showCat: mode !== "tree", playCatNote };
}
