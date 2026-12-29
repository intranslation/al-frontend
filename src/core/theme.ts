import { createTheme, type MantineColorsTuple } from "@mantine/core";

// Forest green, from lightest to darkest.
const forest: MantineColorsTuple = [
	"#f0f7f1",
	"#dcebde",
	"#b8d7bd",
	"#91c199",
	"#6fae7a",
	"#569f63",
	"#3f8a4e",
	"#327040",
	"#285a34",
	"#1c4125",
];

// Burnt orange, for the few things that must stand out from the green.
const clay: MantineColorsTuple = [
	"#fff1ea",
	"#ffe0d3",
	"#fbbfa7",
	"#f79b77",
	"#f27c4f",
	"#ea6533",
	"#e05620",
	"#cf4a14",
	"#a93a0e",
	"#7f2b0a",
];

const normalText = "0.9375rem"; // 15px
const cardTitle = "1.125rem"; // 18px
const bigText = "1.5rem"; // 24px
const fontFamily = '"Open Sans", sans-serif';

export const theme = createTheme({
	fontFamily,
	headings: {
		fontFamily,
		fontWeight: "600",
		sizes: {
			h1: { fontSize: bigText },
			h2: { fontSize: bigText },
			h3: { fontSize: cardTitle },
		},
	},
	// Mantine uses "md" for the page's text, and "sm" for fields and buttons.
	fontSizes: { sm: normalText, md: normalText },
	colors: { forest, clay },
	primaryColor: "forest",
	// Dark enough for white text to be easy to read on it.
	primaryShade: 7,
});
