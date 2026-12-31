import { Text } from "@mantine/core";
import { TextField } from "#/core/components/text-field";
import type { PasswordRule } from "#/features/auth/password";

/** Shows what the password still needs while the user types. */
export function NewPasswordField({
	label,
	value,
	onChange,
	error,
	rules,
}: {
	label: string;
	value: string;
	onChange: (value: string) => void;
	error?: string;
	rules: PasswordRule[];
}) {
	return (
		<div className="flex flex-col gap-2">
			<TextField
				type="password"
				label={label}
				autoComplete="new-password"
				value={value}
				onChange={onChange}
				error={error}
			/>
			<ul aria-label="A senha precisa de" className="flex flex-col gap-1">
				{rules.map(({ label, isMet }) => (
					<li key={label}>
						<Text
							component="span"
							fz={13}
							c={isMet ? "forest" : "gray.7"}
							className="flex items-center gap-2"
						>
							<RuleIcon isMet={isMet} />
							{label}
							<span className="sr-only">{isMet ? "(certo)" : "(falta)"}</span>
						</Text>
					</li>
				))}
			</ul>
		</div>
	);
}

/** A check, or an empty circle. */
function RuleIcon({ isMet }: Pick<PasswordRule, "isMet">) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 24 24"
			className="size-4 shrink-0"
			fill="none"
			stroke="currentColor"
			strokeWidth={isMet ? 3 : 2}
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			{isMet ? (
				<path d="m5 12.5 4.5 4.5L19 7.5" />
			) : (
				<circle cx="12" cy="12" r="7" />
			)}
		</svg>
	);
}
