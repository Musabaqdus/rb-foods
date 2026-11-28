import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '../../components/Footer';
export const metadata: Metadata = { title: 'Buying Fruit Pulp from Pakistan: B2B Procurement Guide', description: 'Compare fruit pulp specifications, aseptic packaging, samples and delivery terms when sourcing ingredients from Pakistan for beverage, dairy and food production.', alternates: { canonical: '/buying-guide' } };
export default function BuyingGuide() {
  return <><main className="container product-detail">
    <nav aria-label="Breadcrumb"><Link href="/">R&amp;B Foods</Link> / Buying guide</nav>
    <h1>Buying fruit pulp from Pakistan</h1>
    <p>To buy fruit pulp from Pakistan, shortlist the fruit and variety, agree a technical specification, evaluate a sample, then confirm packaging, volume and delivery terms in writing. This guide helps beverage, dairy and food manufacturers prepare that decision.</p>
    <nav aria-label="On this page"><a href="#compare">Compare ingredients</a> · <a href="#documents">Documents to request</a> · <a href="#questions">Common sourcing questions</a></nav>
    <h2 id="compare">Compare the ingredient formats</h2>
    <table><caption>Questions to resolve before comparing supplier quotations</caption><thead><tr><th scope="col">Decision</th><th scope="col">What to compare</th></tr></thead><tbody>
      <tr><th scope="row">Pulp or puree</th><td>Use the supplier's specification to confirm consistency, refining and solids; naming conventions alone do not establish equivalence.</td></tr>
      <tr><th scope="row">Single-strength or concentrate</th><td>Compare Brix and intended formulation use. Confirm dilution and recipe performance through trials.</td></tr>
      <tr><th scope="row">Aseptic or another pack format</th><td>Confirm the exact fill format, handling, storage temperature and shelf life for the supplied ingredient.</td></tr>
      <tr><th scope="row">Variety and harvest</th><td>Evaluate sensory samples and batch information alongside the crop calendar and stock availability.</td></tr>
    </tbody></table>
    <h2>Start with the application</h2><p>For juice and nectar development, discuss the flavour profile, Brix and consistency required by your recipe. For yogurt, ice cream and confectionery, also discuss colour, acidity and the behaviour of the ingredient in your processing conditions. Validate suitability through your own formulation trials.</p>
    <h2>Choose the fruit and variety</h2><p>Mango varieties have different sensory profiles. Compare <Link href="/products/chaunsa-mango">Chaunsa mango pulp</Link> with <Link href="/products/desi-mango">Desi mango pulp</Link> using samples and approved specifications. For other recipes, explore <Link href="/products/white-guava">guava pulp</Link>, <Link href="/products/peach-puree">peach puree</Link> and the <Link href="/purees">complete ingredient catalog</Link>.</p>
    <h2>Compare specifications, not just price per kilogram</h2><p>Check Brix, acidity, pH, viscosity or consistency, colour, ingredients and microbiological limits. Single-strength pulp and concentrate are different purchasing specifications; compare them against the needs of the finished recipe rather than treating them as interchangeable.</p>
    <h2 id="documents">Agree packaging, storage and documentation</h2><p>Confirm net pack weight, aseptic or other required format, unopened shelf life and storage temperature against the approved specification. Request the relevant technical data sheet, batch certificate of analysis and current certification documents. Review <Link href="/packaging">packaging options</Link> and <Link href="/quality">quality assurance information</Link>.</p>
    <ul><li>Technical data sheet: agreed product characteristics and acceptance limits.</li><li>Batch certificate of analysis: results linked to the proposed delivery.</li><li>Certification documents: current validity and relevant site/product scope.</li><li>Commercial quotation: quantity, pack, delivery terms, validity and payment conditions.</li></ul>
    <h2>Send a complete quotation request</h2><ul><li>Product, variety and target specification</li><li>Quantity in metric tonnes and preferred pack</li><li>Destination city or port and requested delivery terms</li><li>Required delivery dates and sample requirements</li><li>Market-specific documentation and certification requirements</li></ul>
    <p>Availability and commercial terms must be confirmed for your order. <Link href="/harvest">Check seasonal sourcing information</Link> and discuss forward requirements with the export desk.</p>
    <h2 id="questions">Common sourcing questions</h2>
    <h3>Can I choose a supplier on Brix alone?</h3><p>No. Compare Brix alongside acidity, consistency, flavour, colour, microbiological limits and your recipe trials. Equivalent soluble solids do not establish equivalent finished-product performance.</p>
    <h3>Is the cheapest price per kilogram the lowest recipe cost?</h3><p>Not necessarily. Compare the specified concentration, required dosage, delivered costs and handling requirements on the same basis. Ask your formulation and procurement teams to evaluate the proposed ingredient together.</p>
    <h3>Can I skip samples if I have a specification?</h3><p>A specification sets measurable requirements but does not replace a formulation trial. Agree the sample and trial process with your technical team before committing to a new ingredient.</p>
    <Link href="/rfq" className="btn btn-gold">Discuss your ingredient requirements</Link>
  </main><Footer /></>;
}
