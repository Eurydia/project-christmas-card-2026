import type { ButtonHTMLAttributes, PointerEvent } from "react";
import { useCallback, useEffect, useRef } from "react";

type Press = {
	source: number | string;
	timer?: number;
};

// Each strike supplies the delay before the next one. A failed strike stops playback.
export function usePressAndHold(strike: () => Promise<number | undefined>) {
	const active = useRef<Press | null>(null);

	const stop = useCallback(() => {
		window.clearTimeout(active.current?.timer);
		active.current = null;
	}, []);

	useEffect(() => {
		window.addEventListener("blur", stop);
		document.addEventListener("visibilitychange", stop);
		return () => {
			stop();
			window.removeEventListener("blur", stop);
			document.removeEventListener("visibilitychange", stop);
		};
	}, [stop]);

	function start(source: Press["source"]) {
		if (active.current) return;
		const press: Press = { source };
		active.current = press;

		async function repeat() {
			const delay = await strike();
			// Audio can finish unlocking after release or after a new press.
			if (active.current !== press) return;
			if (delay === undefined) return stop();
			press.timer = window.setTimeout(repeat, delay);
		}

		void repeat();
	}

	function releasePointer(event: PointerEvent<HTMLButtonElement>) {
		if (active.current?.source === event.pointerId) stop();
	}

	return {
		onPointerDown(event) {
			if (!event.isPrimary || event.button !== 0) return;
			event.currentTarget.setPointerCapture(event.pointerId);
			start(event.pointerId);
		},
		onPointerUp: releasePointer,
		onPointerCancel: releasePointer,
		onLostPointerCapture: releasePointer,
		onBlur: stop,
		onContextMenu: (event) => event.preventDefault(),
		onKeyDown(event) {
			if (event.key !== " " && event.key !== "Enter") return;
			event.preventDefault();
			if (!event.repeat) start(event.key);
		},
		onKeyUp(event) {
			if (active.current?.source === event.key) {
				event.preventDefault();
				stop();
			}
		},
		onClick(event) {
			// Assistive technologies can send a click without a pointer or key press.
			if (event.detail === 0) void strike();
		},
	} satisfies ButtonHTMLAttributes<HTMLButtonElement>;
}
