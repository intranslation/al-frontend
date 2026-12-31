import {
	Button,
	Checkbox,
	createTheme,
	type MantineColorsTuple,
} from "@mantine/core";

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

// Soft green, for small green things such as booked days. Shade 5 is the main
// one. It is too light for white text, so use forest 9 on it.
const sage: MantineColorsTuple = [
	"#f5f9f2",
	"#e8f1e2",
	"#d7e6cc",
	"#c6dcb7",
	"#b5d1a2",
	"#a4c68d",
	"#87b26a",
	"#6b964e",
	"#52743c",
	"#39512a",
];

// Burnt orange, for the few things that must stand out from the green.
const clay: MantineColorsTuple = [
	"#fff1ea",
	"#ffe0d3",
	"#ffc0a8",
	"#ff9d79",
	"#fb8156",
	"#f76c3c",
	"#f26030",
	"#ec5422",
	"#c23f13",
	"#8f2e0d",
];

// Mantine's own gray is bluish. This one is neutral.
const gray: MantineColorsTuple = [
	"#fafafa",
	"#f2f2f2",
	"#e8e8e8",
	"#dcdcdc",
	"#cccccc",
	"#ababab",
	"#767676",
	"#525252",
	"#333333",
	"#1a1a1a",
];

const normalText = "0.9375rem"; // 15px
const cardTitle = "1.125rem"; // 18px
const bigText = "1.5rem"; // 24px

export const theme = createTheme({
	fontFamily: '"Open Sans", sans-serif',
	headings: {
		fontFamily: '"Open Sans", sans-serif',
		fontWeight: "400",
		sizes: {
			h1: { fontSize: bigText },
			h2: { fontSize: bigText },
			h3: { fontSize: cardTitle },
		},
	},
	// Mantine uses "md" for the page's text, and "sm" for fields and buttons.
	// "hero" and "section" are only for the titles of the home page. They grow with the screen.
	fontSizes: {
		sm: normalText,
		md: normalText,
		hero: "clamp(2.5rem, 5vw, 3.75rem)",
		section: "clamp(1.75rem, 3vw, 2.25rem)",
	},
	colors: { forest, sage, clay, gray },
	primaryColor: "forest",
	// Dark enough for white text to be easy to read on it.
	primaryShade: 7,
	defaultRadius: "lg",
	components: {
		Button: Button.extend({ defaultProps: { radius: "xl" } }),
		Checkbox: Checkbox.extend({ defaultProps: { radius: "sm" } }),
	},
});
