import SwiatloFraktal from "./SwiatloFraktal";
import EfektMotywu from "./EfektMotywu";

/** Dekoracyjne tło hero: fraktalne światło (WebGL) pod siatką punktów. */
export default function TloHero() {
  return (
    <div
      aria-hidden="true"
      className="tlo-hero pointer-events-none absolute inset-x-0 top-0 -z-10 h-[90vh] overflow-hidden"
    >
      <div className="tlo-hero__warstwa">
        <SwiatloFraktal />
        <EfektMotywu />
        <div className="tlo-hero__siatka" />
      </div>
    </div>
  );
}
