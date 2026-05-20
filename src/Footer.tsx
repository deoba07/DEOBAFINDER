import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="brand"> Book Finder </p>

        <p className="copyright">
          © {year} DEOBA. All rights reserved.
        </p>

        <p className="tagline">
            Discover your next favorite book with Book Finder!
        </p>
      </div>
    </footer>
  );
}

export default Footer;