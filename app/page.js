import { getSchedule } from "@/services/schedule-routes";


export default async function SchedulePage() {
  const today = new Date().toISOString().split("T")[0];

  // const data = await getSchedule();

  return (
    <main>
      <h1>Schedule do dia</h1>

      {/* {data.map((item) => (
        <div key={item.id}>
          <p>{item.name}</p>
          <p>{item.name}</p>
        </div>
      ))} */}
    </main>
  );
}