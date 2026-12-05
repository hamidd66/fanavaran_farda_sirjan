import { FiChevronsLeft, FiChevronsRight, FiRotateCcw } from "react-icons/fi"
import { Button, ButtonGroup } from "react-bootstrap";

import { FormChangeHandler } from "utils/form";
import { formatNumber } from "utils/number";
import FormInput from "components/forms/FormInput"
import "./tableFilters.css"

// filters = [{ name: "", label: "", type: "text / select", options: [], placeholder }]

function TableFilters({ filters = [], filterForm, setFilterForm, initialFilterForm }) {
    const filterChangeHandler = FormChangeHandler(setFilterForm);

    return (
        <div className="admin-table-container p-2 p-sm-3 p-md-4 px-lg-5">
            <div className="admin-filters-bar m-0 d-flex flex-wrap">
                {filters.map(filter => {
                    if (filter.name === "page") return (
                        <div key={filter.name} style={{ flex: "100%" }}>
                            <ButtonGroup className="mx-auto d-flex" style={{ maxWidth: "200px" }} size="sm">
                                <Button variant="outline-dark" onClick={() => setFilterForm(prev => ({ ...prev, page: filterForm.page + 1 }))} className="rounded-start-0 rounded-end-3 border-start-0">
                                    <FiChevronsRight />
                                </Button>
                                <span className="h-100 border border-1 border-dark px-4 lh-lg">{formatNumber(filterForm.page, { locale: 'fa-IR' })}</span>
                                <Button variant="outline-dark" onClick={() => setFilterForm(prev => ({ ...prev, page: prev.page > 1 ? prev.page - 1 : 1 }))} className="rounded-end-0 rounded-start-3 border-end-0">
                                    <FiChevronsLeft />
                                </Button>
                            </ButtonGroup>
                        </div>
                    )
                    return (
                        <FormInput
                            key={filter.name}
                            label={filter.label}
                            name={filter.name}
                            type={filter.type}
                            value={filterForm[filter.name]}
                            placeholder={filter.placeholder}
                            list={filter.options}
                            changeHandler={filterChangeHandler}
                        />
                    )
                })}
            </div>
            <div className="d-flex gap-2 w-100 justify-content-sm-end flex-wrap my-2 justify-content-center">
                <button
                    type="button"
                    className="btn-action-base reset-filters-btn-full flex-grow-1"
                    onClick={() => setFilterForm(initialFilterForm)}
                >
                    <FiRotateCcw className="reset-icon" />
                    <span>بازنشانی فیلتر ها</span>
                </button>
            </div>
        </div>
    )
}

export default TableFilters