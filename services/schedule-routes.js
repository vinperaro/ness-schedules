function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function formatDateTime() {
  const formatedDate = new Date().toISOString().split("T")[0];
  return formatedDate;
}

import { notFound } from "next/navigation";

export async function loadingTest() {
  await sleep(50000)
}

export async function getSchedule(country = "") {
  const date = formatDateTime();
  const url = `https://api.tvmaze.com/schedule/web?date=${date}&country=${country}`;
  try {
    const res = await fetch(
      url,
      {
        next: { revalidate: 600 },
      },
    );

    if (res.status === 404) {
      notFound();
    }

    if (res.status === 429) {
      console.warn("Rate limit atingido");
      return [];
    }

    if (!res.ok) {
      throw new Error(`Erro HTTP: ${res.status}`);
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Erro no service:", error);
    
    throw error;
  }
}

export async function getFullSchedule() {
  const url = `https://api.tvmaze.com/schedule`;
  try {
    const res = await fetch(
      url,
      {
        next: { revalidate: 600 },
      },
    );

    if (res.status === 404) {
      notFound();
    }

    if (res.status === 429) {
      console.warn("Rate limit atingido");
      return [];
    }

    if (!res.ok) {
      throw new Error(`Erro HTTP: ${res.status}`);
    }

    const data = await res.json();

    return data;
  } catch (error) {
    console.error("Erro no service:", error);
    
    throw error;
  }
}

export async function getShowById(id) {
  sleep(20000)
  try {
    const res = await fetch(
      `https://api.tvmaze.com/shows/${id}?embed[]=seasons&embed[]=previousepisode&embed[]=nextepisode&embed[]=cast`,
      {
        next: { revalidate: 600 },
      },
    );

    if (res.status === 404) {
      notFound();
    }

    if (res.status === 429) {
      console.warn("Rate limit atingido");
      return [];
    }

    if (!res.ok) {
      throw new Error(`Erro HTTP: ${res.status}`);
    }

    const data = await res.json();

    return data;
  } catch (error) {
    console.error("Erro no service:", error);

    throw error;
  }
}

export async function getEpisodesByShowId(id) {
  try {
    const res = await fetch(
      `https://api.tvmaze.com/shows/${id}/episodes`,
      {
        next: { revalidate: 600 },
      },
    );

    if (res.status === 404) {
      notFound();
    }

    if (res.status === 429) {
      console.warn("Rate limit atingido");
      return [];
    }

    if (!res.ok) {
      throw new Error(`Erro HTTP: ${res.status}`);
    }

    const data = await res.json();

    return data;
  } catch (error) {
    console.error("Erro no service:", error);

    throw error;
  }
}