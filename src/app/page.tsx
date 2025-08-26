import ThemeLoader from "@/components/ThemeLoader";
import NavBar from "../components/NavBar";

export default function Home() {
  return (
    <>
      <ThemeLoader />
      <main>
        <h1 className="welcome">This is the start of Gang Concepts </h1>
        <NavBar />
      </main>
    </>
  );
}
