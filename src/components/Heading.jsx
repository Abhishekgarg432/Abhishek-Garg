// Section heading for a chapter hand-off: it sweeps in behind a soft-edged accent band
// and resolves from outline to solid. Driven by --h / --hb from the scroll engine.
// The sizer holds the final layout so the animated width axis never moves the page.
export default function Heading({ id, children, lead }) {
  return (
    <div className="chapter-head">
      <h2 id={id} className="handoff" data-handoff>
        <span className="handoff-sizer" aria-hidden="true">{children}</span>
        <span className="band" aria-hidden="true" />
        <span className="handoff-txt">{children}</span>
      </h2>
      {lead && (
        <p className="lead" data-reveal>
          <span data-line>{lead}</span>
        </p>
      )}
    </div>
  );
}
