import { Home, homeMetadata } from "@/components/home";

export const generateMetadata = () => homeMetadata("fa");

export default function FaHomePage() {
  return <Home locale="fa" />;
}
