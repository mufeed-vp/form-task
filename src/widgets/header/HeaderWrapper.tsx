import { Header } from "@/src/widgets/header";
import { Suspense } from "react";
// ! to fix the issue in <Suspense> can't be used in server components
export const HeaderWrapper = () => {
  return (
    <Suspense>
      <Header />
    </Suspense>
  );
};
