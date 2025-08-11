import type { VehicleMake } from '../utils/models';
import styles from './Sidebar.module.css';

interface ModelsSidebarProps {
    makes: VehicleMake[];
    loadModels: () => void;
    searchNameText: string;
    handleSearchNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    searchMakeText: string;
    handleSearchMakeChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    isMakeSearchFocused: boolean;
    handleMakeSearchFocusChange: (isFocused: boolean) => void;
    filterByFirstYear: number | undefined;
    handleFilterByFirstYearChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    filterByLastYear: number | undefined;
    handleFilterByLastYearChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    filterByMakeIds: number[];
    removeMakeFromFilter: (makeId: number) => void;
    addMakeToFilter: (makeId: number) => void;
    sortBy: "name" | "abrv" | "productionStartYear";
    handleSortByChange: (column: "name" | "abrv" | "productionStartYear") => void;
    sortOrder: "asc" | "desc";
    handleSortOrderChange: (order: "asc" | "desc") => void;
}

export const ModelsSidebar = ({
    makes,
    loadModels,
    searchNameText,
    handleSearchNameChange,
    searchMakeText,
    handleSearchMakeChange,
    isMakeSearchFocused,
    handleMakeSearchFocusChange,
    filterByFirstYear,
    handleFilterByFirstYearChange,
    filterByLastYear,
    handleFilterByLastYearChange,
    filterByMakeIds,
    removeMakeFromFilter,
    addMakeToFilter,
    sortBy,
    handleSortByChange,
    sortOrder,
    handleSortOrderChange
}: ModelsSidebarProps) => {
    const filteredMakes = makes.filter(make => 
        !filterByMakeIds.includes(make.id) && 
        make.name.toLowerCase().includes(searchMakeText.toLowerCase())
    );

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
            <span>Production</span>
            <div className={styles["year-input-group"]}>
                <div className={styles["input-group"]}>
                    <span>From:</span>
                    <input
                        type="text"
                        value={filterByFirstYear}
                        onChange={handleFilterByFirstYearChange}
                    />
                </div>
                <div className={styles["input-group"]}>
                    <span>To:</span>
                    <input
                        type="text"
                        value={filterByLastYear}
                        onChange={handleFilterByLastYearChange}
                    />
                </div>
            </div>
            <div className={styles["input-group"]}>
                <span>Makes:</span>
                <input
                    type="text"
                    placeholder="Search Makes"
                    value={searchMakeText}
                    onChange={handleSearchMakeChange}
                    onFocus={() => handleMakeSearchFocusChange(true)}
                    onBlur={() => {
                        // small delay to allow click on dropdown items
                        setTimeout(() => handleMakeSearchFocusChange(false), 150);
                    }}
                />
                <div>
                    {isMakeSearchFocused && filteredMakes.length > 0 && (
                        <ul>
                            {filteredMakes.slice(0, 10).map(make => (
                                <li
                                    key={make.id}
                                    onMouseDown={e => {
                                        e.preventDefault();
                                        addMakeToFilter(make.id);
                                    }}
                                >
                                    {make.name}
                                </li>
                            ))}
                        </ul>
                    )}
                    {filterByMakeIds.map(makeId => {
                        const make = makes.find(m => m.id === makeId);
                        if (!make) return null;
                        return <>
                            <div key={makeId} className={styles["selected-make"]}>
                                <span>{make.name}</span>
                                <button onClick={() => removeMakeFromFilter(makeId)}>&times;</button>
                            </div>
                        </>})
                    }
                </div>
            </div>
            <span className={styles["group-title"]}>SORT</span>
            <div className={styles["input-group"]}>
                <span>Sort By:</span>
                <select
                    value={sortBy}
                    onChange={(e) => handleSortByChange(e.target.value as "name" | "abrv" | "productionStartYear")}
                >
                    <option value="name">Name</option>
                    <option value="abrv">Abbreviation</option>
                    <option value="productionStartYear">Production Start</option>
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
            <button className='blue' onClick={loadModels}>APPLY</button>
        </div>
    </>);
}