import { contact } from "@/lib/content";

export function CallButton() {
  return (
    <a
      className="call-button"
      href={`tel:${contact.telephone}`}
      aria-label={`Call ${contact.telephoneDisplay}`}
    >
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.3 12 12 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 12 12 0 0 0 .6 3.6 1 1 0 0 1-.3 1L6.6 10.8Z"
        />
      </svg>
    </a>
  );
}
