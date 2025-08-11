import styles from './Popup.module.css';

interface AuthPopupProps {
    credentials: { fullName?: string; email: string; password: string; };
    onCredentialsChange: (changes: Partial<{ fullName?: string; email: string; password: string; }>) => void;
    authUser: (email: string, password: string, fullName?: string) => void;
    closePopup: () => void;
}

export const AuthPopup = ({credentials, onCredentialsChange, authUser, closePopup}: AuthPopupProps) => {
    const fullNameError = credentials.fullName !== undefined ? !credentials.fullName.trim() : false;
    const emailError = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(credentials.email.trim());
    const passwordError = !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/.test(credentials.password);

    return (<>
            <div className={styles["popup-container"]}>
                { credentials.fullName !== undefined && <>
                    <span>Full Name: </span>
                    <input
                        type="text"
                        value={credentials.fullName}
                        onChange={e => onCredentialsChange({ fullName: e.target.value })}
                    />
                    {fullNameError && <div className="error-message">Full name is required.</div>}
                </>}
                <span>Email: </span>
                <input
                    type="text"
                    value={credentials.email}
                    onChange={e => onCredentialsChange({ email: e.target.value })}
                />
                {(credentials.fullName !== undefined && emailError) && (<div className="error-message">Enter a valid email address.</div>)}
                <span>Password: </span>
                <input
                    type="password"
                    value={credentials.password}
                    onChange={e => onCredentialsChange({ password: e.target.value })}
                />
                {(credentials.fullName !== undefined && passwordError) && <div className="error-message">Password must be at least 8 characters, with a capital letter, small letter, and a number.</div>}
            <div className={styles["buttons-section"]}>
                {credentials.fullName !== undefined ? <button
                    className="blue"
                    onClick={() => authUser(credentials.email, credentials.password, credentials.fullName)}
                    disabled={fullNameError || emailError || passwordError}>REGISTER</button> :
                <button
                    className="blue"
                    onClick={() => authUser(credentials.email, credentials.password)}
                    disabled={emailError || !credentials.password.trim()}>LOGIN</button>
                }
                <button onClick={closePopup}>CANCEL</button>
            </div>
        </div>
    </>);
}