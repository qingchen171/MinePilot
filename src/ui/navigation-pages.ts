import { presentationCopy, type PresentationCopyKey } from '../config/presentation-copy';
import { semanticCopy } from './semantic-copy';
import type { LevelListProjectionInput } from './level-list-projection';
import type { PresentationViewModel } from './presentation-projection';
import './core-pages.css';

export type PublicPage = 'home' | 'levels' | 'game' | 'shop' | 'settings' | 'feedback' | 'recovery';
export interface NavigationPageActions {
  navigate(page: PublicPage): void;
  selectLevel(levelId: string): void;
  confirmReplacement(): void;
  cancelReplacement(): void;
  retryReplacement(): void;
  leaveForShop(): void;
  setSetting(key: 'musicEnabled' | 'soundEffectsEnabled', enabled: boolean): void;
  reload(): void;
}
type Replacement = {
  readonly target: string;
  readonly phase: 'confirm' | 'first-retry' | 'second-retry';
};

function el<K extends keyof HTMLElementTagNameMap>(tag: K, key: PresentationCopyKey): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.textContent = presentationCopy(key);
  return node;
}
function button(key: PresentationCopyKey, action: () => void, id: string): HTMLButtonElement {
  const node = el('button', key);
  node.type = 'button';
  node.dataset.action = id;
  node.addEventListener('keydown', (event) => { if (event.repeat) event.preventDefault(); });
  node.addEventListener('click', action);
  return node;
}
const ROUTES: readonly { readonly page: PublicPage; readonly key: PresentationCopyKey }[] = [
  { page: 'home', key: 'nav.home' }, { page: 'levels', key: 'nav.levels' },
  { page: 'game', key: 'nav.game' }, { page: 'shop', key: 'nav.shop' },
  { page: 'feedback', key: 'nav.feedback' }, { page: 'settings', key: 'nav.settings' },
];
const LEVEL_ACCESS_COPY = {
  locked: 'nav.locked', available: 'nav.available', completed: 'nav.completed',
} as const;
const ROUTE_ICONS: Partial<Record<PublicPage, string>> = {
  home: '⌂', settings: '⚙', feedback: '✉',
};

function renderRouteButtons(nav: HTMLElement, route: PublicPage, available: boolean,
  actions: NavigationPageActions): void {
  const scenic = route === 'home' || route === 'levels';
  const shortcuts = document.createElement('div');
  shortcuts.className = 'core-route-shortcuts';
  const utilities = document.createElement('div');
  utilities.className = 'core-route-utilities';
  if (scenic) nav.append(shortcuts, utilities);

  for (const item of ROUTES) {
    if (!available && item.page !== 'feedback') continue;
    const control = button(item.key, () => actions.navigate(item.page), `route-${item.page}`);
    control.setAttribute('aria-current', item.page === route ? 'page' : 'false');
    const icon = scenic ? ROUTE_ICONS[item.page] : undefined;
    if (icon !== undefined && (route === 'levels' || item.page !== 'home')) {
      const decorative = document.createElement('span');
      decorative.className = 'core-route-symbol';
      decorative.setAttribute('aria-hidden', 'true');
      decorative.textContent = icon;
      control.prepend(decorative);
    }
    if (!scenic || item.page === 'shop' || (route === 'levels' && item.page === 'home')) {
      nav.append(control);
    } else if (item.page === 'feedback' || item.page === 'settings') {
      utilities.append(control);
    } else {
      shortcuts.append(control);
    }
  }
}

function renderHome(page: HTMLElement, view: PresentationViewModel, actions: NavigationPageActions): void {
  const camp = document.createElement('div');
  camp.className = 'core-home-camp';
  const account = document.createElement('div');
  account.className = 'core-account';
  const coins = document.createElement('p');
  coins.textContent = semanticCopy('shop.balance-sentence', { coins: view.account.coins });
  account.append(coins);

  const choices = document.createElement('div');
  choices.className = 'core-home-choices';
  const levels = button(view.attempt ? 'nav.levels' : 'nav.select', () => actions.navigate('levels'), 'route-levels');
  if (view.attempt) {
    const resume = button('nav.continue', () => actions.navigate('game'), 'continue');
    resume.className = 'core-launch';
    choices.append(resume);
  } else {
    levels.className = 'core-launch';
  }
  choices.append(levels);
  camp.append(choices, account);
  page.append(camp);
}

