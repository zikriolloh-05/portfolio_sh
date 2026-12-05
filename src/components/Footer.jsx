export default function Footer({ profile }) {
  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <p>© {new Date().getFullYear()} {profile.fullName}</p>
        <a href="#home">Наверх</a>
      </div>
    </footer>
  );
}
