import styles from './Item.module.css';
import type { User, VehicleMake } from "../utils/models";

interface MakeItemProps {
    user: User | null;
    make: VehicleMake;
    handlePopupClick: (state: "login" | "register" | "view" | "add" | "edit" | "delete", make?: VehicleMake) => void;
}

export const MakeItem = ({ user, make, handlePopupClick }: MakeItemProps) => {
    return (<>
        <div className={styles["item-container"]}>
            <span>{make.name}</span>
            <span>{make.abrv}</span>
            <span>{make.country}</span>
            <div className={styles["buttons"]}>
                <button onClick={() => handlePopupClick("view", make)} className="blue">VIEW</button>
            {
                user && (
                    <>
                        <button onClick={() => handlePopupClick("edit", make)} className="yellow">EDIT</button>
                        <button onClick={() => handlePopupClick("delete", make)} className="red">DELETE</button>
                    </>
                )
            }
            </div>
        </div>
    </>);
}