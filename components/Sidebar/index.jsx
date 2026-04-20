import Image from "next/image";
import Styles from "./sidebar.module.css";
import NessLogo from "./ness.ico";
import Link from "next/link";

export const Sidebar = () => {
  return (
    <aside className={Styles.sidebar}>
      <div className={Styles.container}>
        <Link className={Styles.logoContainer} href={"/shows"}>
          <Image
            width={40}
            height={40}
            priority
            src={NessLogo}
            alt="Ness Logo"
          />  
          <h2>NESS</h2>
        </Link>

      </div>


      <nav className={Styles.menu}>
        <Link href="/shows">Shows</Link>
        <Link href="/favorites">Pesquisar</Link>
        <Link href="/profile">Profile</Link>
      </nav>
    </aside>
  );
};