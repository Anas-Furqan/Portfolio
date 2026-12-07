/* Keyboard-only "Skip to content": visually hidden until focused with the keyboard (.skip-link in globals.css).
   Target <main id="main"> has tabIndex -1, so activating it moves focus there. */
export default function SkipLink() {
  return (
    <a href="#main" className="skip-link">
      Skip to content
    </a>
  );
}
