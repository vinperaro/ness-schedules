import Link from "next/link";
import { Card } from "../Card";
import styles from "./cardlist.module.css";

export const CardList = ({ data }) => {
  return (
    <div className={styles.container}>
      {data.map((show, index) => {
        const showData = show._embedded?.show ?? show.show;

        const cardDataId = showData?.id;
        const cardDataImage = showData?.image;
        const cardDataName = showData?.name;

        const cardDataEpisode = show.number;
        const cardDataSeason = show.season;

        if (!cardDataId) return null;

        return (
          <Link
            className={styles.list}
            key={cardDataId}
            href={`/shows/${cardDataId}`}
          >
            <div className={styles.cardContainer}>
              <Card
                className={styles.card}
                id={cardDataId}
                image={cardDataImage}
                name={cardDataName}
              >
                <p>Temporada: {cardDataSeason}</p>
                <p>Episódio: {cardDataEpisode}</p>
              </Card>
            </div>
          </Link>
        );
      })}
    </div>
  );
};