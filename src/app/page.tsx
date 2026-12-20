import Image from "next/image";
import style from "./page.module.scss";
import Section from "@/components/Section";
import Link from "next/link";

export default function Home() {
  return (
     <Section>
      <header className={style.header}>
        <Image src={"/assets/icons/island_white.png"} width={32} height={32} alt="logo" />
        <Link className={style.link_login} href={"/login"}>Login</Link>
      </header>
      <div className={style.content}>
        
      </div>
    </Section>
  );
}
