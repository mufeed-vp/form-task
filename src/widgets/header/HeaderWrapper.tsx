import { Header } from "@/src/widgets/header";
import { Suspense } from "react";
export const HeaderWrapper = () => {
  return (
    <Suspense>
      <Header />
    </Suspense>
  );
};
