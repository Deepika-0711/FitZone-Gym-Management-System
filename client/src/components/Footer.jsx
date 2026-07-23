import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <h2>FitZone Gym</h2>

      <p>Train Hard • Stay Healthy • Live Strong</p>

      <div className="footer-links">
        <a href="/">Home</a>
        <a href="/program">Programs</a>
        <a href="/membership">Membership</a>
        <a href="/contact">Contact</a>
      </div>

      <hr />

      <p>© 2026 FitZone Gym. All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;