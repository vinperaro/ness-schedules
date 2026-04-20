import { getShowById, loadingTest } from "@/services/schedule-routes";
import styles from "./page.module.css";
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";

export default async function ShowById({ params }) {
  const { id } = await params;
  const show = await getShowById(parseInt(id));

  const nextEpisode = show._embedded.nextepisode
    ? `Next episode: ${show._embedded.nextepisode.name} - Airing on ${show._embedded.nextepisode.airdate}`
    : "No upcoming episodes";

  const previousEpisode = show._embedded.previousepisode
    ? `Previous episode: ${show._embedded.previousepisode.name} - Aired on ${show._embedded.previousepisode.airdate}`
    : "No previous episodes";

  const summary = show.summary ?? "...";
  const plainText = summary.replace(/<[^>]+>/g, "");

  const networkOfficialSite =
    show.network?.officialSite ?? show.webChannel?.officialSite ?? "";
  const networkName = show.network?.name ?? show.webChannel?.name ?? "";
  const networkCountry =
    show.network?.country.name ?? show.webChannel?.country ?? "";
  const network = `${networkName} ${networkCountry} ${networkOfficialSite}`;
  const status = show.status ?? "Airing";

  const schedule = `${show.schedule.days} - ${show.schedule.time}`;
  const type = show.type;

  let formatedGenres = "";
  const genresList = show.genres;

  if (genresList.length > 1) {
    genresList.map((genres) => {
      formatedGenres = formatedGenres + genres + " | ";
    });
  } else {
    formatedGenres = genresList[0];
  }

  const officialSite = show.officialSite;

  return (
    <Container width="87.5vw" height="auto">
        <h1 className={styles.title}>{show.name}</h1>
        <div className={styles.core}>
          <Card id={id} image={show.image} imgWidth={200} imgHeigth={275}>
            {/* <p>{nextEpisode}</p> */}
          </Card>
          <div className={styles.coreInfo}>
            <div className={styles.showDesc}>
              <h3>Summary</h3>
              <p className={styles.summary}>{plainText}</p>
            </div>
            <div className={styles.RelatedInfo}>
              <h3>Show Info</h3>
              <p>Network: {network}</p>
              <p>Schedule: {schedule}</p>
              <p>Status: {status}</p>
              <p>Show Type: {type}</p>
              <p>Genres: {formatedGenres}</p>
              <p>
                Official Site:
                <a
                  className={styles.link}
                  href={officialSite}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {" "}
                  {officialSite}
                </a>
              </p>
            </div>
          </div>
        </div>
      <div className={styles.nextEpisode}>
        <p>{nextEpisode}</p>
      </div>
      <div className={styles.previousEpisode}>
        <p>{previousEpisode}</p>
      </div>

    </Container>
  );
}
