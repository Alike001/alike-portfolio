export default function Navbar() {
  return <header className="site-header">
    <nav className="nav-pill" aria-label="Main navigation">
      <a className="nav-brand" href="#top" aria-label="Alike, back to top">alike<span>.</span></a>
      <span className="nav-separator" aria-hidden="true" />
      <a href="#work">Work</a>
      <a className="nav-optional" href="#about">About</a>
      <a className="nav-optional" href="#writing">Writing</a>
      <a className="nav-optional" href="https://github.com/Alike001" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
      <a className="nav-cta" href="#contact">Contact me <span aria-hidden="true">↗</span></a>
    </nav>
  </header>;
}
