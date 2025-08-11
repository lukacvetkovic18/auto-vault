import styles from './Sidebar.module.css';

interface MakesSidebarProps {
    loadMakes: () => void;
    searchNameText: string;
    handleSearchNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    searchCountryText: string;
    handleSearchCountryChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    sortBy: "name" | "abrv" | "country";
    handleSortByChange: (column: "name" | "abrv" | "country") => void;
    sortOrder: "asc" | "desc";
    handleSortOrderChange: (order: "asc" | "desc") => void;
}

export const MakesSidebar = ({ loadMakes, searchNameText, handleSearchNameChange, searchCountryText, handleSearchCountryChange, sortBy, handleSortByChange, sortOrder, handleSortOrderChange }: MakesSidebarProps) => {
    return (<>
        <div className={styles["sidebar-container"]}>
            <span className={styles["group-title"]}>FILTER</span>
            <div className={styles["input-group"]}>
                <span>Name/Abbreviation:</span>
                <input
                    type="text"
                    value={searchNameText}
                    onChange={handleSearchNameChange}
                />
            </div>
            <div className={styles["input-group"]}>
                <span>Country:</span>
                <input
                    type="text"
                    value={searchCountryText}
                    onChange={handleSearchCountryChange}
                />
            </div>
            <span className={styles["group-title"]}>SORT</span>
            <div className={styles["input-group"]}>
                <span>Sort By:</span>
                <select
                    value={sortBy}
                    onChange={(e) => handleSortByChange(e.target.value as "name" | "abrv" | "country")}
                >
                    <option value="name">Name</option>
                    <option value="abrv">Abbreviation</option>
                    <option value="country">Country</option>
                </select>
            </div>
            <div className={styles["input-group"]}>
                <span>Sort Order:</span>
                <select
                    value={sortOrder}
                    onChange={(e) => handleSortOrderChange(e.target.value as "asc" | "desc")}
                >
                    <option value="asc">ASC</option>
                    <option value="desc">DESC</option>
                </select>
            </div>
            <button className='blue' onClick={loadMakes}>APPLY</button>
        </div>
    </>);
}