"use client";

import { useMemo, useState } from "react";
import { outlets, type City } from "@/data/landing-content";
import styles from "@/app/service-pages.module.css";

export function StoreExplorer() {
  const [city, setCity] = useState<"All" | City>("All");
  const [selectedId, setSelectedId] = useState(outlets[0].id);
  const [query, setQuery] = useState("");
  const visible = useMemo(
    () => outlets.filter(o => (city === "All" || o.city === city) &&
      `${o.name} ${o.area} ${o.address}`.toLowerCase().includes(query.toLowerCase())),
    [city, query],
  );
  const selected = visible.find(o => o.id === selectedId) ?? visible[0];
  const mapQuery = selected ? `Hans and Rene ${selected.name}, ${selected.address}` : "Hans and Rene Lagos";
  const directions = selected
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery)}`
    : "#outlet-list";

  return <section className={styles.locator} aria-label="Store locator">
    <div className={styles.locatorTop}>
      <div><p className="eyebrow">FIND YOUR HAPPY PLACE</p><h2>Explore our gelaterias.</h2></div>
      <p>Choose an outlet to see it on the map. Call ahead to confirm hours and availability.</p>
    </div>
    <div className={styles.locatorTools}>
      <div className={styles.cityTabs} role="group" aria-label="Filter by city">
        {(["All", "Lagos", "Abuja"] as const).map(value => <button type="button" key={value}
          aria-pressed={city === value} onClick={() => { setCity(value); setQuery(""); }}>{value}</button>)}
      </div>
      <label className={styles.storeSearch}>Search stores
        <input type="search" placeholder="Area or outlet name" value={query} onChange={e => setQuery(e.target.value)} />
      </label>
    </div>
    <div className={styles.locatorBody}>
      <div className={styles.storeList} id="outlet-list">
        {visible.length ? visible.map((outlet, index) => {
          const outletDirections = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`Hans and Rene ${outlet.name}, ${outlet.address}`)}`;
          return <article key={outlet.id} className={`${styles.storeRow} ${selected?.id === outlet.id ? styles.storeRowActive : ""}`}>
            <button type="button" onClick={() => setSelectedId(outlet.id)} aria-pressed={selected?.id === outlet.id}
              aria-label={`Show ${outlet.name} on the map`}>
              <span className={styles.storeNumber}>0{index + 1}</span>
              <span><strong>{outlet.name}</strong><small>{outlet.area} · {outlet.type}</small></span>
              <span aria-hidden="true">↗</span>
            </button>
            <div className={styles.storeDetail}>
              <address>{outlet.address}</address>
              <p>{outlet.hours.join(" · ")}</p>
              <div><a href={`tel:${outlet.phone}`}>Call {outlet.phoneDisplay} ↗</a>
                <a href={outletDirections} target="_blank" rel="noopener noreferrer">Directions ↗</a></div>
            </div>
          </article>;
        }) : <p className={styles.noStores}>No matching stores. Try another area or show all cities.</p>}
      </div>
      <div className={styles.mapPanel}>
        <iframe key={selected?.id ?? "empty"} title={selected ? `Map showing ${selected.name}` : "Map of Hans and René stores"}
          src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=14&output=embed`}
          loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        <div className={styles.mapCaption}><div><span>ON THE MAP</span><strong>{selected?.name ?? "Find a store"}</strong></div>
          <a href={directions} target="_blank" rel="noopener noreferrer">Open directions ↗</a></div>
      </div>
    </div>
    <p className={styles.locatorNote}>The map uses Google Maps without requiring access to your location. If it cannot load, every address and directions link remains available.</p>
  </section>;
}
