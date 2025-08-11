import styles from './Popup.module.css';
import type { VehicleMake, VehicleModel } from "../utils/models";

interface DeletePopupProps {
    item: VehicleMake | VehicleModel;
    removeItem: () => void;
    closePopup: () => void;
}

export const DeletePopup = ({item, removeItem, closePopup}: DeletePopupProps) => {
    return (<>
        <div className={styles["popup-container"] + " " + styles["view"]}>
            <span>Are you sure you want to delete <b>{item.name}</b>?</span>
            <div className={styles["buttons-section"]}>
                <button className="red" onClick={removeItem}>DELETE</button>
                <button onClick={closePopup}>CANCEL</button>
            </div>
        </div>
    </>);
}