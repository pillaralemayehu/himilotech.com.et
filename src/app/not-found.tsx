import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import SiteNotFound from "./(site)/not-found";

export const dynamic = "force-dynamic";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main"><SiteNotFound /></main>
      <Footer />
    </>
  );
}
