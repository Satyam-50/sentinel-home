import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer glass-panel">
      <div className="footer-left">
        <p>Sentinel Home - Smart Security Dashboard</p>
      </div>

      <div className="footer-center">
        <span className="footer-badge safe">Perimeter Secure</span>
        <span className="footer-badge cloud">Sync Active</span>
      </div>

      <p className="footer-right">All systems monitored 24/7</p>
    </footer>
  );
};

export default Footer;
