interface StarAccentProps {
  className?: string;
}

const StarAccent = ({ className = "h-3.5 w-3.5" }: StarAccentProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 0c0.6 5.4 2 8.4 5.4 9.6 -3.4 1.2-4.8 4.2-5.4 9.6 -0.6-5.4-2-8.4-5.4-9.6 3.4-1.2 4.8-4.2 5.4-9.6z" />
  </svg>
);

export default StarAccent;
