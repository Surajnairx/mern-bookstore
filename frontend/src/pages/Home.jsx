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
        axios.get('http://localhost:3000/books')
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
        <div className="p-4 ">
            <div className="">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-2xl font-bold">Book List</h1>
                    <Link to="/create" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 flex items-center">
                        <MdOutlineAddBox className="mr-2" />
                        Add Book
                    </Link>
                </div>
                {loading ? (
                    <Spinner />
                ) : (
                    <table className="w-full border-separate border-spacing-2">
                        <thead>
                            <tr>
                                <th className="border border-slate-600 rounded-md">No.</th>
                                <th className="border border-slate-600 rounded-md">Title</th>
                                <th className="border border-slate-600 rounded-md">Author</th>
                                <th className="border border-slate-600 rounded-md max-md:hidden">Publish Year</th>
                                <th className="border border-slate-600 rounded-md">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {books.map((book,index) => (
                                <tr key={book._id}>
                                    <td className="border border-slate-600 rounded-md text-center">{index + 1}</td>
                                    <td className="border border-slate-600 rounded-md text-center">{book.title}</td>
                                    <td className="border border-slate-600 rounded-md text-center max-md:hidden">{book.author}</td>
                                    <td className="border border-slate-600 rounded-md max-md:hidden text-center max-md:hidden">{book.publishYear}</td>
                                    <td className="border border-slate-600 rounded-md">
                                        <div className="flex justify-center gap-x-4">
                                            <Link to={`/show/${book._id}`} className="text-blue-500 hover:text-blue-700 flex items-center">
                                            <BsInfoCircle className="mr-1" />
                                            Show
                                        </Link>
                                        <Link to={`/edit/${book._id}`} className="text-green-500 hover:text-green-700 flex items-center">
                                            <AiOutlineEdit className="mr-1" />
                                            Edit
                                        </Link>
                                        <Link to={`/delete/${book._id}`} className="text-red-500 hover:text-red-700 flex items-center">
                                            <MdOutlineDelete className="mr-1" />
                                            Delete
                                        </Link>
                                        </div>
                                        
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    )
}

export default Home