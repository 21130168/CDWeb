import React from "react";
import { t } from "i18next";

const Paginations = ({ currentPage, totalPages, onPageChange }) => (
    <div className="d-flex justify-content-center mt-4">
        <nav aria-label="Page navigation">
            <ul className="pagination">
                {/* Previous */}
                <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                    <button className="page-link"
                            onClick={() => onPageChange(currentPage - 1)}>
                        {t("previous")}
                    </button>
                </li>

                {/* Số trang */}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <li key={page}
                        className={`page-item ${currentPage === page ? "active" : ""}`}>
                        <button className="page-link" onClick={() => onPageChange(page)}>
                            {page}
                        </button>
                    </li>
                ))}

                {/* Next */}
                <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                    <button className="page-link"
                            onClick={() => onPageChange(currentPage + 1)}>
                        {t("next")}
                    </button>
                </li>
            </ul>
        </nav>
    </div>
);

export default Paginations;

