import styles from './Pagination.module.css';

interface PaginationProps {
    totalPages: number;
    pageNumber: number;
    handlePageChange: (page: number) => void;
    pageSize: number;
    handlePageSizeChange: (size: string) => void;
}

export const Pagination = ({ totalPages, pageNumber, handlePageChange, pageSize, handlePageSizeChange }: PaginationProps) => {
    return (<>
        <div className={styles["pagination-container"]}>
        {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
            <button
                key={page}
                className={page === pageNumber ? styles["active"] : ""}
                onClick={() => handlePageChange(page)}
                disabled={page === pageNumber}
            >{page}</button>
        ))}
            <select
                value={pageSize}
                onChange={(e) => handlePageSizeChange(e.target.value)}
            >
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
            </select>
        </div>
    </>);
}