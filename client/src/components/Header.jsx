import { useRef } from "react";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const Header = () => {
  const { setInput, input } = useAppContext();

  const inputRef = useRef();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setInput(inputRef.current.value);
  };

  const onClear = () => {
    setInput("");
    inputRef.current.value = "";
  };

  return (
    <section className="hero-shell home-hero">
      <div className="hero-content home-hero-content">
        <div className="home-hero-kicker inline-flex items-center justify-center gap-4 px-6 py-1.5 mb-4 rounded-full text-sm">
          <p>IDEAS FOR THE CURIOUS</p>
          <img src={assets.star_icon} alt="" aria-hidden="true" className="w-2.5" />
        </div>

        <h1 className="font-semibold">
          Fresh ideas.
          <br />
          <span>Clear perspective.</span>
        </h1>

        <p className="my-6 sm:my-8 max-w-2xl">
          Thoughtful reads on technology, startups, money, and everyday life —
          made for people who like to stay curious.
        </p>

        <form
          onSubmit={onSubmitHandler}
          className="flex justify-between max-w-lg border bg-white overflow-hidden"
        >
          <input
            ref={inputRef}
            type="text"
            placeholder="Search for blogs"
            required
            className="w-full pl-4 outline-none"
          />
          <button
            type="submit"
            className="bg-primary text-white hover:scale-105 transition-all cursor-pointer"
          >
            Search
          </button>
        </form>
        <div className="home-search-reset">
          {input && (
            <button
              onClick={onClear}
              className="font-light text-xs py-1 px-3 cursor-pointer"
            >
              Clear Search
            </button>
          )}
        </div>
      </div>

      <div className="home-hero-art" aria-hidden="true">
        <div className="home-hero-art-orbit" />
        <div className="home-hero-note home-hero-note-main">
          <span>FIELD NOTES&nbsp; / &nbsp;01</span>
          <strong>
            Curiosity
            <br />
            looks good
            <br />
            on you.
          </strong>
          <i>Q.</i>
        </div>
        <div className="home-hero-note home-hero-note-side">
          <span>THE NEXT BIG IDEA</span>
          <strong>Start here <b>↗</b></strong>
        </div>
      </div>
    </section>
  );
};

export default Header;
