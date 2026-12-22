import { useContext } from 'react';
import { NavLink, Link, Outlet } from 'react-router'
import { CinemaModeContext } from "../../providers/CinemaModeProvider";
import { HeaderContext } from '../../providers/HeaderProvider';
import { LocaleContext } from '../../providers/LocaleProvider';
import LocaleSelector from '../shared/LocaleSelector';
import ThemeSelector from '../shared/ThemeSelector';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center border-y-3 border-t-transparent px-2 sm:px-3 font-medium ${isActive ? "border-b-mark text-ink" : "border-b-transparent text-ink-2 hover:text-ink"}`;

const RootWrapper = () => {
  const { title } = useContext(HeaderContext)
  const { locale } = useContext(LocaleContext)
  const { cinemaMode } = useContext(CinemaModeContext);
  const navbarEnabled = !cinemaMode;

  return (
    <div className="flex flex-col min-h-screen">
      {navbarEnabled && (
        <nav className='kk-bar fixed top-0 z-50 flex h-14 w-full items-stretch gap-2 border-b border-line bg-surface px-3 sm:gap-4 sm:px-6'>
          <Link to="/" className='flex min-w-0 items-center text-lg font-bold'>
            <span className="truncate">{title}</span>
          </Link>
          <NavLink to="/" end className={(state) => `${navLinkClass(state)} max-sm:hidden`}>{locale.navigation.streams}</NavLink>
          <NavLink to="/statistics" className={navLinkClass}>{locale.navigation.statistics}</NavLink>
          <div className="ms-auto flex shrink-0 items-center">
            <LocaleSelector />
            <ThemeSelector />
          </div>
        </nav>
      )}

      <main className={`${navbarEnabled ? "pt-14" : ""} flex-grow`}>
        <Outlet />
      </main>

      <footer className="flex justify-center gap-5 px-4 py-6 text-sm text-ink-2">
        <a href="https://github.com/Glimesh/broadcast-box" className="hover:underline">GitHub</a>
        <a href="https://pion.ly" className="hover:underline">Pion</a>
        <a href="https://glimesh.tv" className="hover:underline">Glimesh</a>
      </footer>
    </div>
  )
}

export default RootWrapper
