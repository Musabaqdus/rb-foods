import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { RB_PRODUCTS } from '../../../data/products';
import Footer from '../../../components/Footer';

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
    <header className="container" style={{ padding: '1.5rem' }}><Link href="/">R&amp;B Foods</Link> · <Link href="/purees">Product catalog</Link> · <Link href="/facility">Our facility</Link> · <Link href="/rfq">Contact export desk</Link></header>
    <main className="container product-detail">
      <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/purees">Fruit pulps &amp; concentrates</Link> / {p.name}</nav>
      <h1>{p.name} Supplier in Pakistan</h1>
      <p>{p.overview}</p>
      <img src={p.image} alt={p.name} width={800} height={600} style={{ width: '100%', maxWidth: 640, height: 'auto', borderRadius: 12 }} />
      <h2>Technical specifications and packaging</h2>
      <p>Use these indicative parameters to shortlist your ingredient. Confirm the latest approved specification, availability and batch certificate of analysis with our team before ordering.</p>
      <table><caption>{p.name}: procurement specifications</caption><tbody>{rows.map(([name,value]) => <tr key={name}><th scope="row">{name}</th><td>{value}</td></tr>)}</tbody></table>
      <h2>Food and beverage applications</h2><p>{p.specs.applications}</p>
      <h2>Request a bulk supply quotation</h2>
      <p>Tell us your required quantity in metric tonnes, delivery destination, target Brix, packaging and delivery schedule. Ask for a sample for formulation trials and confirm pricing and delivery terms for your order.</p>
      <Link className="btn btn-gold" href={`/rfq?product=${encodeURIComponent(p.name)}`}>Request {p.name} pricing &amp; samples</Link>
      <h2>What should buyers check before ordering?</h2>
      <p>Compare the approved specification with your recipe requirements, including Brix, acidity, colour and consistency. Confirm shelf life and storage conditions for the agreed pack, and request current certification documents where required by your market.</p>
      <p><Link href="/packaging">Review bulk packaging</Link> · <Link href="/quality">Quality assurance</Link> · <Link href="/harvest">Harvest calendar</Link> · <Link href="/buying-guide">Fruit pulp buying guide</Link></p>
      <h2>Related ingredients</h2><ul>{RB_PRODUCTS.filter(x => x.category === p.category && x.id !== p.id).map(x => <li key={x.id}><Link href={`/products/${x.id}`}>{x.name}</Link></li>)}</ul>
    </main><Footer />
  </>;
}
