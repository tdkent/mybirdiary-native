/** Auth form input types. */
export interface UserAuthInputs {
	email: string;
	password: string;
}

/** Sighting form input types */
export interface SightingFormInputs {
	commonName: string;
	date: Date;
	notes: string;
}

export type SightingMutation = Pick<SightingFormInputs, "date" | "notes"> & {
	bird: string;
};
