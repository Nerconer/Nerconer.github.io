/**
 * Single source of truth for personal data.
 * Everything (hero, social links, meta tags, JSON-LD) reads from here —
 * update this file and the whole site stays consistent.
 */
export const profile = {
	name: 'David Solà',
	jobTitle: 'Software Engineer',
	tagline: 'Software Engineer and lifelong learner.',
	company: 'NTT Data',
	companyUrl: 'https://www.nttdata.com',
	previousCompany: 'Sopra Steria',
	previousCompanyUrl: 'https://www.soprasteria.com',
	location: 'Barcelona',
	university: 'Universitat Politècnica de Catalunya',
	universityShort: 'UPC',
	universityUrl: 'https://www.upc.edu',
	degree: 'Computer Science',
	masters: 'MSc in IoT',
	linkedin: 'https://www.linkedin.com/in/davidsolasole/',
	github: 'https://github.com/Nerconer',
} as const;

export const siteDescription = `Personal website of ${profile.name} — Software Engineer and lifelong learner. ${profile.company}, ${profile.location}.`;
