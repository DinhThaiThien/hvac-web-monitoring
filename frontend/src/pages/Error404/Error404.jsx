import { Link } from "react-router-dom";

const Error404 = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
        <div className="text-center max-w-md">
            <h1 className="text-9xl font-extrabold text-slate-700">404</h1>

            <h2 className="mt-4 text-2xl font-semibold text-white">
                Trang không tồn tại
            </h2>

            <p className="mt-2 text-slate-400">
                Trang bạn đang tìm có thể đã bị xoá hoặc không còn khả dụng.
            </p>
            <Link
                to="/"
                className="
                    inline-block mt-6 rounded-lg bg-green-500 px-6 py-3
                    text-white font-medium hover:bg-green-600 transition
                "
            >
                Quay về trang chủ
            </Link>
        </div>
    </div>
  )
}

export default Error404