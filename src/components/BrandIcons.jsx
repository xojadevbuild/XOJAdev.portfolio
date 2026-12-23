export function TelegramBadgeIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#2AABEE" />
      <path
        d="M17.2 7.4L14.9 16.9C14.7 17.6 14.3 17.8 13.7 17.5L10.6 15.2L9.1 16.6C8.9 16.8 8.8 16.9 8.4 16.9L8.6 13.8L14.5 8.5C14.8 8.3 14.4 8.1 14.1 8.4L6.9 12.9L3.8 11.9C3.1 11.7 3.1 11.2 3.9 10.9L16.1 6.2C16.7 6 17.3 6.4 17.2 7.4Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function WebCodeBadgeIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="1.5" y="2.5" width="21" height="19" rx="5.5" fill="#090B10" />
      <path
        d="M9.2 9L6 12L9.2 15M14.8 9L18 12L14.8 15M12.9 7.8L11.1 16.2"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DesignFigmaBadgeIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="#18181B" />
      <path d="M9.5 6.5H12V9.5H9.5C8.67 9.5 8 8.83 8 8C8 7.17 8.67 6.5 9.5 6.5Z" fill="#F24E1E" />
      <path d="M12 6.5H14.5C15.33 6.5 16 7.17 16 8C16 8.83 15.33 9.5 14.5 9.5H12V6.5Z" fill="#FF7262" />
      <path d="M9.5 10.2H12V13.2H9.5C8.67 13.2 8 12.53 8 11.7C8 10.87 8.67 10.2 9.5 10.2Z" fill="#A259FF" />
      <circle cx="14" cy="11.7" r="1.5" fill="#1ABCFE" />
      <path d="M9.5 13.9H12V15.5C12 16.33 11.33 17 10.5 17C9.67 17 9 16.33 9 15.5C9 14.62 9.15 13.9 9.5 13.9Z" fill="#0ACF83" />
    </svg>
  );
}
