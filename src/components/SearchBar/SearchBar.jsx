import toast, { Toaster } from "react-hot-toast";
import css from './SearchBar.module.css'

function SearchBar({ onSubmit }) {
  const handleSubmit = (evt) => {
    evt.preventDefault();
    const form = evt.currentTarget;
    const query = form.elements.searchInput.value;

    if (query.trim() === "") {
      toast.error("Please enter a keyword to search for photos!", {
        position: "top-right",
      });
      return;
    }
    onSubmit(query);
    form.reset();
  };
  return (
    <header className={css.header}>
      <Toaster />
      <form onSubmit={handleSubmit} className={css.form}>
        <input
          name="searchInput"
          className={css.input}
          type="text"
          autoComplete="off"
          autoFocus
          placeholder="Search images and photos"
        />
        <button type="submit" className={css.button}>Search</button>
      </form>
    </header>
  );
}
export default SearchBar;
