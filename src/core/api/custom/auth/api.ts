import { useMutation } from "@tanstack/react-query";
import type {
	LoginRequest,
	RegisterRequest,
	User,
} from "#/core/api/custom/auth/types";
import { type ApiError, request } from "#/core/api/custom/request";

const post = (url: string, body?: object) =>
	request<User>(url, { method: "POST", body });

export function useAuthLogin() {
	return useMutation<User, ApiError, LoginRequest>({
		mutationFn: (data) => post("/api/auth/login/", data),
	});
}

export function useAuthRegister() {
	return useMutation<User, ApiError, RegisterRequest>({
		mutationFn: (data) => post("/api/auth/register/", data),
	});
}

// The real one will send the user to Google's page instead.
export function useAuthGoogle() {
	return useMutation<User, ApiError, void>({
		mutationFn: () => post("/api/auth/google/"),
	});
}
