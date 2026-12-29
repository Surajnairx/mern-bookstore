import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import BackButton from '../components/BackButton'
import Spinner from '../components/Spinner'

const CreateBook = () => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [publishYear, setPublishYear] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const navigate = useNavigate()

  const handleSaveBook = () => {
    const data = {
      title,
      author,
      publishYear
    }

    setIsLoading(true)

    axios.post(`${import.meta.env.VITE_API_URL}`, data)
      .then((response) => {
        console.log(response.data)
        setIsLoading(false)
        navigate('/')
      })
      .catch((error) => {
        console.error(error)
        setIsLoading(false)
      })
  }

  return (
    <div className=" bg-slate-50 px-4 py-8 sm:px-8">

      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="mb-8">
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
                Create Book
              </h1>
              <p className="text-slate-500 text-sm mt-1">
                Add a new book to your library.
              </p>
            </div>
          </div>
        </div>

        {/* Form Card */}
        {isLoading ? (
          <div className="flex justify-center bg-white rounded-2xl shadow-sm border border-slate-200 p-12">
            <Spinner />
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">

            {/* Card Header */}
            <div className="px-6 py-5 sm:px-8 border-b border-slate-100">
              <h2 className="text-lg font-semibold text-slate-800">
                Book Information
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Enter the details of your book below.
              </p>
            </div>

            {/* Form Fields */}
            <div className="p-6 sm:p-8 space-y-6">

              {/* Title */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700">
                  Book Title
                </label>
                <input
                  type="text"
                  placeholder="Enter book title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-4 py-3
                  text-slate-800 placeholder-slate-400 outline-none
                  focus:border-sky-500 focus:ring-4 focus:ring-sky-100
                  transition-all duration-200"
                />
              </div>

              {/* Author */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700">
                  Author
                </label>
                <input
                  type="text"
                  placeholder="Enter author name"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-4 py-3
                  text-slate-800 placeholder-slate-400 outline-none
                  focus:border-sky-500 focus:ring-4 focus:ring-sky-100
                  transition-all duration-200"
                />
              </div>

              {/* Publish Year */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700">
                  Publish Year
                </label>
                <input
                  type="number"
                  placeholder="e.g. 2026"
                  value={publishYear}
                  onChange={(e) => setPublishYear(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-4 py-3
                  text-slate-800 placeholder-slate-400 outline-none
                  focus:border-sky-500 focus:ring-4 focus:ring-sky-100
                  transition-all duration-200"
                />
              </div>

            </div>

            {/* Footer */}
            <div className="px-6 py-5 sm:px-8 bg-slate-50 border-t border-slate-100">
              <button
                onClick={handleSaveBook}
                className="w-full sm:w-auto bg-sky-500 hover:bg-sky-600
                active:scale-95 text-white font-semibold py-3 px-8 rounded-xl
                shadow-sm hover:shadow-md transition-all duration-200"
              >
                Save Book
              </button>
            </div>

          </div>
        )}

        {/* Footer Note */}
        <p className="text-center text-xs text-slate-400 mt-6">
          Keep your library organized, one book at a time.
        </p>

      </div>
    </div>
  )
}

export default CreateBook