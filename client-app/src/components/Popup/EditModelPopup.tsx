import styles from './Popup.module.css';
import type { VehicleMake, VehicleModel } from "../utils/models";

interface EditModelPopupProps {
    makes: VehicleMake[];
    model?: VehicleModel;
    modelTemp: VehicleModel & { makeName: string };
    onTempModelChange: (changes: Partial<VehicleModel & { makeName: string }>) => void;
    saveModel: (model?: VehicleModel) => void;
    canSaveModel?: (model: VehicleModel) => boolean;
    closePopup: () => void;
}

export const EditModelPopup = ({makes, model, modelTemp, onTempModelChange, saveModel, canSaveModel, closePopup}: EditModelPopupProps) => {
    const nameError = !modelTemp.name.trim();
    const abrvError = !/^[A-Z0-9]{3,5}$/.test(modelTemp.abrv || "");
    const productionStartYearError = !modelTemp.productionStartYear || modelTemp.productionStartYear < 1900 || modelTemp.productionStartYear > 2025;
    const makeError = !modelTemp.makeId;
    
    const onMakeNameChange = (makeName: string): void => {
        const make = makes.find(m => m.name.toLowerCase() === makeName.toLowerCase());
        onTempModelChange({ makeName: makeName, makeId: make?.id });
    };

    return (<>
            <div className={styles["popup-container"]}>
                <span>Make:</span>
                <input
                    type="text"
                    value={modelTemp.makeName}
                    onChange={e => onMakeNameChange(e.target.value)}
                />
                {makeError && <div className="error-message">Make not found. Please enter a valid make name.</div>}
                <span>Name: </span>
                <input
                    type="text"
                    value={modelTemp.name}
                    onChange={e => onTempModelChange({ name: e.target.value })}
                />
                {nameError && <div className="error-message">Name is required.</div>}
                <span>Abbreviation: </span>
                <input
                    type="text"
                    value={modelTemp.abrv}
                    onChange={e => onTempModelChange({ abrv: e.target.value })}
                />
                {abrvError && (<div className="error-message">Abbreviation must be 3–5 uppercase letters or numbers.</div>)}
                
                <span>Production Start Year: </span>
                <input
                    type="number"
                    min={1900}
                    max={2025}
                    value={modelTemp.productionStartYear || ""}
                    onChange={e => onTempModelChange({ productionStartYear: parseInt(e.target.value) })}
                />
                {productionStartYearError && <div className="error-message">Production Start Year must be between 1900 and 2025.</div>}
            <div className={styles["buttons-section"]}>
                <button
                    className="blue"
                    onClick={() => model ? saveModel(model) : saveModel()}
                    disabled={((canSaveModel && model) && !canSaveModel(model)) || nameError || abrvError || productionStartYearError || makeError}>SAVE</button>
                <button onClick={closePopup}>CANCEL</button>
            </div>
        </div>
    </>);
}