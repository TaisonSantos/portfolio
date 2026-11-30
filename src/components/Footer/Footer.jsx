function Footer() {
  return (
    <footer className="site-footer">
      <a className="footer-mark" href="#inicio">
        TM<span>.</span>
      </a>
      <p>
        Feito com cuidado <span aria-hidden="true">✳</span> ©{" "}
        {new Date().getFullYear()} <a className="footer-mark" href="https://github.com/TaisonSantos">TailsonMoraes</a>
      </p>
      <a href="#inicio" className="back-to-top">
        Voltar ao topo ↑
      </a>
    </footer>
  );
}

export default Footer;
