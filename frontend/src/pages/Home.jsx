import Spinner from '../components/Spinner'
import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { AiOutlineEdit } from 'react-icons/ai'
import { BsInfoCircle } from 'react-icons/bs'
import { MdOutlineAddBox, MdOutlineDelete } from 'react-icons/md'

const Home = () => {
    const [books, setBooks] = useState([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        setLoading(true)

        axios.get(`${import.meta.env.VITE_API_URL}`)
            .then((res) => {
                console.log(res.data.books)
                setBooks(res.data.books)
                setLoading(false)
            })
            .catch((err) => {
                console.log(err)
                setLoading(false)
            })
    }, [])

    return (
        <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-8">

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8">

                    <div>
                        <div className="flex items-center gap-3">
                            <div className="bg-sky-100 text-sky-600 p-3 rounded-xl">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={1.8}
                                    stroke="currentColor"
                                    className="w-7 h-7"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M12 7v14m0-14C10.5 5.8 8.5 5 5.5 5H3v14h3c2 0 4 .8 6 2m0-14c1.5-1.2 3.5-2 6.5-2H21v14h-3c-2 0-4 .8-6 2"
                                    />
                                </svg>
                            </div>

                            <div>
                                <h1 className="text-3xl font-bold text-slate-800">
                                    My Library
                                </h1>
                                <p className="text-sm text-slate-500 mt-1">
                                    Manage and organize your book collection.
                                </p>
                            </div>
                        </div>
                    </div>

                    <Link
                        to="/create"
                        className="inline-flex items-center justify-center gap-2
                        bg-sky-500 hover:bg-sky-600 text-white font-semibold
                        px-5 py-3 rounded-xl shadow-sm hover:shadow-md
                        transition-all duration-200 active:scale-95"
                    >
                        <MdOutlineAddBox className="text-xl" />
                        Add Book
                    </Link>

                </div>

                {/* Book Count */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">

                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                        <p className="text-sm font-medium text-slate-500">
                            Total Books
                        </p>

                        <div className="flex items-center justify-between mt-3">
                            <h2 className="text-3xl font-bold text-slate-800">
                                {books.length}
                            </h2>
                        </div>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                        <p className="text-sm font-medium text-slate-500">
                            Collection Status
                        </p>

                        <div className="flex items-center gap-2 mt-4">
                            <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                            <span className="text-sm font-semibold text-slate-700">
                                {loading ? 'Loading...' : 'Up to date'}
                            </span>
                        </div>
                    </div>

                </div>

                {/* Book Table */}
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

                    <div className="px-6 py-5 border-b border-slate-100">
                        <h2 className="text-lg font-semibold text-slate-800">
                            Book Collection
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            View and manage all your saved books.
                        </p>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-16">
                            <Spinner />
                        </div>
                    ) : books.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-16 px-4">
                            <div className="bg-slate-100 p-5 rounded-full mb-4">
                                <MdOutlineAddBox className="text-4xl text-slate-400" />
                            </div>

                            <h3 className="text-lg font-semibold text-slate-700">
                                No books found
                            </h3>

                            <p className="text-sm text-slate-500 mt-2 text-center">
                                Your library is empty. Start by adding your first book.
                            </p>

                            <Link
                                to="/create"
                                className="mt-5 text-sky-600 hover:text-sky-700 font-semibold text-sm"
                            >
                                + Add your first book
                            </Link>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">

                            <table className="w-full text-left border-collapse">

                                <thead>
                                    <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                                        <th className="px-6 py-4 font-semibold">No.</th>
                                        <th className="px-6 py-4 font-semibold">Book Title</th>
                                        <th className="px-6 py-4 font-semibold">Author</th>
                                        <th className="px-6 py-4 font-semibold max-md:hidden">
                                            Publish Year
                                        </th>
                                        <th className="px-6 py-4 font-semibold text-center">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100">

                                    {books.map((book, index) => (
                                        <tr
                                            key={book._id}
                                            className="hover:bg-slate-50 transition-colors duration-150"
                                        >
                                            <td className="px-6 py-5 text-sm text-slate-400 font-medium">
                                                {String(index + 1).padStart(2, '0')}
                                            </td>

                                            <td className="px-6 py-5">
                                                <span className="font-semibold text-slate-800">
                                                    {book.title}
                                                </span>
                                            </td>

                                            <td className="px-6 py-5 text-sm text-slate-600">
                                                {book.author}
                                            </td>

                                            <td className="px-6 py-5 text-sm text-slate-600 max-md:hidden">
                                                {book.publishYear}
                                            </td>

                                            <td className="px-6 py-5">
                                                <div className="flex justify-center items-center gap-2">

                                                    <Link
                                                        to={`/show/${book._id}`}
                                                        title="View Book"
                                                        className="p-2 rounded-lg bg-sky-50 text-sky-600
                                                        hover:bg-sky-100 transition-colors"
                                                    >
                                                        <BsInfoCircle className="text-lg" />
                                                    </Link>

                                                    <Link
                                                        to={`/edit/${book._id}`}
                                                        title="Edit Book"
                                                        className="p-2 rounded-lg bg-green-50 text-green-600
                                                        hover:bg-green-100 transition-colors"
                                                    >
                                                        <AiOutlineEdit className="text-lg" />
                                                    </Link>

                                                    <Link
                                                        to={`/delete/${book._id}`}
                                                        title="Delete Book"
                                                        className="p-2 rounded-lg bg-red-50 text-red-600
                                                        hover:bg-red-100 transition-colors"
                                                    >
                                                        <MdOutlineDelete className="text-lg" />
                                                    </Link>

                                                </div>
                                            </td>
                                        </tr>
                                    ))}

                                </tbody>

                            </table>

                        </div>
                    )}

                    {/* Table Footer */}
                    {!loading && books.length > 0 && (
                        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100">
                            <p className="text-xs text-slate-500">
                                Showing <span className="font-semibold text-slate-700">{books.length}</span> books in your collection
                            </p>
                        </div>
                    )}

                </div>

                {/* Footer */}
                <p className="text-center text-xs text-slate-400 mt-8">
                    Keep your library organized, one book at a time.
                </p>

            </div>
        </div>
    )
}

export default Home