export const CONTACT_NAME_MIN = 2;
export const CONTACT_NAME_MAX = 100;
export const CONTACT_MESSAGE_MIN = 10;
export const CONTACT_MESSAGE_MAX = 2000;
export const CONTACT_EMAIL_MAX = 254;

export const CONTACT_MESSAGES = {
  name: `Name must be at least ${CONTACT_NAME_MIN} characters.`,
  email: "Enter a valid email address.",
  message: `Message must be at least ${CONTACT_MESSAGE_MIN} characters.`,
} as const;
