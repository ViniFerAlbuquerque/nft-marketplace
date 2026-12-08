import { Link, useRouterState } from "@tanstack/react-router";
import {
  Search,
  ShoppingCart,
  UserRound,
  House,
  Heart,
  ScanLine,
} from "lucide-react";

export default function Header() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const isHome = pathname === "/";
  const isCart = pathname === "/cart";

  const isProfile =
    pathname === "/profile" ||
    pathname === "/wallets" ||
    pathname === "/login" ||
    pathname === "/register";

const hideMobileNav =
  pathname.startsWith("/nft/") ||
  pathname.startsWith("/orders/") ||
  pathname === "/cart" ||
  pathname === "/checkout" ||
  pathname === "/login" ||
  pathname === "/register";
    
  const mobileIconClass =
    "flex h-12 w-12 items-center justify-center " +
    "transition-colors hover:text-[#d9904b]";

  return (
    <>
      {/* HEADER DESKTOP */}
      <header className="sticky top-0 z-50 hidden border-b border-[#35251c] bg-[#120b08]/95 backdrop-blur-md lg:block">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-5 px-10">

          {/* Logotipo */}
          <Link
            to="/"
            className="shrink-0 text-3xl font-black tracking-[0.12em] text-[#d9904b]"
          >
            KURIO
          </Link>

          {/* Navegação Desktop */}
          <nav
            aria-label="Navegação principal"
            className="flex items-center gap-7 xl:gap-10"
          >
            <Link
              to="/"
              activeOptions={{ exact: true }}
              className="relative inline-flex items-center py-3 text-sm font-medium text-[#d9904b] transition-colors hover:text-[#edaa67] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#d9904b]"
            >
              Início
            </Link>

            <a
              href="/#marketplace"
              className="py-3 text-sm font-medium text-[#f4e9d9] transition-colors hover:text-[#d9904b]"
            >
              Mercado
            </a>

            <a
              href="/#featured"
              className="py-3 text-sm font-medium text-[#f4e9d9] transition-colors hover:text-[#d9904b]"
            >
              Criadores
            </a>

            <a
              href="/#blog"
              className="py-3 text-sm font-medium text-[#f4e9d9] transition-colors hover:text-[#d9904b]"
            >
              Aprenda
            </a>
          </nav>

          {/* Ações Desktop */}
          <div className="flex items-center gap-5">
            <a
              href="/#marketplace"
              aria-label="Buscar NFTs"
              className="inline-flex text-[#f4e9d9] transition-colors hover:text-[#d9904b]"
            >
              <Search size={20} />
            </a>

            <Link
              to="/cart"
              aria-label="Carrinho"
              className="inline-flex text-[#f4e9d9] transition-colors hover:text-[#d9904b]"
            >
              <ShoppingCart size={21} />
            </Link>

            <Link
              to="/login"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-[#d9904b] bg-[#d9904b] px-6 py-2 font-mono text-sm font-extrabold uppercase tracking-wide text-[#120b08] transition-colors hover:bg-[#edaa67]"
            >
              ENTRAR
            </Link>
          </div>
        </div>
      </header>

      {/* NAVEGAÇÃO INFERIOR MOBILE */}
      {!hideMobileNav && (
        <>
          <nav
            aria-label="Navegação mobile"
            className="fixed inset-x-0 bottom-0 z-50 rounded-t-[32px] bg-[#241612] px-4 pb-[env(safe-area-inset-bottom)] lg:hidden"
          >
            <div className="relative mx-auto grid h-[88px] max-w-[480px] grid-cols-5 items-center justify-items-center">

              {/* Início */}
              <Link
                to="/"
                aria-label="Início"
                className={`${mobileIconClass} ${
                  isHome
                    ? "text-[#d9904b]"
                    : "text-[#b99b79]"
                }`}
              >
                <House
                  size={22}
                  fill={isHome ? "currentColor" : "none"}
                />
              </Link>

              {/* Favoritos */}
              <button
                type="button"
                disabled
                aria-label="Favoritos indisponíveis"
                title="Disponível em uma próxima versão"
                className={`${mobileIconClass} text-[#b99b79]`}
              >
                <Heart size={22} fill="currentColor" />
              </button>

              {/* Botão central */}
              <Link
                to="/"
                hash="marketplace"
                aria-label="Explorar marketplace"
                className="relative -top-9 flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#d9904b] text-[#f4e9d9] ring-[8px] ring-[#140d0a] transition-colors hover:bg-[#edaa67]"
              >
                <ScanLine size={28} strokeWidth={1.5} />
              </Link>

              {/* Carrinho */}
              <Link
                to="/cart"
                aria-label="Carrinho"
                className={`${mobileIconClass} ${
                  isCart
                    ? "text-[#d9904b]"
                    : "text-[#b99b79]"
                }`}
              >
                <ShoppingCart size={22} />
              </Link>

              {/* Perfil */}
              <Link
                to="/profile"
                aria-label="Meu perfil"
                className={`${mobileIconClass} ${
                  isProfile
                    ? "text-[#d9904b]"
                    : "text-[#b99b79]"
                }`}
              >
                <UserRound size={22} />
              </Link>
            </div>
          </nav>

          {/* Reserva de espaço para a barra inferior */}
          {/* <div
            aria-hidden="true"
            className="h-[120px] lg:hidden"
          /> */}
        </>
      )}
    </>
  );
}