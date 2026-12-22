export const personal: {
  name: string;
  brand: string;
  headline: string;
  careerStage: string;
  location: string;
  timeZone: string;
  email: string;
  github: string;
  linkedinUrl: string;
  photoSrc: string;
  publicCvPath: string | null;
  availableForWork: boolean | null;
} = {
  name: "Micheal Taiwo-Ogunyade",
  brand: "MTO",
  headline: "Software Engineer & Product Builder",
  careerStage: "Software Engineering student",
  location: "Nigeria",
  timeZone: "Africa/Lagos",
  email: "mikeogunyade@gmail.com",
  github: "https://github.com/mikeogunyade-design",
  linkedinUrl: "[LINKEDIN_URL]",
  photoSrc: "[PHOTOGRAPH_PATH]",
  publicCvPath: null,
  availableForWork: null,
};
export const validLinkedin = (v: string) =>
  /^https:\/\/(www\.)?linkedin\.com\/in\/[a-zA-Z0-9_-]+\/?$/.test(v);
export const localAsset = (v: string | null) =>
  !!v && /^\/(?!\/)[a-zA-Z0-9/_.-]+$/.test(v) && !v.includes("..");
