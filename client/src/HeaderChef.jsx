import chefClaudeLogo from "./assets/chef-icon.png";
// import chefClaudeLogo from "./assets/react.svg";

export default function Header() {
  return (
    <header>
      <img src={chefClaudeLogo} />
      <h1>Chef Claude</h1>
    </header>
  );
}
