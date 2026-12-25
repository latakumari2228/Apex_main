// Booking pop-up
// The Calendly calendar is embedded inline and pre-loaded before the pop-up opens (lib/calendarEmbed.js).
export default function BookingModal() {
  return (
    <div className="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="mt">
      <div className="box">
        <button className="x2" type="button" id="mclose" aria-label="Close">×</button>
        {' '}
        <svg className="apx" style={{ "--ape": "#1C5DC9", "--xm": "#000", width: "96px", height: "40px", marginBottom: "14px", flexShrink: 0 }} aria-label="Apex"><use href="#apex" /></svg>
        <h3 id="mt">Book your free growth audit</h3>
        <p>30 minutes with Aditya. You'll leave with the 3 things we'd fix first.</p>
        <div className="calbox">
          <span className="calload" id="calLoading">Loading calendar…</span>
          <iframe id="calFrame" title="Book your free growth audit" />
        </div>
        <p className="calfb"><a id="calLink" href="#" target="_blank" rel="noopener">Trouble loading? Open in a new tab</a></p>
      </div>
    </div>
  );
}
