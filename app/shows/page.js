import styles from "./page.module.css";
import { getFullSchedule, getSchedule } from "@/services/schedule-routes";
import { CardList } from "@/components/CardList";
import Link from "next/link";
import { Container } from "@/components/Container";

export default async function ShowsPage(props) {
  const { page } = await props?.searchParams;
  const currentPage = Number(page) || 1;
  const itemsPerPage = 14;
  const start = (currentPage - 1) * itemsPerPage;

  const shows = await getFullSchedule();
  // const shows = await getSchedule();

  const paginatedShows = shows.slice(start, start + itemsPerPage);
  const totalPages = Math.ceil(shows.length / itemsPerPage);

  return (
    <div className={styles.page}>
      <Container width="100%" maxHeight="100%">
        <div className={styles.list}>
          <div className={styles.paginator}>
            <h3>Shows airing <span style={{color: "var(--color-primary)"}}>today</span> |</h3>
            <p>Pages </p>
            {Array.from({ length: totalPages }).map((_, i) => (      
              <Link
                className={styles.link}
                key={i}
                href={`/shows?page=${i + 1}`}
                style={{
                  fontWeight: currentPage == i + 1 ? "bold" : "normal",
                  color: currentPage == i + 1 ? "var(--color-primary)" : "var(--color-text-primary)",
                }}
              >
              <p>{i + 1}</p>
              </Link>
            ))}
          </div>
          <CardList data={paginatedShows} />
        </div>
      </Container>
    </div>
  );
}
