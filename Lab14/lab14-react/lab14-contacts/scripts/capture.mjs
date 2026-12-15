import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { createServer } from 'vite';

const contactsRoot = fileURLToPath(new URL('../', import.meta.url));
const bookshelfRoot = resolve(contactsRoot, '..');
const heading = (page, name) => page.getByRole('heading', { level: 1, name, exact: true });
const button = (page, name) => page.getByRole('button', { name, exact: true });
const link = (page, name) => page.getByRole('link', { name, exact: true });
const field = (page, name) => page.getByLabel(name, { exact: true });
const show = (locator) => locator.waitFor({ state: 'visible' });
const logIn = async (page, email, password) => {
  await field(page, 'Email').fill(email);
  await field(page, 'Password').fill(password);
  await button(page, 'Login').click();
};

async function captureContacts(page, open, shot) {
  await open('/');
  await show(heading(page, 'Your contacts'));
  await show(page.getByText('Total contacts', { exact: true }));
  await shot('01-home-stats');
  await link(page, 'Browse contacts').click();
  await field(page, 'Search').fill('amina@example.com');
  await field(page, 'Group').selectOption('Friends');
  await field(page, 'Favourites only').check();
  await page.waitForURL((url) => url.searchParams.get('q') === 'amina@example.com'
    && url.searchParams.get('group') === 'Friends' && url.searchParams.get('favorites') === '1');
  await page.reload();
  await show(page.getByText('1 contact found', { exact: true }));
  await shot('02-filters-after-refresh');
  await button(page, 'Clear').click();
  await show(page.getByText('5 contacts found', { exact: true }));

  await page.getByRole('navigation').getByRole('link', { name: 'Add contact' }).click();
  await page.waitForURL('**/login');
  await show(page.getByText('/contacts/new', { exact: true }));
  await shot('03-protected-route');
  await button(page, 'Login').click();
  await show(page.getByText('Enter your password.', { exact: true }));
  await shot('04-login-validation');
  await logIn(page, 'student@lab.com', 'wrong-password');
  await show(page.getByText('Invalid email or password', { exact: true }));
  await shot('05-login-rejected');
  await logIn(page, 'student@lab.com', 'Lab14@pass');
  await show(button(page, 'Signing in...'));
  assert.equal(await button(page, 'Signing in...').isDisabled(), true);
  await shot('06-login-pending');
  await page.waitForURL('**/contacts/new');
  await show(heading(page, 'Add a contact'));
  await button(page, 'Add contact').click();
  await show(page.getByText('Select a group.', { exact: true }));
  await page.waitForFunction(() => document.activeElement?.name === 'name');
  assert.equal(await field(page, 'Name').getAttribute('aria-invalid'), 'true');
  await shot('07-contact-validation');

  await field(page, 'Name').fill('Ali Raza');
  await field(page, 'Email').fill('ali@example.com');
  await field(page, 'Phone').fill('0301-7654321');
  await field(page, 'City').selectOption('Lahore');
  await field(page, 'Work').check();
  await field(page, 'Notes').fill('Follow up on Thursday.');
  await shot('08-completed-add-form');
  await button(page, 'Add contact').click();
  await show(heading(page, 'Ali Raza'));
  const detailUrl = page.url();
  await button(page, '☆ Add to favourites').click();
  await show(link(page, 'Favourites: 3'));
  await shot('09-added-and-favourited');
  await link(page, 'Edit contact').click();
  await show(heading(page, 'Edit contact'));
  assert.equal(await field(page, 'Name').inputValue(), 'Ali Raza');
  await field(page, 'Name').fill('Temporary name');
  await button(page, 'Reset').click();
  assert.equal(await field(page, 'Name').inputValue(), 'Ali Raza');
  await field(page, 'City').selectOption('Islamabad');
  await shot('10-prefilled-edit-form');
  await button(page, 'Save changes').click();
  await show(heading(page, 'Ali Raza'));
  await page.reload();
  await show(page.getByText('Islamabad', { exact: true }));
  await show(button(page, 'Logout'));
  await show(link(page, 'Favourites: 3'));
  await shot('11-saved-contact-and-login-after-refresh');

  page.once('dialog', (dialog) => dialog.dismiss());
  await button(page, 'Delete contact').click();
  await show(heading(page, 'Ali Raza'));
  page.once('dialog', (dialog) => dialog.accept());
  await button(page, 'Delete contact').click();
  await show(page.getByText('5 contacts found', { exact: true }));
  assert.equal(await link(page, 'Ali Raza').count(), 0);
  await show(link(page, 'Favourites: 2'));
  await shot('12-deleted-contact');
  await link(page, 'Home').click();
  const total = page.locator('.stat').filter({ hasText: 'Total contacts' }).locator('dd');
  assert.equal(await total.textContent(), '5');
  await open(detailUrl);
  await show(heading(page, 'Contact not found'));
  await shot('13-contact-not-found');
  await open('/missing');
  await show(heading(page, '404 · Page not found'));
  await shot('14-page-not-found');

  await button(page, 'Logout').click();
  await open('/contacts/amina/edit?tab=profile#form');
  await page.waitForURL('**/login');
  await logIn(page, 'student@lab.com', 'Lab14@pass');
  await page.waitForURL('**/contacts/amina/edit?tab=profile#form');
  assert.equal(await field(page, 'Name').inputValue(), 'Amina Siddiqui');
}

