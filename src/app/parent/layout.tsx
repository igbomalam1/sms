import { ParentLayout } from "@/components/layout/parent-layout";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <ParentLayout>{children}</ParentLayout>;
}
