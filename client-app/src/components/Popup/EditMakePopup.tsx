import styles from './Popup.module.css';
import type { VehicleMake } from "../utils/models";

interface EditMakePopupProps {
    make?: VehicleMake;
    makeTemp: VehicleMake;
    onTempMakeChange: (changes: Partial<VehicleMake>) => void;
    saveMake: (make?: VehicleMake) => void;
    canSaveMake?: (make: VehicleMake) => boolean;
    closePopup: () => void;
}

export const EditMakePopup = ({make, makeTemp, onTempMakeChange, saveMake, canSaveMake, closePopup}: EditMakePopupProps) => {
    const nameError = !makeTemp.name.trim();
    const abrvError = !/^[A-Z0-9]{2,3}$/.test(makeTemp.abrv || "");
    const countryError = !makeTemp.country.trim();

    return (<>
            <div className={styles["popup-container"]}>
                <span>Name: </span>
                <input
                    type="text"
                    value={makeTemp.name}
                    onChange={e => onTempMakeChange({ name: e.target.value })}
                />
                {nameError && <div className="error-message">Name is required.</div>}
                <span>Abbreviation: </span>
                <input
                    type="text"
                    value={makeTemp.abrv}
                    onChange={e => onTempMakeChange({ abrv: e.target.value })}
                />
                {abrvError && (<div className="error-message">Abbreviation must be 2–3 uppercase letters or numbers.</div>)}
                <span>Country: </span>
                <input
                    type="text"
                    value={makeTemp.country}
                    onChange={e => onTempMakeChange({ country: e.target.value })}
                />
                {countryError && <div className="error-message">Country is required.</div>}
            <div className={styles["buttons-section"]}>
                <button
                    className="blue"
                    onClick={() => make ? saveMake(make) : saveMake()}
                    disabled={((canSaveMake && make) && !canSaveMake(make)) || nameError || abrvError || countryError}>SAVE</button>
                <button onClick={closePopup}>CANCEL</button>
            </div>
        </div>
    </>);
}