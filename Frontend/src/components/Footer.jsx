const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>TrackMyClass — Smart Attendance Tracker for Students</p>
        <span>© {new Date().getFullYear()} TrackMyClass</span>
      </div>
    </footer>
  );
};

export default Footer;