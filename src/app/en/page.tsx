import { Home, homeMetadata } from "@/components/home";

export const generateMetadata = () => homeMetadata("en");

export default function EnHomePage() {
  return <Home locale="en" />;
}
