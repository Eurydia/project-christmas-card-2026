import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import { createFileRoute } from "@tanstack/react-router";
import santaCat from "../assets/santa-cat.gif";
import { ChristmasTree } from "../components/ChristmasTree";
import { useJingleBells } from "../hooks/useJingleBells";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	const { buttonProps, hasError, strike, showCat } = useJingleBells();

	return (
		<Box
			component="main"
			sx={{
				position: "fixed",
				inset: 0,
				display: "grid",
				placeItems: "center",
				userSelect: "none",
				bgcolor: "#faf9f3",
				backgroundImage: `linear-gradient(#45645414 1px, transparent 1px),
					linear-gradient(90deg, #45645414 1px, transparent 1px)`,
				backgroundSize: "48px 48px",
				backgroundPosition: "center",
			}}
		>
			<ButtonBase
				type="button"
				{...buttonProps}
				disableRipple
				aria-label={hasError ? "Retry playback" : "Play Jingle Bells"}
				sx={{
					touchAction: "none",
					"&.Mui-focusVisible": { outline: "2px solid", outlineOffset: 2 },
					"@media (prefers-reduced-motion: no-preference)": {
						"& > span": {
							transformOrigin: "center bottom",
							animation: strike ? "treeBounce 320ms ease-out" : "none",
						},
					},
					"@keyframes treeBounce": {
						"14%": { transform: "scale(1.08, 0.9)" },
						"40%": {
							transform: "translateY(-19px) scale(0.96, 1.05)",
							animationTimingFunction: "ease-in",
						},
						"67%": { transform: "scale(1.05, 0.95)" },
						"84%": { transform: "translateY(-3px) scale(0.99, 1.015)" },
					},
				}}
			>
				<Box
					component="span"
					key={strike}
					sx={{ display: "flex", pointerEvents: "none" }}
				>
					{showCat ? (
						<img
							src={santaCat}
							alt=""
							width={200}
							height={240}
							draggable={false}
							style={{ objectFit: "contain" }}
						/>
					) : (
						<ChristmasTree />
					)}
				</Box>
			</ButtonBase>
		</Box>
	);
}
