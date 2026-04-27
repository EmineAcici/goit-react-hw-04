import "./App.css";

import { fetchImagesBySearch } from "./fetch/imagesApi";
import { useState, useEffect } from "react";

import SearchBar from "./components/SearchBar/SearchBar";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";
import ImageGallery from "./components/ImageGallery/ImageGallery";
import Loader from "./components/Loader/Loader";
import LoadMoreBtn from "./components/LoadMoreBtn/LoadMoreBtn";
import ImageModal from "./components/ImageModal/ImageModal";

function App() {
  const [images, setImages] = useState([]);
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImg, setSelectedImg] = useState({ url: "", alt: "" });

  useEffect(() => {
    if (!query) {
      return;
    }
    const fetchImages = async () => {
      try {
        setIsLoading(true);
        setError(false);
        const data = await fetchImagesBySearch(query, page);
        console.log(data);
        setImages((prev) => [...prev, ...data]);
      } catch (error) {
        console.log(error);
        setError(true);
      } finally {
        setIsLoading(false);
      }
    };
    fetchImages();
  }, [query, page]);

  const handleSearchSubmit = (newQuery) => {
    setImages([]);
    setQuery(newQuery);
    setPage(1);
  };

  const handleLoadMore = () => {
    setPage((prevPage) => prevPage + 1);
  };

  const openModal = (url, alt, likes) => {
    setSelectedImg({ url, alt, likes });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedImg({ url: "", alt: "", likes: "" });
  };
  return (
    <>
      <SearchBar onSubmit={handleSearchSubmit} />
      {!error && images.length > 0 && (
        <ImageGallery
          items={images}
          onImageClick={(url, alt, likes) => openModal(url, alt, likes)}
        />
      )}
      <ImageModal
        isOpen={isModalOpen}
        onClose={closeModal}
        imgUrl={selectedImg.url}
        imgAlt={selectedImg.alt}
        likes={selectedImg.likes}
      />
      {error && <ErrorMessage />}
      {isLoading && <Loader />}
      {images.length > 0 && !isLoading && (
        <LoadMoreBtn onClick={handleLoadMore} />
      )}
    </>
  );
}

export default App;
