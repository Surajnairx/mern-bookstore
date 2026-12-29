import { useState } from 'react'
import BackButton from '../components/BackButton'
import Spinner from '../components/Spinner'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

const DeleteBook = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)

  const handleDeleteBook = () => {
    setIsLoading(true)

    axios.delete(`http://localhost:3000/books/${id}`)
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
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-xl mx-auto">

        <BackButton url="/" />

        <div className="mt-8 mb-6">
          <h1 className="text-3xl font-bold text-slate-800">
            Delete Book
          </h1>
          <p className="text-slate-500 mt-2">
            Remove a book from your library.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-lg p-6 sm:p-8">

          {/* Warning Icon */}
          <div className="flex justify-center mb-6">
            <div className="bg-red-100 text-red-600 p-5 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
                className="w-10 h-10"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
                />
              </svg>
            </div>
          </div>

          {/* Confirmation Message */}
          <div className="text-center mb-8">
            <h2 className="text-xl font-bold text-slate-800 mb-3">
              Are you absolutely sure?
            </h2>

            <p className="text-slate-500 leading-relaxed">
              You're about to permanently delete this book from your
              library. This action cannot be undone.
            </p>
          </div>

          {/* Warning Box */}
          <div className="bg-red-50 border border-red-100 rounded-xl p-4 mb-8">
            <p className="text-sm text-red-700 text-center font-medium">
              Warning: Once deleted, this book cannot be recovered.
            </p>
          </div>

          {/* Action Button */}
          {isLoading ? (
            <div className="flex justify-center py-3">
              <Spinner />
            </div>
          ) : (
            <button
              onClick={handleDeleteBook}
              disabled={isLoading}
              className="w-full bg-red-500 hover:bg-red-600 active:scale-95
              text-white font-semibold py-3 rounded-xl shadow-md
              hover:shadow-lg transition-all duration-200"
            >
              Delete Book
            </button>
          )}

          <button
            onClick={() => navigate('/')}
            disabled={isLoading}
            className="w-full mt-3 bg-slate-100 hover:bg-slate-200
            text-slate-700 font-semibold py-3 rounded-xl
            transition-all duration-200 disabled:opacity-50"
          >
            Cancel
          </button>

        </div>

      </div>
    </div>
  )
}

export default DeleteBook