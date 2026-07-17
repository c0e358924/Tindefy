import styles from "./SpotifyButton.module.css";
import { FaSpotify } from "react-icons/fa";

export default function SpotifyButton() {
  return (
    <button className={styles.button}>
      <FaSpotify size={24} />
      Entrar com Spotify
    </button>
  );
}