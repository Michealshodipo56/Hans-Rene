"use client";
import { useRef, useState } from "react";
import { outlets, type City } from "@/data/landing-content";
import { store } from "@/lib/design";
import { Arrow, Pin } from "./icons";
import { EditorialImage } from "./editorial-image";
import styles from "./narrative.module.css";

export function StoreDiscovery() {
  const [city, setCity] = useState<City>("Lagos");
  const [selected, setSelected] = useState<Record<City, string>>({
    Lagos: "glover",
    Abuja: "abuja",
  });
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const choices = outlets.filter((x) => x.city === city);
  const outlet = choices.find((x) => x.id === selected[city]) ?? choices[0];
  const directions =
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent("Hans & René " + outlet.name + ", " + outlet.address);
  return (
    <section
      id="locations"
      className={`${styles.locations} page-gutter`}
      aria-labelledby="locations-title"
    >
      <div className={styles.locationsHeading}>
        <div>
          <p className="eyebrow">YOUR NEXT HAPPY PLACE</p>
          <h2 id="locations-title" data-reveal="title">
            A little closer
            <br />
            to <em>the good life.</em>
          </h2>
        </div>
        <p className={styles.bodyCopy}>
          Drop in for your usual.
          <br />
          Stay for a new favourite.
          <br />
          Find us in Lagos and Abuja.
        </p>
      </div>
      <div className={styles.locationsGrid}>
        <figure className={styles.counterFigure}>
          <div data-reveal="image">
            <EditorialImage
              name="gelato-counter"
              alt="A colourful selection of gelato flavours at a Hans and René counter"
              width={1000}
              height={600}
              sizes="(max-width: 767px) 88vw, 500px"
            />
          </div>
          <figcaption>
            So many flavours. All the time in the world to choose.
          </figcaption>
          <p className={styles.locationWordmark} aria-hidden="true">
            See you
            <br />
            <em>soon.</em>
          </p>
        </figure>
        <div className={styles.finder}>
          <div
            className={styles.cityTabs}
            role="tablist"
            aria-label="Choose a city"
          >
            {(["Lagos", "Abuja"] as const).map((name, i) => (
              <button
                key={name}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                id={`tab-${name}`}
                role="tab"
                aria-selected={city === name}
                aria-controls="outlet-panel"
                tabIndex={city === name ? 0 : -1}
                onClick={() => setCity(name)}
                onKeyDown={(e) => {
                  if (
                    ["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)
                  ) {
                    e.preventDefault();
                    const next =
                      e.key === "Home" ? 0 : e.key === "End" ? 1 : 1 - i;
                    setCity(next === 0 ? "Lagos" : "Abuja");
                    tabs.current[next]?.focus();
                  }
                }}
              >
                {name}
                <span>{name === "Lagos" ? "06" : "01"}</span>
              </button>
            ))}
          </div>
          <div
            id="outlet-panel"
            role="tabpanel"
            aria-labelledby={`tab-${city}`}
            tabIndex={0}
            className={styles.outletPanel}
          >
            <label htmlFor="outlet-select" className={styles.selectLabel}>
              Choose your {city} location
            </label>
            <select
              id="outlet-select"
              value={outlet.id}
              onChange={(e) =>
                setSelected((previous) => ({
                  ...previous,
                  [city]: e.target.value,
                }))
              }
            >
              {choices.map((x) => (
                <option value={x.id} key={x.id}>
                  {x.name} — {x.area}
                </option>
              ))}
            </select>
            <div
              aria-live="polite"
              aria-atomic="true"
              className={styles.outletDetails}
            >
              <p className={styles.outletType}>
                <Pin />
                {outlet.type} · {outlet.area}
              </p>
              <h3>{outlet.name}</h3>
              <address>{outlet.address}</address>
              <div className={styles.hours}>
                <span>COME ON OVER</span>
                {outlet.hours.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
            <div className={styles.outletActions}>
              <a
                className="button button-yellow"
                href={directions}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Get directions to ${outlet.name} in Google Maps, opens a new tab`}
              >
                Get directions <Arrow diagonal />
              </a>
              <a className={styles.phoneLink} href={`tel:${outlet.phone}`}>
                {outlet.phoneDisplay}
              </a>
            </div>
          </div>
          <p className={styles.directoryNote}>
            Hours and contact details from our published directory. Please
            confirm with the outlet before travelling.
          </p>
          <a className={styles.textLink} href={store + "store-locator/"}>
            View the full store locator <Arrow diagonal />
          </a>
        </div>
      </div>
    </section>
  );
}
