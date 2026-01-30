import ReactPaginate from 'react-paginate';
import './Paginate.css';
import { IoIosArrowBack as ArrowLeft} from "react-icons/io";
import { IoIosArrowForward as ArrowRight} from "react-icons/io";
function Paginate({ totalItems, itemsPerPage, onPageChange,forcePage }) {
    const pageCount = Math.ceil(totalItems / itemsPerPage);
    return (
        <ReactPaginate
            previousLabel={<ArrowLeft/>}
            nextLabel={<ArrowRight/>}
            breakLabel={'...'}
            pageCount={pageCount}
            marginPagesDisplayed={2}
            pageRangeDisplayed={5}
            forcePage={forcePage?forcePage-1:null}
            onPageChange={(e) => onPageChange(e.selected + 1)}
            containerClassName={'pagination-container'}
            activeClassName={'pagination-active-btn'}
            disabledClassName={'pagination-disabled'}
            previousClassName={'pagination-prev-btn'}
            nextClassName={'pagination-next-btn'}
        />
  )
}

export default Paginate