import { useEffect, useState } from "react";

export default function User({ personUrl }) {
  const [person, setPerson] = useState(null);
  const [personLoading, setPersonLoading] = useState(true);
  const [personError, setPersonError] = useState("");

  const [showPlanet, setShowPlanet] = useState(false);
  const [planet, setPlanet] = useState(null);
  const [planetLoading, setPlanetLoading] = useState(false);
  const [planetError, setPlanetError] = useState("");

  useEffect(() => {
    async function getPerson() {
      setPersonLoading(true);
      setPersonError("");
      setPerson(null);
      setShowPlanet(false);
      setPlanet(null);

      try {
        const response = await fetch(personUrl);

        if (!response.ok) {
          throw new Error("Could not load this person.");
        }

        const data = await response.json();
        setPerson(data);
      } catch (err) {
        setPersonError(err.message);
      } finally {
        setPersonLoading(false);
      }
    }

    getPerson();
  }, [personUrl]);

  async function handleShowPlanet() {
    if (!person?.homeworld || planetLoading) return;

    setShowPlanet(true);
    setPlanetLoading(true);
    setPlanetError("");

    try {
      const response = await fetch(person.homeworld);

      if (!response.ok) {
        throw new Error("Could not load this home planet.");
      }

      const data = await response.json();
      setPlanet(data);
    } catch (err) {
      setPlanetError(err.message);
    } finally {
      setPlanetLoading(false);
    }
  }

  if (personLoading) return <p>Loading person…</p>;
  if (personError) return <p role="alert">{personError}</p>;
  if (!person) return null;

  return (
    <div className="user-details">
      <h2>{person.name}</h2>

      {!showPlanet ? (
        <button type="button" onClick={handleShowPlanet}>
          Show Home Planet
        </button>
      ) : planetLoading ? (
        <p>loading...</p>
      ) : planetError ? (
        <p role="alert">{planetError}</p>
      ) : (
        <p>Home planet: {planet?.name}</p>
      )}
    </div>
  );
}
