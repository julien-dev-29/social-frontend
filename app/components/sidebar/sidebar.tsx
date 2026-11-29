import Link from "next/link";
import styles from "./sidebar.module.css";

export default function Sidebar() {
  return (
    <div className={styles.main}>
      <h1>Sidebar</h1>
      <div>
        <Link href="/">Home</Link>
      </div>
      <div>
        <Link href="/yolo">Yolo</Link>
      </div>
      <div>
        <Link href="/prout">Prout</Link>
      </div>
      <div>
        <Link href="/login">Login</Link>
      </div>
    </div>
  );
}
