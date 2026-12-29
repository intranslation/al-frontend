import { create } from "zustand";
import { persist } from "zustand/middleware";

/** An owner has calendars and manages them. A user books days in them. */
export type UserType = "user" | "owner";

/**
 * Only decides what the screen shows. It doesn't protect anything: the backend
 * must check who can do what. Until there is a real login, only the
 * development menu in the header changes it.
 */
export const useUserType = create<{
	userType: UserType;
	setUserType: (userType: UserType) => void;
}>()(
	persist(
		(set) => ({
			userType: "user",
			setUserType: (userType) => set({ userType }),
		}),
		{ name: "user-type" },
	),
);
