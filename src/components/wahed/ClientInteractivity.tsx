"use client";

import dynamic from "next/dynamic";

const CartDrawer = dynamic(() => import("@/components/wahed/CartDrawer"), {
  ssr: false,
  loading: () => null,
});

const ToastNotification = dynamic(
  () => import("@/components/wahed/ToastNotification"),
  {
    ssr: false,
    loading: () => null,
  },
);

export default function ClientInteractivity() {
  return (
    <>
      <CartDrawer />
      <ToastNotification />
    </>
  );
}
