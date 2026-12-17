// Booking pop-up
// Same markup as your Annual Report design. Text, links and images can be edited here.
export default function BookingModal() {
  return (
    <div className="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="mt">
      <div className="box">
        <button className="x2" type="button" id="mclose" aria-label="Close">×</button>
        {' '}
        <svg className="apx" style={{ "--ape": "#1C5DC9", "--xm": "#000", width: "96px", height: "40px", marginBottom: "14px" }} aria-label="Apex"><use href="#apex" /></svg>
        <h3 id="mt">Book your free growth audit</h3>
        <p>30 minutes with Aditya. You'll leave with the 3 things we'd fix first.</p>
        <div className="slot">Your Calendly or Cal.com booking calendar opens here on the live site. Set <b>CALENDAR_URL</b> at the top of the page script.</div>
        <div className="cta" style={{ marginTop: "20px" }}>
          <a className="btn" id="calLink" href="#" target="_blank" rel="noopener">Open the calendar <span className="ar">→</span></a>
        </div>
      </div>
    </div>
  );
}
