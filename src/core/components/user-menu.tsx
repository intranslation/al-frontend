import { Avatar, Menu, Text, UnstyledButton } from "@mantine/core";
import { Link, useNavigate } from "@tanstack/react-router";
import { useSaveSession } from "#/core/api/custom/auth/api";
import { usePostAllauthBrowserV1AuthLogin } from "#/core/api/generated/allauth/allauth";
import { useSession } from "#/core/hooks/use-session";

const ownerLinks = [{ to: "/calendars", label: "Calendários" }] as const;
const accountLink = { to: "/account", label: "Minha conta" } as const;

/** Who is logged in, and every place they can go. */
export function UserMenu({
	hideNameOnPhones,
}: {
	/** Leaves room for other things in the header. */
	hideNameOnPhones?: boolean;
}) {
	const { user, logout } = useSession();
	const navigate = useNavigate();
	const goToLogin = () => navigate({ to: "/login" });

	const links = [...(user?.is_owner ? ownerLinks : []), accountLink];

	return (
		<Menu position="bottom-end" width={240}>
			<Menu.Target>
				<UnstyledButton
					aria-label={user ? `Usuário: ${user.display}` : "Usuário"}
					className="group flex items-center gap-2 rounded-full"
				>
					{user && (
						<Text
							component="span"
							fw={500}
							truncate
							className={`max-w-32 ${hideNameOnPhones ? "hidden sm:block" : ""}`}
						>
							{user.display}
						</Text>
					)}
					<Avatar variant="white" size={44} color="forest" />
					<ChevronDown />
				</UnstyledButton>
			</Menu.Target>
			<Menu.Dropdown>
				{user ? (
					<>
						<div className="px-3 py-2">
							<Text fw={600} truncate>
								{user.display}
							</Text>
							<Text c="gray.7" size="xs" truncate>
								{user.email}
							</Text>
						</div>
						<Menu.Divider />
						{links.map(({ to, label }) => (
							<Menu.Item
								key={to}
								component={Link}
								to={to}
								className="group"
								rightSection={<CurrentPageMark />}
							>
								{label}
							</Menu.Item>
						))}
						<Menu.Divider />
						<Menu.Item
							onClick={() => logout(undefined, { onSuccess: goToLogin })}
						>
							Sair
						</Menu.Item>
					</>
				) : (
					<Menu.Item onClick={goToLogin}>Entrar</Menu.Item>
				)}
				{import.meta.env.DEV && import.meta.env.VITE_API_MOCKS !== "false" && (
					<FakeAccounts />
				)}
			</Menu.Dropdown>
		</Menu>
	);
}

/** Points up while the menu is open. */
function ChevronDown() {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 24 24"
			className="size-4 shrink-0 transition-transform group-aria-expanded:rotate-180"
			fill="none"
			stroke="currentColor"
			strokeWidth="2.5"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path d="m6 9 6 6 6-6" />
		</svg>
	);
}

/** A check that only shows inside the link of the current page. */
function CurrentPageMark() {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 24 24"
			className="hidden size-4 text-(--mantine-primary-color-filled) group-aria-[current=page]:block"
			fill="none"
			stroke="currentColor"
			strokeWidth="2.5"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path d="m5 12.5 4.5 4.5L19 7.5" />
		</svg>
	);
}

/** Switches between the made-up accounts of `custom/auth/mock.ts`. */
function FakeAccounts() {
	const login = usePostAllauthBrowserV1AuthLogin({
		mutation: { onSuccess: useSaveSession() },
	});
	const loginAs = (email: string) =>
		login.mutate({ data: { email, password: "folhinha123" } });

	return (
		<>
			<Menu.Divider />
			<Menu.Label>Entrar como (só em desenvolvimento)</Menu.Label>
			<Menu.Item onClick={() => loginAs("caio@example.com")}>Usuário</Menu.Item>
			<Menu.Item onClick={() => loginAs("nina@example.com")}>
				Usuário novo
			</Menu.Item>
			<Menu.Item onClick={() => loginAs("ana@example.com")}>
				Dono de calendário
			</Menu.Item>
		</>
	);
}
