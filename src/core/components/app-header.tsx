import { Text } from "@mantine/core";
import { Link } from "@tanstack/react-router";
import { Logo } from "#/core/components/logo";
import { UserMenu } from "#/core/components/user-menu";
import { useUserType } from "#/core/stores/user-type";

export function AppHeader() {
	const isOwner = useUserType(({ userType }) => userType === "owner");

	return (
		<header className="flex items-center justify-between px-4 py-3 sm:px-6">
			<Logo />
			<div className="flex items-center gap-4">
				{isOwner && (
					<Link to="/calendars" className="hover:underline">
						<Text component="span" fw={500}>
							Calendários
						</Text>
					</Link>
				)}
				<UserMenu />
			</div>
		</header>
	);
}
