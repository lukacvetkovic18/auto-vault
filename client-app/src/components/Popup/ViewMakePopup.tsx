import styles from './Popup.module.css';
import type { VehicleMake } from "../utils/models";

interface ViewMakePopupProps {
    make: VehicleMake;
    closePopup: () => void;
}

export const ViewMakePopup = ({make, closePopup}: ViewMakePopupProps) => {
    return (<>
        <div className={styles["popup-container"] + " " + styles["view"]}>
            <div className={styles["text-section"]}>
                <b>Name: </b>
                <span>{make.name}</span>
            </div>
            <div className={styles["text-section"]}>
                <b>Abbreviation: </b>
                <span>{make.abrv}</span>
            </div>
            <div className={styles["text-section"]}>
                <b>Country: </b>
                <span>{make.country}</span>
            </div>
            <div className={styles["buttons-section"]}>
                <button className="blue" onClick={closePopup}>CLOSE</button>
            </div>
        </div>
    </>);
}