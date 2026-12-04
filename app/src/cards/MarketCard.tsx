export function MarketCard() {
  return (
    <div className="market-body">
      <figure className="card-figure">
        <img
          className="card-figure-img"
          src="/assets/aistudio/map-screenshot_66f537c5.png"
          alt="Map of New York City ZIP codes showing market share analysis between a proposed food truck site and Essex Market"
          width={1240}
          height={500}
        />
        <figcaption className="card-figure-caption">
          Market share analysis shows a food truck site in this location would split market share with Essex Market nearly evenly.
        </figcaption>
      </figure>
      <p className="card-figure-caption">
        There is only one neighborhood (in green) that would see a higher market share: West Village.
      </p>
    </div>
  );
}
