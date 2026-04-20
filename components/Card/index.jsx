import Image from "next/image";
import placeHolderSVG from "@/public/placeholder.svg";
import styles from "./card.module.css";

export const Card = ({ id, name, image, imgWidth, imgHeigth, children, className='' }) => {
  const mediumImage = image?.medium || placeHolderSVG;
  const imageWidth = imgWidth ?? 160;
  const imageHeigth = imgHeigth ?? 200;
  return (
    <>
      <div className={`${styles.container} ${className}`} style={{ width: imageWidth, height: imageHeigth }}>
        <header style={{ width: imageWidth, height: imageHeigth }}>
          <Image
            className={styles.image}
            width={imageWidth}
            height={imageHeigth}
            alt={`${name} image`}
            src={mediumImage}
          ></Image>
        </header>
        <footer className={styles.footer}>
          <div>
            {name && <p title={name} className={styles.title} href={`/shows/${id}`}>{name}</p> }
          </div>
          <hr></hr>
          <div style={{marginLeft:5}}>
            {children}
          </div>
        </footer>
      </div>
    </>
  );
};
