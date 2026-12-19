// node scripts/form-test.mjs [address]      default address: http://localhost:4420
// Fills in the note form on /contact/ and /websites/ and checks what the visitor sees when it sends and when it fails,
// that the Call / Text bar steps aside while they type, and that it is back (cursor out of the box) when the answer shows.
// Nothing is really sent: every request that leaves this computer is stopped, and Web3Forms is played by this script.
// In Safari's engine (this computer has no WebKit, the Playwright container does):
//   podman run --rm --security-opt label=disable --network host --ipc=host -v ~/Projects/will-ward-portfolio:/site:ro -e ENGINE=webkit mcr.microsoft.com/playwright:v1.60.0-noble node /site/scripts/form-test.mjs
import playwright from 'playwright';
import assert from 'node:assert/strict';

const base = (process.argv[2] || 'http://localhost:4420').replace(/\/$/, '');
const engine = process.env.ENGINE || 'chrome';
const browser = engine === 'chrome' ? await playwright.chromium.launch({ channel: 'chrome' }) : await playwright[engine].launch();
let sent = [];

const open = async (path, reply) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 664 } });
  await page.route((url) => !['localhost', '127.0.0.1'].includes(url.hostname), (route) => route.abort());
  await page.route('https://api.web3forms.com/**', (route) => { sent.push(route.request().postDataJSON()); return route.fulfill(reply); });
  await page.goto(base + path);
  return page;
};
const fill = async (page, send = () => page.getByRole('button', { name: 'Send it' }).click()) => {
  await page.getByLabel('Your name').fill('Test Person');
  await page.getByLabel('Your email').fill('test@example.com');
  await page.getByLabel('What do you need?').fill('A website for my shop.');
  await page.getByLabel('Your phone').fill('843-555-0100');
  await send();
};

for (const path of ['/contact/', '/websites/']) {
  // it sends
  sent = [];
  let page = await open(path, { status: 200, contentType: 'application/json', body: '{"success":true}' });
  await fill(page);
  await page.getByText('Sent. I’ll get back to you within a day.').waitFor();
  assert.equal(sent.length, 1, 'one request');
  assert.equal(sent[0].name, 'Test Person');
  assert.equal(sent[0].email, 'test@example.com');
  assert.equal(sent[0].phone, '843-555-0100');
  assert.equal('business' in sent[0], path === '/websites/', 'the business box is only on Websites');
  assert.equal(sent[0].message, 'A website for my shop.');
  assert.ok(sent[0].access_key, 'the key goes along');
  assert.ok(!('botcheck' in sent[0]), 'the robot trap stays empty');
  assert.equal(await page.getByLabel('Your name').inputValue(), '', 'form is cleared after sending');
  await page.close();

  // it fails: the visitor is told, gets the phone number, and keeps what they typed
  // sent from the keyboard, with the cursor still in a box, like the Go key on an iPhone
  page = await open(path, { status: 500, contentType: 'application/json', body: '{"success":false}' });
  await fill(page, () => page.getByLabel('Your phone').press('Enter'));
  await page.getByText('That didn’t send. Text or call me at 843-901-4691 instead.').waitFor();
  assert.ok(await page.evaluate(() => !document.activeElement.matches('input, textarea')), 'the cursor leaves the box on send, which closes the iPhone keyboard');
  assert.ok(await page.locator('.bar').isVisible(), 'Call and Text are back when it says to text or call');
  assert.equal(await page.getByLabel('What do you need?').inputValue(), 'A website for my shop.', 'typed words are kept');
  assert.ok(await page.getByRole('button', { name: 'Send it' }).isEnabled(), 'can try again');
  await page.close();

  // an empty form doesn't send
  sent = [];
  page = await open(path, { status: 200, contentType: 'application/json', body: '{"success":true}' });
  // the Call / Text bar steps aside while someone types, so it never sits on the boxes
  assert.ok(await page.locator('.bar').isVisible(), 'the bar shows');
  await page.getByLabel('What do you need?').focus();
  assert.ok(await page.locator('.bar').isHidden(), 'the bar steps aside while typing');
  await page.getByRole('button', { name: 'Send it' }).click();
  await page.waitForTimeout(300);
  assert.equal(sent.length, 0, 'empty form sends nothing');
  await page.close();

  // with scripts off it is still a normal form that posts to Web3Forms
  const plain = await browser.newPage({ javaScriptEnabled: false });
  await plain.goto(base + path);
  const form = plain.locator('form[data-contact]');
  assert.equal(await form.getAttribute('action'), 'https://api.web3forms.com/submit');
  assert.equal((await form.getAttribute('method')).toLowerCase(), 'post');
  await plain.close();
  console.log(`ok ${path}`);
}
await browser.close();
console.log('the note form works, and nothing was sent');
