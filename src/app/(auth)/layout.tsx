import { PropsWithChildren } from "react";

type LayoutProps = PropsWithChildren<{}>;

export default function Layout({ children }: PropsWithChildren) {
  return <div className="flex justify-center items-center h-full">{children}</div>;
}
