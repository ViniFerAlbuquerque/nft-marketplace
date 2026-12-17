
import {
  createRootRoute,
  createRoute,
  createRouter,
  lazyRouteComponent,
  Outlet,
} from "@tanstack/react-router";

import Home from "../pages/Home";
import Header from "../components/layout/Header";

// INDICADOR DE CARREGAMENTO
function PageLoading() {
  return (
    <div
      role="status"
      className="flex min-h-[60dvh] flex-col items-center justify-center gap-4 bg-[#140d0a] font-mono text-[#d9904b]"
    >
      <div
        aria-hidden="true"
        className="h-8 w-8 animate-spin rounded-full border-2 border-[#493022] border-t-[#d9904b]"
      />

      <span className="text-xs">
        Carregando...
      </span>
    </div>
  );
}

// ROTA PRINCIPAL
const rootRoute = createRootRoute({
  component: () => (
    <>
      <Header />
      <Outlet />
    </>
  ),
});

// ROTAS DA APLICAÇÃO
const routes = [
  // HOME
  createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: Home,
  }),

  // DETALHES DO NFT
  createRoute({
    getParentRoute: () => rootRoute,
    path: "/nft/$nftId",
    component: lazyRouteComponent(
      () => import("../pages/NFTDetails")
    ),
  }),

  // CARRINHO
  createRoute({
    getParentRoute: () => rootRoute,
    path: "/cart",
    component: lazyRouteComponent(
      () => import("../pages/Cart")
    ),
  }),

  // PAGAMENTO
  createRoute({
    getParentRoute: () => rootRoute,
    path: "/checkout",
    component: lazyRouteComponent(
      () => import("../pages/Checkout")
    ),
  }),

  // CONFIRMAÇÃO DO PEDIDO
  createRoute({
    getParentRoute: () => rootRoute,
    path: "/orders/$orderId",
    component: lazyRouteComponent(
      () => import("../pages/OrderConfirmation")
    ),
  }),

  // LOGIN
  createRoute({
    getParentRoute: () => rootRoute,
    path: "/login",
    component: lazyRouteComponent(
      () => import("../pages/LoginModalPage")
    ),
  }),

  // CADASTRO
  createRoute({
    getParentRoute: () => rootRoute,
    path: "/register",
    component: lazyRouteComponent(
      () => import("../pages/RegisterModalPage")
    ),
  }),

  // PERFIL DO COLECIONADOR
  createRoute({
    getParentRoute: () => rootRoute,
    path: "/profile",
    component: lazyRouteComponent(
      () => import("../pages/Profile")
    ),
  }),

  // CARTEIRAS
  createRoute({
    getParentRoute: () => rootRoute,
    path: "/wallets",
    component: lazyRouteComponent(
      () => import("../pages/Wallets")
    ),
  }),
];

// ÁRVORE DE ROTAS
const routeTree = rootRoute.addChildren(routes);

// CONFIGURAÇÃO DO ROUTER
export const router = createRouter({
  routeTree,
  defaultPreload: "intent",
  defaultPendingComponent: PageLoading,
});

// REGISTRO DOS TIPOS
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
