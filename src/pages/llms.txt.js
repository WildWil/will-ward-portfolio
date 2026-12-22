// will-ward.com/llms.txt: a short map of the site for AI assistants (llmstxt.org). Built from the facts file.
import { phone, email, links, tiers } from '../data/site.js';

export const GET = ({ site }) => {
  const at = (path) => new URL(path, site).href;
  const text = `# Will Ward IT

> Custom websites for local businesses and computer repair for people in Mount Pleasant, SC. Websites from ${tiers[0].price}. Most repairs are $40 to $120. Run by Will Ward since 2023.

## Pages

- [Websites](${at('/websites/')}): Custom-coded business websites. ${tiers.map((t) => `${t.name} ${t.price}`).join(', ')}. 50% upfront, and you own everything when it’s done.
- [Computer help](${at('/computer-help/')}): Drop-off repair, remote support by screen share, and upgrades, with the price before any work. Six Google reviews.
- [Marketing](${at('/marketing/')}): I come to your job site, film your work, and run your social media and Google Business Profile. No paid ads.
- [About](${at('/about/')}): Who Will is and what he has made.
- [Contact](${at('/contact/')}): Call or text ${phone.shown}, email, or send a note.
- [Everything as Markdown](${at('/index.md')})

## Contact

- Call or text: [${phone.shown}](tel:${phone.tel})
- Email: [${email}](mailto:${email})
- Reviews: [Google reviews](${links.google})
- Where: Mount Pleasant, Dunes West, and Park West, SC
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
