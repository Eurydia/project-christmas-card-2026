export function ChristmasTree() {
	return (
		<svg
			aria-hidden="true"
			width="200"
			height="240"
			viewBox="0 0 40 48"
			shapeRendering="crispEdges"
			pointerEvents="none"
		>
			<path fill="#704c3e" d="M17 43h6v5h-6z" />
			<path fill="#a57755" d="M18 45h2v3h-2z" />

			{/* The stepped edges keep each tier on the same pixel grid. */}
			<path
				fill="#2d5147"
				d="M13 30h14v3h1v2h2v2h2v2h2v2h2v3H4v-3h2v-2h2v-2h2v-2h2v-2h1z"
			/>
			<path
				fill="#426953"
				d="M13 32h12v2h1v2h2v2h1v2h2v2H6v-3h2v-2h2v-2h2v-2h1z"
			/>
			<path
				fill="#365c4e"
				d="M15 19h10v3h1v2h2v2h2v2h2v3H8v-3h2v-2h2v-2h2v-2h1z"
			/>
			<path fill="#547a60" d="M15 21h8v2h1v2h2v2h1v2H10v-3h2v-2h2v-2h1z" />
			<path
				fill="#456c55"
				d="M19 6h2v3h1v2h1v2h1v2h2v2h2v3H12v-3h2v-2h2v-2h1v-2h1V9h1z"
			/>
			<path
				fill="#688b6b"
				d="M19 8h2v3h1v3h1v2h1v2H12v-1h2v-2h2v-2h1v-2h1V9h1z"
			/>

			{/* Garland */}
			<path
				fill="#d7b670"
				d="M14 22h2v1h2v1h3v1h4v1h5v1h-6v-1h-4v-1h-3v-1h-2v-1h-1zM8 38h5v-1h5v-1h4v-1h3v-1h3v1h-2v1h-3v1h-4v1h-5v1H8z"
			/>
			<path
				fill="#f3deb0"
				d="M21 12h2v2h-2zM13 26h2v2h-2zM23 25h2v2h-2zM15 33h2v2h-2zM27 39h2v2h-2zM19 40h2v2h-2z"
			/>

			{[
				[16, 14],
				[23, 21],
				[17, 26],
				[20, 32],
				[10, 38],
				[27, 35],
			].map(([x, y]) => (
				<g key={x} transform={`translate(${x} ${y})`}>
					<path fill="#934b46" d="M1 0h2v1h1v2H3v1H1V3H0V1h1z" />
					<path fill="#c66e5d" d="M1 0h2v3H0V1h1z" />
					<path fill="#f7bf9a" d="M1 1h1v1H1z" />
				</g>
			))}

			{/* Star */}
			<path
				fill="#bc8b4b"
				d="M19 0h2v2h1v1h3v2h-2v1h-1v1h1v2h-2V8h-2v1h-2V7h1V6h-1V5h-2V3h3V2h1z"
			/>
			<path fill="#e3bc70" d="M19 0h2v3h3v1h-2v1h-1v2h-2v1h-1V5h-1V4h-2V3h4z" />
			<path fill="#fae3aa" d="M19 2h1v2h-2v1h-1V3h2z" />
		</svg>
	);
}
