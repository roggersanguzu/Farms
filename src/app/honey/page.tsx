import { SiteShell } from "@/components/site-shell";
import { CatalogueBrowser } from "@/components/catalogue-browser";
export default function Page() {
  return (
    <SiteShell>
      <section className="page-hero honey-hero">
        <div>
          <span className="eyebrow">From the apiary</span>
          <h1>Natural honey, packed for every need.</h1>
        </div>
        <p>
          Choose a household jar or enquire about bulk supply. Batch, harvest
          and production details are structured for manager publishing.
        </p>
      </section>
      <section className="content-section catalogue-section">
        <div className="section-heading">
          <span className="eyebrow">Jar to bulk</span>
          <h2>Choose your honey size</h2>
          <p>
              Indicative SSP prices help planning; the farm confirms each order.
          </p>
        </div>
        <CatalogueBrowser category="Honey" />
      </section>
    </SiteShell>
  );
}
