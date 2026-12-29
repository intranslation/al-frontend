export interface User {
	id: number;
	name: string;
	email: string;
	phone: string;
}

export interface LoginRequest {
	email: string;
	password: string;
}

export interface RegisterRequest {
	name: string;
	email: string;
	/** Digits only, with the area code. */
	phone: string;
	password: string;
	data_consent: true;
}
