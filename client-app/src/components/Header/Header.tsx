import styles from './Header.module.css';
import type { User, VehicleMake, VehicleModel } from "../../utils/models";

interface HeaderProps {
    activePage: "makes" | "models";
    user: User | null;
    navigate: (url: string) => void;
    handlePopupClick: (state: "login" | "register" | "add" | "edit" | "delete", item?: VehicleMake | VehicleModel) => void;
    logout: () => void;
}

export const Header = ({ activePage, user, navigate, handlePopupClick, logout }: HeaderProps) => {
    return (<>
        <div className={styles["header-container"]}>
            <div className={styles["left"]}>
                <span className={styles["title"]}>AutoVault</span>
                <span 
                    onClick={() => navigate("/makes")}
                    className={styles["page-name"] + (activePage === "makes" ? " " + styles["active"] : "")}    
                >MAKES</span>
                <span
                    onClick={() => navigate("/models")}
                    className={styles["page-name"] + (activePage === "models" ? " " + styles["active"] : "")}
                >MODELS</span>
            </div>
            <div className={styles["right"]}>
                {
                    user ? (
                        <>
                        <span>{user.fullName}</span>
                        <button onClick={logout}>LOGOUT</button>
                        </>
                    ) : (
                        <>
                        <button onClick={() => handlePopupClick("login")}>LOGIN</button>
                        <button onClick={() => handlePopupClick("register")}>REGISTER</button>
                        </>
                    )
                }
            </div>
        </div>
    </>);
}