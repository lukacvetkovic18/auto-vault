import { useEffect, useState } from "react";
import type { User, VehicleMake, VehicleModel } from "../utils/models";
import { getAllMakes } from "../services/vehicleMakeService";
import { useNavigate } from "react-router";
import { getCurrentUser, login, register } from "../services/userService";
import { Header } from "../components/Header/Header";
import { Pagination } from "../components/Pagination/Pagination";
import { DeletePopup } from "../components/Popup/DeletePopup";
import { AuthPopup } from "../components/Popup/AuthPopup";
import { createModel, deleteModel, getAllModels, updateModel } from "../services/vehicleModelService";
import { ModelsSidebar } from "../components/Sidebar/ModelsSidebar";
import { ModelItem } from "../components/Item/ModelItem";
import { EditModelPopup } from "../components/Popup/EditModelPopup";
import { ViewModelPopup } from "../components/Popup/ViewModelPopup";

export const VehicleModels = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState<User | null>(null);
    const [credentials, setCredentials] = useState<{
        fullName?: string, email: string, password: string
    }>({email: "", password: ""});
    const [models, setModels] = useState<VehicleModel[]>([]);
    const [makes, setMakes] = useState<VehicleMake[]>([]);
    const [tempModel, setTempModel] = useState<VehicleModel & { makeName: string } | null>(null);
    const [openedModel, setOpenedModel] = useState<VehicleModel | null>(null);
    const [isMakeSearchFocused, setIsMakeSearchFocused] = useState<boolean>(false);
    const [popupState, setPopupState] = useState<"login" | "register" | "view" | "add" | "edit" | "delete" | null>(null);
    const [searchNameText, setSearchNameText] = useState<string>("");
    const [searchMakeText, setSearchMakeText] = useState<string>("");
    const [filterByMakeIds, setFilterByMakeIds] = useState<number[]>([]);
    const [filterByFirstYear, setFilterByFirstYear] = useState<number | undefined>(undefined);
    const [filterByLastYear, setFilterByLastYear] = useState<number | undefined>(undefined);
    const [sortBy, setSortBy] = useState<"name" | "abrv" | "productionStartYear">("name");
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
        loadModels();
        loadMakes();
    }, []);

    useEffect(() => {
        loadModels();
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

    const loadModels = () => {
        getAllModels(pageNumber, pageSize, sortBy ? sortBy : "name", sortOrder, searchNameText, filterByMakeIds, filterByFirstYear, filterByLastYear).then(res => {
            setModels(res.data.items);
            setPageNumber(res.data.pageNumber);
            setPageSize(res.data.pageSize);
            setTotalPages(res.data.totalPages);
        });
    }

    const loadMakes = () => {
        getAllMakes().then(res => { 
            setMakes(res.data.items);
        });
    }

    const handleSortByChange = (column: "name" | "abrv" | "productionStartYear") => {
        setSortBy(column);
    };

    const handleSortOrderChange = (order: "asc" | "desc") => {
        setSortOrder(order);
    };

    const handleSearchNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchNameText(e.target.value);
    };

    const handleSearchMakeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchMakeText(e.target.value);
    };

    const handleMakeSearchFocusChange = (isFocused: boolean) => {
        setIsMakeSearchFocused(isFocused);
    };

    const handleFilterByFirstYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setFilterByFirstYear(value === "" ? undefined : parseInt(value, 10));
    };

    const handleFilterByLastYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setFilterByLastYear(value === "" ? undefined : parseInt(value, 10));
    };

    const removeMakeFromFilter = (makeId: number) => {
        setFilterByMakeIds(filterByMakeIds.filter(id => id !== makeId));
    };

    const addMakeToFilter = (makeId: number) => {
        if (!filterByMakeIds.includes(makeId)) {
        setFilterByMakeIds([...filterByMakeIds, makeId]);
        }
    };

    const handlePageChange = (page: number) => {
        setPageNumber(page);
    };

    const handlePageSizeChange = (size: string) => {
        setPageSize(parseInt(size));
    };

    const handlePopupClick = (state: "login" | "register" | "view" | "add" | "edit" | "delete", model?: VehicleMake | VehicleModel) => {
        setPopupState(state);
        switch (state) {
            case "login":
                setCredentials({email: "", password: ""});
                break;
            case "register":
                setCredentials({fullName: "", email: "", password: ""});
                break;
            case "view":
                setOpenedModel(model as VehicleModel);
                break;
            case "add":
                setTempModel({
                    id: 0,
                    makeId: 0,
                    name: "",
                    abrv: "",
                    productionStartYear: 0,
                    makeName: ""
                });
                break;
            case "edit":
                setTempModel({...model as VehicleModel, makeName: (model as VehicleModel).make!.name});
                setOpenedModel(model as VehicleModel);
                break;
            case "delete":
                setOpenedModel(model as VehicleModel);
                break;
            default:
                break;
        }
    };

    const onTempModelChange = (changes: Partial<VehicleModel>) => {
        setTempModel(prev => ({ ...prev!, ...changes }));
    };

    const onCredentialsChange = (changes: Partial<{ fullName?: string; email: string; password: string; }>) => {
        setCredentials(prev => ({ ...prev!, ...changes }));
    };

    const closePopup = () => {
        setPopupState(null);
        setOpenedModel(null);
        setTempModel(null);
    };

    const addModel = () => {
        createModel({
            makeId: tempModel!.makeId,
            name: tempModel!.name,
            abrv: tempModel!.abrv,
            productionStartYear: tempModel!.productionStartYear,
        }).then(() => {
            if(pageNumber === 1) {
                loadModels();
            } else {
                setPageNumber(1);
            }
            closePopup();
        });
    };

    const canEditModel = (model: VehicleModel) => {
        return (
            !!tempModel &&
            (
                tempModel.makeId !== model.makeId ||
                tempModel.name !== model.name ||
                tempModel.abrv !== model.abrv ||
                tempModel.productionStartYear !== model.productionStartYear
            )
        );
    };

    const editModel = (model?: VehicleModel) => {
        if (!model) return;
        if (!canEditModel(model)) return;

        updateModel(model.id, {
            makeId: tempModel!.makeId,
            name: tempModel!.name,
            abrv: tempModel!.abrv,
            productionStartYear: tempModel!.productionStartYear,
        }).then(() => {
            if(pageNumber === 1) {
                loadModels();
            } else {
                setPageNumber(1);
            }
            closePopup();
        });
    };

    const removeModel = () => {
        if (!openedModel) return;

        deleteModel(openedModel.id).then(() => {
            if(pageNumber === 1) {
                loadModels();
            } else {
                setPageNumber(1);
            }
            closePopup();
        });
    };

    return (<>
        <div className="page-container">
            <Header
                activePage={"models"}
                user={user}
                navigate={navigateToPage}
                handlePopupClick={handlePopupClick}
                logout={logoutUser}
            />
            <ModelsSidebar
                makes={makes}
                loadModels={loadModels}
                searchNameText={searchNameText}
                handleSearchNameChange={handleSearchNameChange}
                searchMakeText={searchMakeText}
                handleSearchMakeChange={handleSearchMakeChange}
                isMakeSearchFocused={isMakeSearchFocused}
                handleMakeSearchFocusChange={handleMakeSearchFocusChange}
                filterByFirstYear={filterByFirstYear}
                handleFilterByFirstYearChange={handleFilterByFirstYearChange}
                filterByLastYear={filterByLastYear}
                handleFilterByLastYearChange={handleFilterByLastYearChange}
                filterByMakeIds={filterByMakeIds}
                removeMakeFromFilter={removeMakeFromFilter}
                addMakeToFilter={addMakeToFilter}
                sortBy={sortBy}
                handleSortByChange={handleSortByChange}
                sortOrder={sortOrder}
                handleSortOrderChange={handleSortOrderChange}
            />
            <div className="items-container">
                <div className="items-header makes">
                    <span>NAME</span>
                    <span>MODEL</span>
                    <span>PRODUCTION START</span>
                    <div>{user && <button className="green" onClick={() => handlePopupClick("add")}>ADD</button>}</div>
                </div>
            {
                models && models.map(model => {
                    return <>
                        <ModelItem
                            key={model.id}
                            user={user}
                            model={model}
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
                {(popupState === "view" && openedModel) && (<ViewModelPopup
                    model={openedModel}
                    closePopup={closePopup}
                />)}
                {(popupState === "add" && tempModel) && (<EditModelPopup
                    makes={makes}
                    modelTemp={tempModel}
                    onTempModelChange={onTempModelChange}
                    saveModel={addModel}
                    closePopup={closePopup}
                />)}
                {(popupState === "edit" && tempModel && openedModel) && (<EditModelPopup
                    makes={makes}
                    model={openedModel}
                    modelTemp={tempModel}
                    onTempModelChange={onTempModelChange}
                    saveModel={editModel}
                    canSaveModel={canEditModel}
                    closePopup={closePopup}
                />)}
                {(popupState === "delete" && openedModel) && (<DeletePopup
                    item={openedModel}
                    removeItem={removeModel}
                    closePopup={closePopup}
                />)}
            </div>
        )}
    </>);
}