async function captureBookShelf(page, open, shot) {
  await open('/');
  await show(heading(page, 'Welcome to BookShelf'));
  assert.equal(await page.locator('.stat strong').allTextContents().then((values) => values.slice(0, 3).join(',')), '12,9,3');
  await shot('01-home-stats');
  await page.getByRole('navigation', { name: 'Main', exact: true }).getByRole('link', { name: 'Books', exact: true }).click();
  await field(page, 'Search').fill('dune');
  await page.waitForURL('**/books?q=dune');
  await page.reload();
  await show(page.getByText('1 book(s) found', { exact: true }));
  await shot('02-search-after-refresh');
  await button(page, 'Clear').click();
  await show(page.getByText('12 book(s) found', { exact: true }));
  await field(page, 'Genre').selectOption('Fiction');
  await field(page, 'Available only').check();
  await page.waitForURL('**/books?genre=Fiction&available=1');
  await shot('03-genre-and-availability');
  await button(page, 'Clear').click();
  const wishlist = page.getByRole('button', { name: /Add to wishlist/ });
  await wishlist.nth(1).click();
  await wishlist.first().click();
  await page.reload();
  await link(page, 'Wishlist 2').click();
  await show(heading(page, 'Wishlist'));
  assert.equal(await page.locator('article.card').count(), 2);
  await shot('04-persisted-wishlist');
  await page.locator('article.card h3 a').first().click();
  const statusButton = page.getByRole('button', { name: /Mark as/ });
  const previousStatus = await statusButton.textContent();
  await statusButton.click();
  assert.notEqual(await statusButton.textContent(), previousStatus);
  await shot('05-availability-toggled');

  await link(page, 'Add book').click();
  await page.waitForURL('**/login');
  await show(page.getByText('/books/new', { exact: true }));
  await shot('06-protected-route');
  await button(page, 'Login').click();
  await show(page.getByText('Password is required', { exact: true }));
  await shot('07-login-validation');
  await logIn(page, 'admin@lab.com', 'Wrongpass');
  await show(page.getByText('Invalid email or password', { exact: true }));
  await shot('08-login-rejected');
  await logIn(page, 'admin@lab.com', 'Admin@123');
  await show(button(page, 'Signing in...'));
  await shot('09-login-pending');
  await show(heading(page, 'Add a book'));
  await button(page, 'Add book').click();
  await show(page.getByText('Title is required', { exact: true }));
  await page.waitForFunction(() => document.activeElement?.name === 'title');
  await shot('10-book-validation');
  await field(page, 'Title').fill('The Lab Notebook');
  await field(page, 'Author').fill('Sample Author');
  await field(page, 'Genre').selectOption('Other');
  await field(page, 'Year').fill('2025');
  await field(page, 'Pages').fill('180');
  await field(page, 'Rating (0-5)').fill('4.5');
  await field(page, 'Paperback').check();
  await field(page, 'Description').fill('A sample book added during the lab walkthrough.');
  await shot('11-completed-book-form');
  await button(page, 'Add book').click();
  await show(heading(page, 'The Lab Notebook'));
  await shot('12-added-book');
  await link(page, 'Edit').click();
  await show(heading(page, 'Edit: The Lab Notebook'));
  assert.equal(await field(page, 'Title').inputValue(), 'The Lab Notebook');
  await field(page, 'Pages').fill('192');
  await shot('13-prefilled-edit-form');
  await button(page, 'Save changes').click();
  await show(page.getByText('192', { exact: true }));
  page.once('dialog', (dialog) => dialog.accept());
  await button(page, 'Delete').click();
  await show(page.getByText('12 book(s) found', { exact: true }));
  assert.equal(await link(page, 'The Lab Notebook').count(), 0);
  await shot('14-deleted-book');
  await button(page, 'Logout').click();
  await show(link(page, 'Login'));
  await open('/books/unknown');
  await show(heading(page, '404 - Not found'));
  await shot('15-book-not-found');
  await open('/nothing');
  await show(heading(page, '404 - Not found'));
  await shot('16-page-not-found');

  await open('/examples/counter');
  await button(page, '+5').click();
  await button(page, '+1').click();
  assert.equal(await page.getByTestId('count').textContent(), '6');
  await shot('17-redux-counter');
  await open('/examples/forms');
  await field(page.locator('.card').first(), 'Name').fill('Ali Raza');
  await field(page.locator('.card').last(), 'Name').fill('Sara Khan');
  await field(page, 'Email').fill('sara@example.com');
  await button(page, 'Submit').click();
  await show(page.getByTestId('uncontrolled-values'));
  await shot('18-controlled-and-uncontrolled-forms');
  await open('/examples/router/routes');
  await button(page, 'tab=code').click();
  await page.waitForURL('**/examples/router/routes?tab=code');
  await shot('19-router-demo');
}

