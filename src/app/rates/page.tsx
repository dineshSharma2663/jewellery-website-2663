import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/content/images";
import { PriceEstimator } from "@/features/rates/PriceEstimator";
import { purities, purityOrder } from "@/features/rates/purity";
import { ratesProvider } from "@/features/rates/provider";
import { formatDate, formatNumber } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Gold and silver rates in Delhi",
  description: "Indicative 24K, 22K, 18K and 14K gold and silver rate ranges in Delhi, with a calculator that shows how a jewellery price is built.",
  path: "/rates",
});

export default async function RatesPage() {
  const rates = await ratesProvider.getRates();
  return (
    <>
      <PageHero
        title="Gold and silver rates"
        lead={`Indicative ranges for ${formatDate(rates.asOf)}, before 3% GST and making charges. Rates move through the day, so treat these as a guide, not a quote.`}
        image={images.goldBarsCoins}
      />

      <section aria-labelledby="table-title" className="py-20 lg:py-24">
        <Container>
          <h2 id="table-title" className="text-h2">Rate ranges by purity</h2>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[40rem] border-collapse text-left">
              <caption className="sr-only">Indicative metal rates in rupees, {formatDate(rates.asOf)}</caption>
              <thead>
                <tr className="border-b border-ink/30 text-[0.88rem] text-muted">
                  <th scope="col" className="py-3 pr-4 font-normal">Purity</th>
                  <th scope="col" className="py-3 pr-4 font-normal">Hallmark</th>
                  <th scope="col" className="py-3 pr-4 text-right font-normal">Per gram</th>
                  <th scope="col" className="py-3 pr-4 text-right font-normal">Per 10 grams</th>
                  <th scope="col" className="hidden py-3 font-normal md:table-cell">Used for</th>
                </tr>
              </thead>
              <tbody>
                {purityOrder.map((p) => {
                  const r = rates.perGram[p];
                  return (
                    <tr key={p} className="border-b border-line align-top">
                      <th scope="row" className="py-5 pr-4 font-display text-[1.35rem] font-medium">{purities[p].label}</th>
                      <td className="tabular py-5 pr-4 text-muted">{purities[p].hallmark}</td>
                      <td className="tabular py-5 pr-4 text-right">₹{formatNumber(r.low)} – ₹{formatNumber(r.high)}</td>
                      <td className="tabular py-5 pr-4 text-right">₹{formatNumber(r.low * 10)} – ₹{formatNumber(r.high * 10)}</td>
                      <td className="hidden py-5 text-muted md:table-cell">{purities[p].usedFor}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-6 max-w-[72ch] text-[0.88rem] text-muted">
            {rates.note} Ranges were compiled from public Delhi rate listings, which can differ from each other by several percent. 18K and 14K follow 24K by fineness.
          </p>
        </Container>
      </section>

      <section aria-labelledby="calc-title" className="bg-surface py-20 lg:py-28">
        <Container>
          <div className="max-w-[44rem]">
            <h2 id="calc-title" className="text-h2">What would a piece cost?</h2>
            <p className="mt-5 text-lead text-muted">Change the weight, purity and making charge to see how a jeweller&rsquo;s bill is built.</p>
          </div>
          <div className="mt-12">
            <PriceEstimator rates={rates} />
          </div>
        </Container>
      </section>

      <section aria-labelledby="how-title" className="py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <h2 id="how-title" className="text-h2 lg:col-span-4">How to read a jewellery bill</h2>
          <ol className="grid gap-10 lg:col-span-7 lg:col-start-6">
            {[
              ["Net weight", "Gross weight minus stones and beads. Only the gold or silver is charged at the metal rate."],
              ["The day's rate", "Charged for the piece's purity: a 22 karat necklace at the 22K rate, not 24K."],
              ["Making charge", "Labour and design, as a percentage of metal value or per gram. It should be printed, not rounded into the total."],
              ["Stones", "Diamonds and gemstones are charged separately, with their weight and a certificate for major stones."],
              ["GST and HUID", "3% GST on the total, and the six-character HUID of each gold piece, which you can verify in the BIS Care app."],
            ].map(([title, body], i) => (
              <Reveal as="div" key={title} delay={i * 0.04} className="grid gap-2 border-t border-line pt-6 sm:grid-cols-[3rem_1fr]">
                <span className="tabular text-[0.9rem] text-metal-strong">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-[1.6rem] leading-tight">{title}</h3>
                  <p className="mt-2 text-muted">{body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
