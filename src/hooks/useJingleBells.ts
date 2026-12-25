import confetti from "canvas-confetti";
import { useEffect, useRef, useState } from "react";
import { FMSynth, PolySynth, Synth } from "tone";
import { useCatSurprise } from "./useCatSurprise";
import { usePressAndHold } from "./usePressAndHold";

const eighthMs = 225;
type Note = [melody: string, duration: number, bass: string, harmony: string];
const phrase: Note[] = [
	["B4", 1, "G3", "D4"],
	["B4", 1, "B3", "G4"],
	["B4", 2, "D3", "G4"],
	["B4", 1, "G3", "D4"],
	["B4", 1, "B3", "G4"],
	["B4", 2, "D3", "G4"],
	["B4", 1, "G3", "D4"],
	["D5", 1, "G3", "B4"],
	["G4", 1, "B3", "D4"],
	["A4", 1, "D3", "F#4"],
	["B4", 4, "G3", "D4"],
	["C5", 1, "C3", "G4"],
	["C5", 1, "E3", "G4"],
	["C5", 1, "G3", "E4"],
	["C5", 1, "C4", "E4"],
	["C5", 1, "C3", "G4"],
	["B4", 1, "G3", "D4"],
	["B4", 1.5, "D3", "G4"],
	["B4", 0.5, "G3", "D4"],
];
const chorus: Note[] = [
	...phrase,
	["B4", 1, "G3", "D4"],
	["A4", 1, "D3", "F#4"],
	["A4", 1, "A3", "F#4"],
	["B4", 1, "G3", "D4"],
	["A4", 2, "D3", "F#4"],
	["D5", 2, "D3", "A4"],
	...phrase,
	["D5", 1, "D3", "A4"],
	["D5", 1, "F#3", "A4"],
	["C5", 1, "D3", "F#4"],
	["A4", 1, "D3", "F#4"],
	["G4", 4, "G3", "B3"],
];

function burstConfetti() {
	const options = {
		particleCount: 85,
		spread: 65,
		startVelocity: 55,
		disableForReducedMotion: true,
	};
	void confetti({ ...options, angle: 60, origin: { x: 0, y: 0.65 } });
	void confetti({ ...options, angle: 120, origin: { x: 1, y: 0.65 } });
}

function createBell() {
	const melody = new PolySynth(FMSynth, {
		harmonicity: 3.01,
		modulationIndex: 4,
		modulation: { type: "sine" },
		modulationEnvelope: { attack: 0.002, decay: 0.32, sustain: 0 },
		envelope: { attack: 0.004, decay: 1.15, sustain: 0 },
		volume: -8,
	}).toDestination();
	// Give the two backing voices a shorter, softer sound and their own voice pool.
	const backing = new PolySynth(Synth, {
		oscillator: { type: "triangle" },
		envelope: { attack: 0.008, decay: 0.65, sustain: 0 },
		volume: -26,
	}).toDestination();
	return { melody, backing };
}

export function useJingleBells() {
	const { showCat, playCatNote } = useCatSurprise();
	const bell = useRef<ReturnType<typeof createBell> | null>(null);
	const nextNote = useRef(0);
	const nextTime = useRef(0);
	const [hasError, setHasError] = useState(false);
	const [strike, setStrike] = useState(0);

	useEffect(() => {
		return () => {
			bell.current?.melody.dispose();
			bell.current?.backing.dispose();
			bell.current = null;
			confetti.reset();
		};
	}, []);

	async function playNext() {
		try {
			bell.current ??= createBell();
			const { melody, backing } = bell.current;
			if (melody.context.state !== "running") {
				await melody.context.resume();
			}
			if (melody.disposed) return;

			// Separate simultaneous strikes on the audio clock without dropping taps.
			const time = Math.max(melody.immediate() + 0.01, nextTime.current);
			const [pitch, duration, bass, harmony] = chorus[nextNote.current];
			const isLast = nextNote.current === chorus.length - 1;
			if (!playCatNote(pitch, time, isLast)) {
				melody.triggerAttack(pitch, time);
			}
			backing.triggerAttack([bass, harmony], time);
			// Sync the bounce and confetti to the chord, even during rapid taps.
			melody.context.draw.schedule(() => {
				if (melody.disposed) return;
				setStrike((count) => count + 1);
				if (isLast) burstConfetti();
			}, time);
			nextTime.current = time + 0.055;
			nextNote.current = (nextNote.current + 1) % chorus.length;
			setHasError(false);
			return duration * eighthMs;
		} catch {
			setHasError(true);
		}
	}

	const buttonProps = usePressAndHold(playNext);
	return { buttonProps, hasError, strike, showCat };
}
