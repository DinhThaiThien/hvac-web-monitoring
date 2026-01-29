import TableWrapper from '../../components/ui/TableWrapper/TableWrapper';
import DateNavigator from '../../components/ui/Datepicker/DateNavigator';

const data = [
    { id: 1, sensor: "Nhiệt độ", value: "25°C", status: "Hoạt động" },
    { id: 2, sensor: "Độ ẩm", value: "60%", status: "Hoạt động" },
    { id: 3, sensor: "CO2", value: "450ppm", status: "Cảnh báo" },
];
const Statistics = () => {
    return (
        <div className="flex gap-5">
            <div className="flex-1 bg-(--fill-primary) rounded-2xl border border-(--border-primary)">
                <div className='p-4 border-b border-(--border-primary) flex justify-center items-center'>
                    Data table
                </div>
                <div className='w-full p-4'>
                    <TableWrapper>
                        <table>
                            <thead>
                                <tr>
                                <th>ID</th>
                                <th>Tên cảm biến</th>
                                <th>Giá trị</th>
                                <th>Trạng thái</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.id}</td>
                                    <td>{item.sensor}</td>
                                    <td>{item.value}</td>
                                    <td>{item.status}</td>
                                </tr>
                                ))}
                            </tbody>
                            </table>
                    </TableWrapper>
                </div>
            </div>
            <div className="w-100 bg-(--fill-primary) rounded-2xl border border-(--border-primary) p-4 flex flex-col items-center gap-3">
                <DateNavigator/>
                <div className='flex flex-col gap-2'>
                    <p className='text-sm'>*Export data in the current date to csv file format</p>
                    <button className='w-full px-4 py-2.5 bg-(--color-primary) rounded-xl text-white'>
                        Export table
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Statistics