function renderLevels(page: HTMLElement, levels: readonly LevelListProjectionInput[],
  confirmation: Replacement | null, actions: NavigationPageActions): void {
  if (confirmation !== null) {
    const panel = document.createElement('div');
    panel.className = 'core-replacement';
    if (confirmation.phase === 'confirm') {
      const target = document.createElement('p');
      target.textContent = semanticCopy('level.confirm-target', { levelId: confirmation.target });
      panel.append(el('p', 'nav.confirm-replace'), target,
        button('nav.confirm', actions.confirmReplacement, 'confirm-replacement'));
    } else {
      panel.append(button('action.retry', actions.retryReplacement, 'retry-replacement'));
    }
    panel.append(button('nav.cancel', actions.cancelReplacement, 'cancel-replacement'));
    page.append(panel);
    return;
  }

  const trail = document.createElement('ul');
  trail.className = 'core-level-trail';
  for (const entry of levels) {
    const stop = document.createElement('li');
    stop.className = 'core-level-stop';
    const control = document.createElement('button');
    control.type = 'button';
    control.dataset.levelId = entry.levelId;
    control.dataset.access = entry.access;
    control.disabled = entry.access === 'locked';
    const label = document.createElement('span');
    label.className = 'core-level-name';
    label.textContent = String(entry.order + 1);
    const action = el('span', entry.access === 'available'
      ? (entry.current ? 'nav.continue' : 'nav.start') : LEVEL_ACCESS_COPY[entry.access]);
    action.className = 'core-level-access';
    const accessibleLevel = document.createElement('span');
    accessibleLevel.className = 'sr-only';
    accessibleLevel.id = `core-level-name-${entry.order}`;
    accessibleLevel.textContent = semanticCopy('level.map-name', { number: entry.order + 1 });
    label.setAttribute('aria-hidden', 'true');
    action.id = `core-level-access-${entry.order}`;
    control.setAttribute('aria-labelledby', `${action.id} ${accessibleLevel.id}`);
    control.append(label, action, accessibleLevel);
    control.addEventListener('keydown', (event) => { if (event.repeat) event.preventDefault(); });
    control.addEventListener('click', () => actions.selectLevel(entry.levelId));
    stop.append(control);
    if (entry.current && entry.access !== 'available') {
      const current = el('span', 'nav.current');
      current.id = `core-level-current-${entry.order}`;
      control.setAttribute('aria-describedby', current.id);
      stop.append(current);
    }
    trail.append(stop);
  }
  page.append(trail);
}

/** DOM-only, disposable view. All route and mutation decisions are supplied by the application root. */
export function renderNavigationPages(nav: HTMLElement, page: HTMLElement, route: PublicPage,
  view: PresentationViewModel | null, levels: readonly LevelListProjectionInput[] | null,
  confirmation: Replacement | null,
  actions: NavigationPageActions, message: PresentationCopyKey | null = null, reloadRequired = false): void {
  const active = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const previous = active?.dataset.action;
  const hadPageFocus = active !== null && (active.dataset.action !== undefined ||
    active.dataset.levelId !== undefined || active.dataset.setting !== undefined);
  nav.replaceChildren();
  page.replaceChildren();
  if (view === null && route !== 'feedback') route = 'recovery';
  renderRouteButtons(nav, route, view !== null, actions);
  const title = ROUTES.find((item) => item.page === route)?.key ?? 'nav.recovery';
  const heading = el('h2', title);
  heading.tabIndex = -1;
  if (route === 'home') heading.className = 'core-home-heading';
  page.append(heading);
  if (message !== null) {
    const note = el('p', message);
    note.setAttribute('role', 'status');
    page.append(note);
  }
  if (reloadRequired && route !== 'game' && route !== 'recovery')
    page.append(button('action.reload', actions.reload, 'reload'));
  if (route === 'recovery') {
    page.append(el('p', 'recovery.note'));
    page.append(button('action.reload', actions.reload, 'reload'));
    page.append(button('nav.feedback', () => actions.navigate('feedback'), 'route-feedback'));
  } else if (route === 'home' && view) {
    renderHome(page, view, actions);
  } else if (route === 'levels' && view) {
    renderLevels(page, levels ?? [], confirmation, actions);
  } else if (route === 'game' && view) {
    page.append(el('p', 'game.ready'));
    if (view.attempt) {
      const current = document.createElement('p'); current.textContent = semanticCopy('level.current',
        { levelId: view.attempt.levelId }); page.append(current);
      page.append(button('nav.leave-for-shop', actions.leaveForShop, 'leave-for-shop'));
    } else page.append(button('nav.levels', () => actions.navigate('levels'), 'route-levels'));
  } else if (route === 'settings' && view) {
    for (const [key, copy] of [['musicEnabled', 'settings.music'], ['soundEffectsEnabled', 'settings.effects']] as const) {
      const label = document.createElement('label');
      const input = document.createElement('input'); input.type = 'checkbox'; input.dataset.setting = key;
      input.checked = view.settings[key];
      input.addEventListener('change', () => actions.setSetting(key, input.checked));
      label.append(input, document.createTextNode(presentationCopy(copy))); page.append(label);
    }
  } else if (route === 'feedback') {
    page.append(el('p', 'feedback.note'));
    const link = el('a', 'feedback.open-mail');
    link.href = 'mailto:qingchen6757@gmail.com';
    link.dataset.action = 'feedback-mail'; page.append(link);
    if (view === null) page.append(button('nav.recovery', () => actions.navigate('recovery'), 'route-recovery'));
  }
  if (previous) {
    const next = [...nav.querySelectorAll<HTMLElement>('[data-action]'),
      ...page.querySelectorAll<HTMLElement>('[data-action]')].find((node) => node.dataset.action === previous);
    if (next) { next.focus(); return; }
  }
  if (hadPageFocus) heading.focus();
}
