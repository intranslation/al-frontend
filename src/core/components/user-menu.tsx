import { Avatar, Menu, UnstyledButton } from "@mantine/core";
import { useUserType } from "#/core/stores/user-type";

export function UserMenu() {
	// There is no login yet, so only development has something to show here.
	return import.meta.env.DEV ? (
		<DevUserTypeMenu />
	) : (
		<Avatar color="forest" role="img" aria-label="Usuário" />
	);
}

function DevUserTypeMenu() {
	const { userType, setUserType } = useUserType();

	return (
		<Menu position="bottom-end">
			<Menu.Target>
				<UnstyledButton aria-label="Usuário" className="rounded-full">
					<Avatar color="forest" />
				</UnstyledButton>
			</Menu.Target>
			<Menu.Dropdown>
				<Menu.Label>Ver como (só em desenvolvimento)</Menu.Label>
				<Menu.RadioGroup
					value={userType}
					onChange={(value) =>
						setUserType(value === "owner" ? "owner" : "user")
					}
				>
					<Menu.RadioItem value="user">Usuário</Menu.RadioItem>
					<Menu.RadioItem value="owner">Dono de calendário</Menu.RadioItem>
				</Menu.RadioGroup>
			</Menu.Dropdown>
		</Menu>
	);
}
