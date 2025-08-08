import Banner from "./components/banner";
import Explore from "./components/explore";
import Footer from "./components/footer";
import Header from "./components/header";
import Live from "./components/live";
import Outdoors from "./components/outdoors";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Banner />

        <Explore />

        <Live />

        <Outdoors
          img="/assets/outdoor.jpg"
          title="the greatest outdoors"
          desc="wishlist created"
          linkText="get inspired"
        />
      </main>
      <Footer />
    </>
  );
}
