import Departments from "./Departments";
import Donation from "./Donation";
import Features from "./Features";
import Gallery from "./Gallery";
import Hero from "./Hero";
import NewMuslims from "./NewMuslims";


export default function Home() {
    return (
        <>
            <Hero />
            <Departments />
            <Features />
            <Gallery />
            <NewMuslims />
            <Donation />
        </>
    );
}
