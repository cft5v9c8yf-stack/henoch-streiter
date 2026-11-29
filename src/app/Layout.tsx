import { useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router';
import { useStore } from '../data/store';
import { TAB_ICONS, TodayIcon } from '../ui/Icons';
import { useToastHost } from './hooks';

/** In a training only the one set counts: these screens hide the tab bar. */
const FOCUS = ['/training/vor', '/training/satz', '/training/pause', '/training/abschluss'];

const TABS = [
  { to: '/uebungen', label: 'Übungen', icon: TAB_ICONS.uebungen },
  { to: '/', label: 'Heute', icon: <TodayIcon /> },
  { to: '/verlauf', label: 'Verlauf', icon: TAB_ICONS.verlauf },
  { to: '/mehr', label: 'Mehr', icon: TAB_ICONS.mehr },
];

export function Layout() {
  const { ready } = useStore();
  const { pathname } = useLocation();
  const focus = FOCUS.includes(pathname);
  const note = useToastHost();
  useEffect(() => {
    document.body.classList.toggle('focus', focus);
  }, [focus]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      {__PREVIEW__ && <div className="preview-band">Vorschau · eigene Daten, getrennt von der App</div>}
      <main className="app">{ready ? <Outlet /> : null}</main>
      {!focus && (
        <nav className="tabs" aria-label="Bereiche">
          <ul>
            {TABS.map((t) => (
              <li key={t.to}>
                <NavLink to={t.to} end={t.to === '/'} className={t.to === '/' && pathname === '/training' ? 'on' : undefined}>
                  <span className="tab-icon">{t.icon}</span>
                  {t.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {note && <div className="toast" role="status">{note}</div>}
    </>
  );
}
