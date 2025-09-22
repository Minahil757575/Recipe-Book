export default function Footer() {
  return (
    <footer
      style={{
        background: "#111827",
        color: "white",
        textAlign: "center",
        padding: "1rem",
        marginTop: "2rem",
      }}
    >
      <p>© {new Date().getFullYear()} Recipe Book. All rights reserved.</p>
    </footer>
  );
}
