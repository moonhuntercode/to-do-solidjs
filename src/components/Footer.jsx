import solidLogo from "../assets/solid.svg";
import viteLogo from "/vite.svg";
export const Footer = () => {
  return (
    <footer>
      <section id="logo-container">
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} class="logo" alt="Vite logo" />
        </a>
        <a href="https://solidjs.com" target="_blank">
          <img src={solidLogo} class="logo solid" alt="Solid logo" />
        </a>
      </section>
      <p>Copyright &copy; 2023</p>
    </footer>
  );
};
