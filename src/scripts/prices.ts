// Vult alle prijzen op de pagina in uit prijzen.json (zie docs/beheer.md).
type Price = { incl_btw: number };
type Promo = Price & { normal_incl_btw: number; ends_on: string };
type Kind = 'register' | 'renew' | 'transfer';
type Tld = { tld: string; promo: Partial<Record<Kind, Promo>> | null } & Record<Kind, Price | null>;

const format = (n: number) =>
  n.toLocaleString('nl-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: true }) + ' EUR';

function el(tag: string, className: string, text: string) {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

function fillCell(cell: HTMLElement, tld: Tld, table: HTMLElement) {
  const kind = cell.dataset.price as Kind;
  const promo = tld.promo?.[kind];
  const price = tld[kind];
  if (promo) {
    const until = new Date(promo.ends_on + 'T12:00:00').toLocaleDateString(table.dataset.locale, { day: 'numeric', month: 'long' });
    cell.replaceChildren(
      el('strong', 'promo-now', format(promo.incl_btw)), ' ',
      el('s', 'promo-old', format(promo.normal_incl_btw)),
      el('span', 'promo-until', `${table.dataset.promoUntil} ${until}`),
    );
  } else {
    cell.textContent = price ? format(price.incl_btw) : '-';
  }
}

function fillTable(table: HTMLElement, tlds: Tld[]) {
  const body = table.querySelector('tbody')!;
  const rows = [...body.querySelectorAll<HTMLElement>('tr')];
  for (const tld of tlds) {
    let row = rows.find((r) => r.dataset.tld === tld.tld);
    // De volledige tabel toont ook extensies die later in de app bijkomen.
    if (!row && 'all' in table.dataset) {
      row = rows[0].cloneNode(true) as HTMLElement;
      row.dataset.tld = tld.tld;
      row.querySelector('th')!.textContent = `.${tld.tld}`;
      body.append(row);
    }
    row?.querySelectorAll<HTMLElement>('[data-price]').forEach((cell) => fillCell(cell, tld, table));
  }
}

// Bovenaan staat de gewone prijs per jaar, nooit een tijdelijke actieprijs.
function fillQuick(quick: HTMLElement, tlds: Tld[]) {
  let filled = 0;
  quick.querySelectorAll<HTMLElement>('[data-tld]').forEach((item) => {
    const tld = tlds.find((x) => x.tld === item.dataset.tld);
    const price = tld?.renew ?? tld?.register;
    if (price) { item.querySelector('span')!.textContent = format(price.incl_btw); filled++; } else { item.remove(); }
  });
  quick.hidden = filled === 0;
}

// "Wat je het eerste jaar betaalt, betaal je ook daarna" klopt enkel als registreren en verlengen evenveel kosten.
function fixTitle(title: HTMLElement, tlds: Tld[]) {
  const same = tlds.every((x) => {
    const first = x.promo?.register ?? x.register;
    const later = x.promo?.renew ?? x.renew;
    return !first || !later || first.incl_btw === later.incl_btw;
  });
  if (!same) title.textContent = title.dataset.titleAlt!;
}

async function load() {
  const response = await fetch('/prijzen.json', { cache: 'no-cache' });
  if (!response.ok) return;
  const data = await response.json();
  if (!Array.isArray(data?.tlds)) return;
  const tlds = data.tlds.filter((x: Tld) => x.register) as Tld[];
  document.querySelectorAll<HTMLElement>('[data-prices]').forEach((x) => fillTable(x, tlds));
  document.querySelectorAll<HTMLElement>('[data-quick]').forEach((x) => fillQuick(x, tlds));
  document.querySelectorAll<HTMLElement>('[data-title-alt]').forEach((x) => fixTitle(x, tlds));
}

load().catch(() => {});

export {};
