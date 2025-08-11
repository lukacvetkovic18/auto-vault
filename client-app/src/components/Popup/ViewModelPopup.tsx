import styles from './Popup.module.css';
import type { VehicleModel } from "../utils/models";

interface ViewModelPopupProps {
    model: VehicleModel;
    closePopup: () => void;
}

export const ViewModelPopup = ({model, closePopup}: ViewModelPopupProps) => {
    return (<>
        <div className={styles["popup-container"] + " " + styles["view"]}>
            <div className={styles["text-section"]}>
                <b>Make: </b>
                <span>{model.make?.name}</span>
            </div>
            <div className={styles["text-section"]}>
                <b>Name: </b>
                <span>{model.name}</span>
            </div>
            <div className={styles["text-section"]}>
                <b>Abbreviation: </b>
                <span>{model.abrv}</span>
            </div>
            <div className={styles["text-section"]}>
                <b>Production Start Year: </b>
                <span>{model.productionStartYear}</span>
            </div>
            <div className={styles["text-section"]}>
                <b>Make Country: </b>
                <span>{model.make?.country}</span>
            </div>
            <div className={styles["buttons-section"]}>
                <button className="blue" onClick={closePopup}>CLOSE</button>
            </div>
        </div>
    </>);
}