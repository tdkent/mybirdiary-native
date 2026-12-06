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

/** Sighting mutation with user id and nullable description. */
export interface SightingMutation {
	userId: string;
	formValues: {
		commonName: SightingFormInputs["commonName"];
		date: SightingFormInputs["date"];
		notes: string | null;
	};
}
