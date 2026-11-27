import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '../../components/Footer';
export const metadata: Metadata = { title: 'Buying Fruit Pulp from Pakistan: B2B Procurement Guide', description: 'Compare fruit pulp specifications, aseptic packaging, samples and delivery terms when sourcing ingredients from Pakistan for beverage, dairy and food production.', alternates: { canonical: '/buying-guide' } };
export default function BuyingGuide() {
  return <><main className="container product-detail">
    <nav aria-label="Breadcrumb"><Link href="/">R&amp;B Foods</Link> / Buying guide</nav>
    <h1>Buying fruit pulp from Pakistan</h1>
    <p>A practical sourcing guide for beverage manufacturers, dairy formulators, food processors and ingredient importers comparing Pakistani fruit pulps, purees and concentrates.</p>
    <h2>Start with the application</h2><p>For juice and nectar development, discuss the flavour profile, Brix and consistency required by your recipe. For yogurt, ice cream and confectionery, also discuss colour, acidity and the behaviour of the ingredient in your processing conditions. Validate suitability through your own formulation trials.</p>
    <h2>Choose the fruit and variety</h2><p>Mango varieties have different sensory profiles. Compare <Link href="/products/chaunsa-mango">Chaunsa mango pulp</Link> with <Link href="/products/desi-mango">Desi mango pulp</Link> using samples and approved specifications. For other recipes, explore <Link href="/products/white-guava">guava pulp</Link>, <Link href="/products/peach-puree">peach puree</Link> and the <Link href="/purees">complete ingredient catalog</Link>.</p>
    <h2>Compare specifications, not just price per kilogram</h2><p>Check Brix, acidity, pH, viscosity or consistency, colour, ingredients and microbiological limits. Single-strength pulp and concentrate are different purchasing specifications; compare them against the needs of the finished recipe rather than treating them as interchangeable.</p>
    <h2>Agree packaging, storage and documentation</h2><p>Confirm net pack weight, aseptic or other required format, unopened shelf life and storage temperature against the approved specification. Request the relevant technical data sheet, batch certificate of analysis and current certification documents. Review <Link href="/packaging">packaging options</Link> and <Link href="/quality">quality assurance information</Link>.</p>
    <h2>Send a complete quotation request</h2><ul><li>Product, variety and target specification</li><li>Quantity in metric tonnes and preferred pack</li><li>Destination city or port and requested delivery terms</li><li>Required delivery dates and sample requirements</li><li>Market-specific documentation and certification requirements</li></ul>
    <p>Availability and commercial terms must be confirmed for your order. <Link href="/harvest">Check seasonal sourcing information</Link> and discuss forward requirements with the export desk.</p>
    <Link href="/rfq" className="btn btn-gold">Discuss your ingredient requirements</Link>
  </main><Footer /></>;
}
