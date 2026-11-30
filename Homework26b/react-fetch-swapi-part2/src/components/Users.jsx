import { useEffect, useState } from "react";
import User from "./User";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedUrl, setSelectedUrl] = useState(null);

  useEffect(() => {
    async function getUsers() {
      try {
        const response = await fetch("https://swapi.dev/api/people/");

        if (!response.ok) {
          throw new Error("Could not load the people list.");
        }

        const data = await response.json();
        setUsers(data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getUsers();
  }, []);

  if (loading) return <p>Loading people…</p>;
  if (error) return <p role="alert">{error}</p>;

  return (
    <section>
      <h1>Star Wars People</h1>

      <ul>
        {users.map((person) => (
          <li key={person.url}>
            <button
              type="button"
              className="person-link"
              aria-expanded={selectedUrl === person.url}
              onClick={() =>
                setSelectedUrl((current) =>
                  current === person.url ? null : person.url
                )
              }
            >
              {person.name}
            </button>

            {selectedUrl === person.url && (
              <User key={person.url} personUrl={person.url} />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
