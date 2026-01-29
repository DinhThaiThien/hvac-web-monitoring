
const TableWrapper = ({children}) => {
  return (
    <div className="table-container-primary">
        <div className="table-scroll">
            {children}
        </div>
    </div>
  )
}

export default TableWrapper