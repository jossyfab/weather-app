import { useState } from "react";

const SearchBar = ({onSearch}) => {
    const [city, setCity] = useState('');

      const handleSubmit = (e) => {
    e.preventDefault();      
    if (!city) return;

    onSearch(city);          
    setCity("");
  };
    return <form onSubmit= {handleSubmit} className="flex">
        <input type="text" placeholder="Enter city name" 
        value={city} onChange={(e) => setCity(e.target.value)} 
        className="p-2 flex-1 border border-gray-300 outline-none rounded-l-lg border-r-0"/>
        <button className="bg-blue-500 border cursor-pointer p-2 hover:bg-blue-700 border-l-0 rounded-r-lg" type="submit">
          Search  
        </button>
    </form>
}
 
export default SearchBar;