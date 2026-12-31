import { ActionIcon, Drawer, Text } from "@mantine/core";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Leaf, Logo } from "#/core/components/logo";

/** A round button that opens a menu over the whole screen. */
export function MobileMenu({
	links,
}: {
	links: { to: "/calendars" | "/account"; label: string }[];
}) {
	const [isOpen, setIsOpen] = useState(false);
	const close = () => setIsOpen(false);

	return (
		<>
			<ActionIcon
				aria-label="Abrir menu"
				onClick={() => setIsOpen(true)}
				variant="white"
				color="black"
				radius="xl"
				size={44}
			>
				<svg
					aria-hidden="true"
					viewBox="0 0 24 24"
					className="size-5"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
				>
					<path d="M4 7h16M4 12h16M4 17h10" />
				</svg>
			</ActionIcon>
			<Drawer
				opened={isOpen}
				onClose={close}
				size="100%"
				title={<Logo color="white" />}
				closeButtonProps={{ "aria-label": "Fechar menu", size: 44 }}
				classNames={{
					content:
						"flex flex-col overflow-hidden bg-(--mantine-primary-color-filled)",
					header: "bg-transparent px-2 py-4",
					body: "relative flex-1 px-5 pt-10",
					close:
						"rounded-full bg-(--mantine-color-clay-filled) text-white outline-white! hover:bg-(--mantine-color-clay-8)",
				}}
			>
				{/* A giant leaf growing out of the corner. */}
				<div className="pointer-events-none absolute -right-24 -bottom-20 text-white opacity-15">
					<Leaf className="size-[420px]" />
				</div>
				<nav className="relative flex flex-col">
					{links.map(({ to, label }) => (
						<Link
							key={to}
							to={to}
							onClick={close}
							className="border-b border-white/25 py-5 outline-white!"
						>
							<Text
								component="span"
								c="white"
								ff="heading"
								fz={36}
								fw={400}
								lh={1.2}
							>
								{label}
							</Text>
						</Link>
					))}
				</nav>
			</Drawer>
		</>
	);
}
