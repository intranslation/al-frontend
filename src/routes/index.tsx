import { createFileRoute, Navigate } from "@tanstack/react-router";
import { useSession } from "#/core/hooks/use-session";
import { Home } from "#/features/home/pages/home";

export const Route = createFileRoute("/")({ component: HomePage });

function HomePage() {
	const { user } = useSession();
	if (user) {
		return <Navigate to={user.is_owner ? "/calendars" : "/calendar"} replace />;
	}

	return <Home />;
}
