import styles from './Item.module.css';
import type { User, VehicleModel } from "../utils/models";

interface ModelItemProps {
    user: User | null;
    model: VehicleModel;
    handlePopupClick: (state: "login" | "register" | "view" | "add" | "edit" | "delete", model?: VehicleModel) => void;
}

export const ModelItem = ({ user, model, handlePopupClick }: ModelItemProps) => {
    return (<>
        <div className={styles["item-container"]}>
            <span>{model.name}</span>
            <span>{model.make?.name}</span>
            <span>{model.productionStartYear}</span>
            <div className={styles["buttons"]}>
                <button onClick={() => handlePopupClick("view", model)} className="blue">VIEW</button>
            {
                user && (
                    <>
                        <button onClick={() => handlePopupClick("edit", model)} className="yellow">EDIT</button>
                        <button onClick={() => handlePopupClick("delete", model)} className="red">DELETE</button>
                    </>
                )
            }
            </div>
        </div>
    </>);
}