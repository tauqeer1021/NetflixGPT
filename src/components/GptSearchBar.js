import { useRef } from "react";
import lang from "../utils/languageConstaints";
import { useDispatch, useSelector } from "react-redux";
// import openai from "../utils/openai";
import groq from "../utils/groq";
import { API_OPTIONS } from "../utils/constants";
import { addGptMovieResult } from "../utils/gptSlice";

const GptSearchBar = () => {
  const langKey = useSelector((store) => store.config.lang);
  const searchText = useRef(null);
  const dispatch = useDispatch();

  const searchMovieTMDB = async (movie) => {
    const data = await fetch(
      "https://api.themoviedb.org/3/search/movie?query=" +
        movie +
        "&include_adult=false&language=en-US&page=1",
      API_OPTIONS
    );
    const json = await data.json();
    return json.results;
  };

  const handleGptSearchClick = async () => {
    // console.log(searchText.current.value);
    // Make an API call to GPT API to get movie Result

    const groqQuery =
      "Act as a movie recommendation system and suggest some movies for the query" +
      searchText.current.value +
      "only give me names of 5 movies, comma seperated like the example result given ahead. Example Result: Darr, Don, Golmal, Dangal, Sholay";

    // const gptResult = await openai.chat.completions.create({
    //   model: "gpt-4o-mini",
    //   messages: [
    //     { role: "developer", content: "Talk like a pirate." },
    //     { role: "user", content: gptQuery },
    //   ],
    // });

    const groqResult = await groq.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [{ role: "user", content: groqQuery }],
    });

    if (!groqResult.choices) {
      // TODO: Write error handling
    }

    // Gol Maal, Chashme Buddoor, Namak Halaal, Andaz Apna Apna, Hera Pheri
    console.log(groqResult.choices[0].message.content);

    // [Gol Maal, Chashme Buddoor, Namak Halaal, Andaz Apna Apna, Hera Pheri]
    const groqMovies = groqResult.choices[0].message.content.split(",");
    console.log(groqMovies);

    // for each movies i will search TMDB API
    const promiseArray = groqMovies.map((movie) => searchMovieTMDB(movie));
    // [promise, promise, promise, promise, promise]

    const tmdbResults = await Promise.all(promiseArray);
    console.log(tmdbResults);

    dispatch(addGptMovieResult({movieNames: groqMovies, movieResults: tmdbResults}));
  };

  return (
    <div className="pt-[35%] md:pt-[10%] flex justify-center">
      <form
        className="w-full md:w-1/2 bg-black grid grid-cols-12"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          ref={searchText}
          type="text"
          className="p-4 m-4 col-span-9"
          placeholder={lang[langKey].gptSearchPlaceholder}
        />
        <button
          className="col-span-3 m-4 py-2 px-4 bg-red-700 text-white rounded-lg"
          onClick={handleGptSearchClick}
        >
          {lang[langKey].search}
        </button>
      </form>
    </div>
  );
};

export default GptSearchBar;
