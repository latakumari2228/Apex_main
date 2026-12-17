// Footer
// Same markup as your Annual Report design. Text, links and images can be edited here.
export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div>
          <a className="logo" href="#top" aria-label="Apex Consulting" style={{ color: "#fff" }}><svg className="apx" style={{ color: "#fff", height: "36px", width: "86px" }}><use href="#apex" /></svg></a>
          <p style={{ marginTop: "10px" }}>Performance marketing for D2C brands since 2019 · Ahmedabad, India</p>
          <p style={{ marginTop: "6px" }}>Also from Apex: <a href="https://hookhouse.in/" target="_blank" rel="noopener" style={{ color: "#fff", fontWeight: 700 }}>Hook House</a> (UGC + influencer marketing)</p>
          <span className="c">Still scrolling? That's the kind of attention we get for our clients' ads.</span>
        </div>
        <nav aria-label="Footer">
          <a href="https://www.instagram.com/apexconsulting.co/" target="_blank" rel="noopener">Instagram</a>
          <a href="https://www.youtube.com/@ecomaditya/featured" target="_blank" rel="noopener">YouTube</a>
          <a href="https://www.linkedin.com/company/apex-consulting-com/" target="_blank" rel="noopener">LinkedIn</a>
          <a href="https://apex-consulting.co/policies/privacy-policy" target="_blank" rel="noopener">Privacy</a>
          <a href="https://apex-consulting.co/policies/terms-of-service" target="_blank" rel="noopener">Terms</a>
          <a href="https://apex-consulting.co/policies/refund-policy" target="_blank" rel="noopener">Refunds</a>
        </nav>
      </div>
    </footer>
  );
}
