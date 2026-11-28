import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { RB_PRODUCTS } from '../../../data/products';
import Footer from '../../../components/Footer';
import PageNavigation from '../../../components/PageNavigation';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.rbfoods.com.pk';
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return RB_PRODUCTS.map(p => ({ slug: p.id })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = RB_PRODUCTS.find(p => p.id === slug);
  if (!p) return {};
  const title = `${p.name} Supplier in Pakistan`;
  const description = `Source ${p.name.toLowerCase()} from R&B Foods, Shorkot, Pakistan. Compare specifications, packaging and applications; request a sample and bulk supply quotation.`;
  return { title, description, alternates: { canonical: `/products/${p.id}` }, openGraph: { title, description, url: `${siteUrl}/products/${p.id}`, images: [{ url: p.image, alt: p.name }] }, twitter: { card: 'summary_large_image', title, description, images: [p.image] } };
}
export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = RB_PRODUCTS.find(p => p.id === slug);
  if (!p) notFound();
  const rows = [['Typical Brix', p.specs.typicalBrix], ['Acidity', p.specs.acidity], ['pH', p.specs.ph], ['Packaging', p.specs.packaging], ['Storage', p.specs.storageTemp], ['Shelf life', p.specs.shelfLife], ['Season', p.specs.season]];
  // Quote-only ingredients have no public offer price or customer ratings.
  // Describe the page and its breadcrumbs without claiming Product rich-result eligibility.
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', name: `${p.name} Supplier in Pakistan`, description: p.overview, url: `${siteUrl}/products/${p.id}`, primaryImageOfPage: { '@type': 'ImageObject', url: `${siteUrl}${p.image}` } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Fruit pulps & concentrates', item: `${siteUrl}/purees` },
      { '@type': 'ListItem', position: 3, name: p.name, item: `${siteUrl}/products/${p.id}` }
    ] }
  ] };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <PageNavigation />
    <main className="container product-detail ingredient-page">
      <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/purees">Fruit pulps &amp; concentrates</Link> / {p.name}</nav>
      <div className="ingredient-hero">
      <div className="ingredient-hero-copy">
      <span className="section-kicker">PAKISTAN ORIGIN · INDUSTRIAL INGREDIENTS</span>
      <h1>{p.name} Supplier in Pakistan</h1>
      <p>R&amp;B Foods supplies {p.name.toLowerCase()} from Shorkot, Pakistan for industrial ingredient procurement. Start with the specification below, then confirm your recipe requirements, pack format, availability and delivery terms with our team.</p>
      <Link className="btn btn-gold" href={`/rfq?product=${encodeURIComponent(p.name)}`}>Request pricing &amp; samples ↗</Link>
      <div className="ingredient-facts"><div><span>Typical Brix</span><strong>{p.specs.typicalBrix}</strong></div><div><span>Origin</span><strong>Pakistan</strong></div></div>
      </div>
      <figure className="ingredient-hero-image"><img src={p.image} alt={p.name} width={800} height={600} /><figcaption>{p.name} · R&amp;B Foods</figcaption></figure>
      </div>
      <nav aria-label="On this page"><a href="#specifications">Specifications</a> · <a href="#applications">Applications</a> · <a href="#product-questions">Buyer questions</a> · <a href="#quotation">Pricing and samples</a></nav>
      <div className="ingredient-body">
      <p>{p.overview}</p>
      <h2 id="specifications">Technical specifications and packaging</h2>
      <p>Use these indicative parameters to shortlist your ingredient. Confirm the latest approved specification, availability and batch certificate of analysis with our team before ordering.</p>
      <table><caption>{p.name}: procurement specifications</caption><tbody>{rows.map(([name,value]) => <tr key={name}><th scope="row">{name}</th><td>{value}</td></tr>)}</tbody></table>
      <h2 id="applications">Food and beverage applications</h2><p>{p.specs.applications}</p>
      <h2 id="product-questions">Questions about {p.name.toLowerCase()}</h2>
      <h3>What does the Brix value tell me?</h3><p>Brix is used to describe soluble solids. The listed typical Brix for this ingredient is {p.specs.typicalBrix}; compare it with acidity and consistency rather than treating Brix alone as a measure of flavour or overall quality.</p>
      <h3>How should this ingredient be stored?</h3><p>The catalog lists {p.specs.storageTemp} and a shelf life of {p.specs.shelfLife}. Confirm these conditions for the agreed product and unopened pack. Request separate handling instructions after opening; unopened shelf life does not apply to an opened or damaged pack.</p>
      <h3>Which characteristics should my formulation team compare?</h3><ul><li>Colour: {p.specs.color}</li><li>Flavour: {p.specs.flavor}</li><li>Consistency: {p.specs.consistency}</li><li>Acidity: {p.specs.acidity}; pH: {p.specs.ph}</li></ul>
      <p>These catalog values are indicative. Evaluate a representative sample in your own recipe and confirm acceptance limits in the approved specification.</p>
      <h3>{p.category === 'mango' ? 'How should I compare mango varieties?' : p.category === 'concentrate' ? 'Can concentrate replace single-strength pulp?' : p.category === 'tomato' ? 'What should I check for a tomato-based recipe?' : 'Can this ingredient be used in every fruit recipe?'}</h3>
      <p>{p.category === 'mango' ? 'Compare variety-specific samples for aroma, sweetness-acidity balance, colour and consistency. Ask whether the proposed batch and specification suit your beverage, dairy or dessert application; variety names alone do not establish performance.' : p.category === 'concentrate' ? 'Do not substitute by weight alone. Discuss target soluble solids, dilution and finished-product performance with your formulation team, and validate a trial against the agreed specification.' : p.category === 'tomato' ? 'Agree soluble solids, acidity, consistency and the processing characteristics required by your sauce or other application. Confirm suitability through the technical data sheet and production trials.' : 'Suitability depends on the formulation and process. Check acidity, colour, consistency and the effects of your processing conditions with a sample before committing to bulk procurement.'}</p>
      <h2 id="quotation">Request a bulk supply quotation</h2>
      <p>Tell us your required quantity in metric tonnes, delivery destination, target Brix, packaging and delivery schedule. Ask for a sample for formulation trials and confirm pricing and delivery terms for your order.</p>
      <Link className="btn btn-gold" href={`/rfq?product=${encodeURIComponent(p.name)}`}>Request {p.name} pricing &amp; samples</Link>
      <h2>What should buyers check before ordering?</h2>
      <p>Compare the approved specification with your recipe requirements, including Brix, acidity, colour and consistency. Confirm shelf life and storage conditions for the agreed pack, and request current certification documents where required by your market.</p>
      <p><Link href="/packaging">Review bulk packaging</Link> · <Link href="/quality">Quality assurance</Link> · <Link href="/harvest">Harvest calendar</Link> · <Link href="/buying-guide">Fruit pulp buying guide</Link></p>
      <h2>Related ingredients</h2><ul>{RB_PRODUCTS.filter(x => x.category === p.category && x.id !== p.id).map(x => <li key={x.id}><Link href={`/products/${x.id}`}>{x.name}</Link></li>)}</ul>
      </div>
    </main><Footer />
  </>;
}
