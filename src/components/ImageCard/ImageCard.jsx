import css from './ImageCard.module.css'

const ImageCard = ({ urls, alt_description, onClick }) => {
  return (
    <div onClick={onClick} className={css.card}>
      <img src={urls.small} alt={alt_description} className={css.image} />
    </div>
  );
};

export default ImageCard;
