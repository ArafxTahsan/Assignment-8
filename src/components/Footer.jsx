import { Facebook, Linkedin, Twitter } from "lucide-react";
import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Link className="brand footer-brand" to="/">
          <img src="/assets/logo.png" alt="Hero Apps logo" />
          <span>HERO.IO</span>
        </Link>
        <div className="social">
          <h3>Social Links</h3>
          <div className="social-icons">
            <a href="https://x.com" aria-label="X" target="_blank" rel="noreferrer">
              <Twitter size={16} />
            </a>
            <a href="https://linkedin.com" aria-label="LinkedIn" target="_blank" rel="noreferrer">
              <Linkedin size={16} />
            </a>
            <a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noreferrer">
              <Facebook size={16} />
            </a>
          </div>
        </div>
      </div>
      <p className="copyright">Copyright &copy; 2025 - All right reserved</p>
    </footer>
  );
}
