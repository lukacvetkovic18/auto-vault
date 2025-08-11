import { useEffect, useState } from "react";
import type { User, VehicleMake, VehicleModel } from "../utils/models";
import { createMake, deleteMake, getAllMakes, updateMake } from "../services/vehicleMakeService";
import { useNavigate } from "react-router";
import { getCurrentUser, login, register } from "../services/userService";
import { Header } from "../components/Header/Header";
import { MakesSidebar } from "../components/Sidebar/MakesSidebar";
import { MakeItem } from "../components/Item/MakeItem";
import { Pagination } from "../components/Pagination/Pagination";
import { EditMakePopup } from "../components/Popup/EditMakePopup";
import { ViewMakePopup } from "../components/Popup/ViewMakePopup";
import { DeletePopup } from "../components/Popup/DeletePopup";
import { AuthPopup } from "../components/Popup/AuthPopup";

export const VehicleMakes = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState<User | null>(null);
    const [credentials, setCredentials] = useState<{
        fullName?: string, email: string, password: string
    }>({email: "", password: ""});
    const [makes, setMakes] = useState<VehicleMake[]>([]);
    const [tempMake, setTempMake] = useState<VehicleMake | null>(null);
    const [openedMake, setOpenedMake] = useState<VehicleMake | null>(null);
    const [popupState, setPopupState] = useState<"login" | "register" | "view" | "add" | "edit" | "delete" | null>(null);
    const [searchNameText, setSearchNameText] = useState<string>("");
    const [searchCountryText, setSearchCountryText] = useState<string>("");
    const [sortBy, setSortBy] = useState<"name" | "abrv" | "country">("name");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
    const [pageNumber, setPageNumber] = useState<number>(1);
    const [pageSize, setPageSize] = useState<number>(10);
    const [totalPages, setTotalPages] = useState<number>(0);
    
    useEffect(() => {
        if(typeof localStorage !== 'undefined' && !localStorage.getItem('token')) {
            setUser(null);
        } else {
            loadUser();
        }
        loadMakes();
    }, []);

    useEffect(() => {
        loadMakes();
    }, [pageNumber, pageSize]);

    const navigateToPage = (url: string) => {
        navigate(url);
    }

    const loginUser = (email: string, password: string) => {
        login({ email, password }).then(res => {
            localStorage.setItem('token', res.data.token);
            loadUser();
            setCredentials({email: "", password: ""});
            closePopup();
        }).catch(err => {
            console.log(err);
            setUser(null);
        })
    }

    const registerUser = (email: string, password: string, fullName?: string) => {
        if (!fullName) return;
        register({ fullName, email, password }).then(res => {
            localStorage.setItem('token', res.data.token);
            loadUser();
            setCredentials({email: "", password: ""});
            closePopup();
        }).catch(err => {
            console.log(err);
            setUser(null);
        })
    }

    const logoutUser = () => {
        setUser(null);
        localStorage.removeItem('token');
    }

    const loadUser = () => {
        getCurrentUser().then(res => {
            setUser(res.data);
        }).catch(err => {
            console.log(err);
            setUser(null);
            localStorage.removeItem('token');
        })
    }

    const loadMakes = () => {
        getAllMakes(pageNumber, pageSize, sortBy ? sortBy : "name", sortOrder, searchNameText, searchCountryText).then(res => {
            setMakes(res.data.items);
            setPageNumber(res.data.pageNumber);
            setPageSize(res.data.pageSize);
            setTotalPages(res.data.totalPages);
        });
    }

    const handleSortByChange = (column: "name" | "abrv" | "country") => {
        setSortBy(column);
    };

    const handleSortOrderChange = (order: "asc" | "desc") => {
        setSortOrder(order);
    };

    const handleSearchNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchNameText(e.target.value);
    };

    const handleSearchCountryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchCountryText(e.target.value);
    };

    const handlePageChange = (page: number) => {
        setPageNumber(page);
    };

    const handlePageSizeChange = (size: string) => {
        setPageSize(parseInt(size));
    };

    const handlePopupClick = (state: "login" | "register" | "view" | "add" | "edit" | "delete", make?: VehicleMake | VehicleModel) => {
        setPopupState(state);
        switch (state) {
            case "login":
                setCredentials({email: "", password: ""});
                break;
            case "register":
                setCredentials({fullName: "", email: "", password: ""});
                break;
            case "view":
                setOpenedMake(make as VehicleMake);
                break;
            case "add":
                setTempMake({
                    id: 0,
                    name: "",
                    abrv: "",
                    country: ""
                });
                break;
            case "edit":
                setTempMake(make as VehicleMake);
                setOpenedMake(make as VehicleMake);
                break;
            case "delete":
                setOpenedMake(make as VehicleMake);
                break;
            default:
                break;
        }
    };

    const onTempMakeChange = (changes: Partial<VehicleMake>) => {
        setTempMake(prev => ({ ...prev!, ...changes }));
    };

    const onCredentialsChange = (changes: Partial<{ fullName?: string; email: string; password: string; }>) => {
        setCredentials(prev => ({ ...prev!, ...changes }));
    };

    const closePopup = () => {
        setPopupState(null);
        setOpenedMake(null);
        setTempMake(null);
    };

    const addMake = () => {
        createMake({
            name: tempMake!.name,
            abrv: tempMake!.abrv,
            country: tempMake!.country,
        }).then(() => {
            if(pageNumber === 1) {
                loadMakes();
            } else {
                setPageNumber(1);
            }
            closePopup();
        });
    };

    const canEditMake = (make: VehicleMake) => {
        return (
            !!tempMake &&
            (
                tempMake.name !== make.name ||
                tempMake.abrv !== make.abrv ||
                tempMake.country !== make.country
            )
        );
    };

    const editMake = (make?: VehicleMake) => {
        if (!make) return;
        if (!canEditMake(make)) return;

        updateMake(make.id, {
            name: tempMake!.name,
            abrv: tempMake!.abrv,
            country: tempMake!.country,
        }).then(() => {
            if(pageNumber === 1) {
                loadMakes();
            } else {
                setPageNumber(1);
            }
            closePopup();
        });
    };

    const removeMake = () => {
        if (!openedMake) return;

        deleteMake(openedMake.id).then(() => {
            if(pageNumber === 1) {
                loadMakes();
            } else {
                setPageNumber(1);
            }
            closePopup();
        });
    };

    return (<>
        <div className="page-container">
            <Header
                activePage={"makes"}
                user={user}
                navigate={navigateToPage}
                handlePopupClick={handlePopupClick}
                logout={logoutUser}
            />
            <MakesSidebar
                loadMakes={loadMakes}
                searchNameText={searchNameText}
                handleSearchNameChange={handleSearchNameChange}
                searchCountryText={searchCountryText}
                handleSearchCountryChange={handleSearchCountryChange}
                sortBy={sortBy}
                handleSortByChange={handleSortByChange}
                sortOrder={sortOrder}
                handleSortOrderChange={handleSortOrderChange}
            />
            <div className="items-container">
                <div className="items-header makes">
                    <span>NAME</span>
                    <span>ABBREVIATION</span>
                    <span>COUNTRY</span>
                    <div>{user && <button className="green" onClick={() => handlePopupClick("add")}>ADD</button>}</div>
                </div>
            {
                makes && makes.map(make => {
                    return <>
                        <MakeItem
                            key={make.id}
                            user={user}
                            make={make}
                            handlePopupClick={handlePopupClick}
                        />
                    </>
                })
            }
                <Pagination
                    totalPages={totalPages}
                    pageNumber={pageNumber}
                    handlePageChange={handlePageChange}
                    pageSize={pageSize}
                    handlePageSizeChange={handlePageSizeChange}
                />
            </div>
        </div>
        {popupState && (
            <div className="popup-overlay">
                {popupState === "login" && (<AuthPopup
                    credentials={credentials}
                    onCredentialsChange={onCredentialsChange}
                    authUser={loginUser}
                    closePopup={closePopup}
                />)}
                {popupState === "register" && (<AuthPopup
                    credentials={credentials}
                    onCredentialsChange={onCredentialsChange}
                    authUser={registerUser}
                    closePopup={closePopup}
                />)}
                {(popupState === "view" && openedMake) && (<ViewMakePopup
                    make={openedMake}
                    closePopup={closePopup}
                />)}
                {(popupState === "add" && tempMake) && (<EditMakePopup
                    makeTemp={tempMake}
                    onTempMakeChange={onTempMakeChange}
                    saveMake={addMake}
                    closePopup={closePopup}
                />)}
                {(popupState === "edit" && tempMake && openedMake) && (<EditMakePopup
                    make={openedMake}
                    makeTemp={tempMake}
                    onTempMakeChange={onTempMakeChange}
                    saveMake={editMake}
                    canSaveMake={canEditMake}
                    closePopup={closePopup}
                />)}
                {(popupState === "delete" && openedMake) && (<DeletePopup
                    item={openedMake}
                    removeItem={removeMake}
                    closePopup={closePopup}
                />)}
            </div>
        )}
    </>);
}