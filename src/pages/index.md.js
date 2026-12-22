// will-ward.com/index.md: the whole site as plain Markdown, for AI assistants and search tools.
// Built from the same facts file as the pages, so it can never say a different price.
import { phone, email, links, tiers, carePlan, steps, repairs, reviews } from '../data/site.js';

export const GET = ({ site }) => {
  const at = (path) => new URL(path, site).href;
  const text = `# Will Ward: websites and computer help in Mount Pleasant, SC

I build websites for local businesses and fix computers for people in Mount Pleasant. I started in 2023.

- Call or text: ${phone.shown}
- Email: ${email}
- Where: Mount Pleasant, Dunes West, and Park West, SC

## Websites

${at('/websites/')}

Every site is custom-coded. No Wix, no templates. Flat rates and 50% upfront. You own everything when it’s done: the domain, the files, and the login. Typical site turnaround is 3 to 7 days.

${tiers.map((t) => `### ${t.name}: ${t.price} (${t.unit})\n\n${t.say}\n\n${t.has.map((h) => `- ${h}`).join('\n')}`).join('\n\n')}

### ${carePlan.name}: ${carePlan.price} (${carePlan.unit})

${carePlan.say}

### How it goes

Most projects are done within a week.

${steps.map((s) => `- ${s.name}. ${s.say}`).join('\n')}

## Computer help

${at('/computer-help/')}

Most repairs are $40 to $120. I give you a straight answer on what’s wrong and what it’ll cost before I touch anything. Drop your computer off, screen share for remote help, or have me come to you. I’ve covered Dunes West, Park West, and the rest of Mount Pleasant since 2023. Text or call first and we’ll set up a time.

${repairs.map((r) => `- ${r.name}. ${r.say}`).join('\n')}

## Marketing

${at('/marketing/')}

I come to your job site, film your work, and run your social media: Instagram, Facebook, Nextdoor, and your Google Business Profile. I write each post for the people reading it. No paid ads. Call or text to talk about it.

## What customers wrote on Google

Real 5-star Google reviews from computer repair customers around Mount Pleasant. See them on Google: ${links.google}

${reviews.map((r) => `- “${r.text}” ${r.name}`).join('\n')}

## About me

${at('/about/')}

## Contact

${at('/contact/')}

I’ll get back to you within a day. Call or text ${phone.shown}, or email ${email}.
`;
  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