async function run(browser, name, root, port, capture, existingUrl) {
  const output = resolve(bookshelfRoot, 'screenshots', name);
  await mkdir(output, { recursive: true });
  const host = '127.0.0.1';
  const origin = existingUrl ?? `http://${host}:${port}`;
  const server = existingUrl ? null : await createServer({ root, server: { host, port, strictPort: true } });
  let context;
  try {
    await server?.listen();
    context = await browser.newContext({ viewport: { width: 1366, height: 900 } });
    const page = await context.newPage();
    const faults = [];
    page.on('pageerror', (error) => faults.push(error.message));
    page.on('console', (message) => {
      if (['error', 'warning'].includes(message.type())) faults.push(message.text());
    });

    const shot = (step) => page.screenshot({ path: resolve(output, step + '.png'), fullPage: true });
    await capture(page, (path) => page.goto(new URL(path, origin).href), shot);
    assert.deepEqual(faults, [], name + ' browser console');
    console.log('PASS', name, output);
  } finally {
    await context?.close();
    await server?.close();
  }
}

const projects = {
  contacts: [contactsRoot, 4174, captureContacts, process.env.CONTACTS_URL],
  bookshelf: [bookshelfRoot, 4173, captureBookShelf, process.env.BOOKSHELF_URL],
};
const selection = process.argv.slice(2);
const names = selection.length ? selection : Object.keys(projects);
assert.ok(names.every((name) => Object.hasOwn(projects, name)), 'Choose contacts and/or bookshelf.');

const executablePath = process.env.BRAVE_PATH || undefined;
const browser = await chromium.launch({ executablePath });
try {
  for (const name of names) await run(browser, name, ...projects[name]);
} finally {
  await browser.close();
}
