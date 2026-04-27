import ImageCard from "../ImageCard/ImageCard";
import css from './ImageGallery.module.css';

const ImageGallery = ({ items, onImageClick }) => {
  if (!items || items.length === 0) {
    return null;
  }
  return (
    <ul className={css.ImageGallery}>
      {items.map(({ id, urls, alt_description, likes }) => (
        <li key={id}>
          <ImageCard
            urls={urls}
            alt_description={alt_description}
            onClick={() => onImageClick(urls.regular, alt_description, likes)}
          />
        </li>
      ))}
    </ul>
  );
};

export default ImageGallery;
