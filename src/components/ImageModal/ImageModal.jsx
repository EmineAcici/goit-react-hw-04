import ReactModal from "react-modal";
import css from "./ImageModal.module.css";

ReactModal.setAppElement("#root");

const ImageModal = ({ isOpen, onClose, imgUrl, imgAlt, likes }) => {
  return (
    <ReactModal
      isOpen={isOpen}
      onRequestClose={onClose}
      overlayClassName={css.modalOverlay}
      className={css.modalContent}
    >
      {imgUrl ? (
        <div className={css.modalWrapper}>
        <img src={imgUrl} alt={imgAlt} className={css.modalImage} />
        
        <div className={css.infoBar}>
          <div className={css.infoItem}>
            <span className={css.label}>Likes:</span>
            <span className={css.value}>❤️ {likes}</span>
          </div>
          <div className={css.infoItem}>
            <span className={css.label}>Description:</span>
            <p className={css.descText}>{imgAlt || "No description provided."}</p>
          </div>
        </div>
      </div>
      ) : null}
    </ReactModal>
  );
};
export default ImageModal;
