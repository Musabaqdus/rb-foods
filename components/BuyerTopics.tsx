import Link from 'next/link';
import { BUYER_TOPICS } from '../data/buyer-topics';
export default function BuyerTopics({ topic, intro = false }: { topic: keyof typeof BUYER_TOPICS; intro?: boolean }) {
  const content = BUYER_TOPICS[topic];
  if (intro) return <section className="container buyer-intro"><h1>{content.title}</h1><p>{content.answer}</p><a href="#buyer-questions">Buyer questions and next steps ↓</a></section>;
  return <section className="container buyer-questions" id="buyer-questions" aria-labelledby="buyer-questions-title">
    <h2 id="buyer-questions-title">Buyer questions</h2>
    {content.questions.map(([q,a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}
    <p><Link href="/buying-guide">Ingredient buying guide</Link> · <Link href="/purees">Compare products</Link> · <Link href="/quality">Quality documentation</Link> · <Link href="/rfq">Discuss an order</Link></p>
  </section>;
}
