/** Fixed page background: a soft wash that follows the site theme (see .backdrop-wash in globals.css). */
export default function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <div className="backdrop-wash absolute inset-0" />
    </div>
  );
}
