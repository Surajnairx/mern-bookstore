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

    axios.delete(`${import.meta.env.VITE_API_URL}/${id}`)
      .then((response) => {
        console.log(response.data)
        navigate('/')
      })
      .catch((error) => {
        console.error(error)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-xl mx-auto">


        {/* Page Header */}
        <div className="mt-6 mb-6">
          <h1 className="text-3xl font-bold text-slate-800">
            Delete Book
          </h1>
          <p className="text-slate-500 mt-2">
            Remove a book from your library.
          </p>
        </div>

        {/* Confirmation Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">

          {/* Card Header */}
          <div className="bg-red-50 border-b border-red-100 px-6 py-5">
            <div className="flex items-center gap-4">
              <div className="bg-red-100 text-red-600 p-3 rounded-xl">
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
                    d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
                  />
                </svg>
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Confirm Deletion
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  This action requires your confirmation.
                </p>
              </div>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-6 sm:p-8">

            <h3 className="text-xl font-bold text-slate-800 mb-3">
              Are you absolutely sure?
            </h3>

            <p className="text-slate-500 leading-relaxed">
              You're about to permanently delete this book from your
              library. Once deleted, its information cannot be recovered.
            </p>

            {/* Warning Message */}
            <div className="flex items-start gap-3 bg-red-50 border border-red-100 rounded-xl p-4 mt-6">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
                className="w-5 h-5 text-red-500 shrink-0 mt-0.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
                />
              </svg>

              <p className="text-sm text-red-700 leading-relaxed">
                <span className="font-semibold">Important:</span> Deleting
                this book is permanent and cannot be undone.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col-reverse sm:flex-row gap-3 mt-8">

              <button
                onClick={() => navigate('/')}
                disabled={isLoading}
                className="flex-1 bg-slate-100 hover:bg-slate-200
                text-slate-700 font-semibold py-3 rounded-xl
                transition-all duration-200 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteBook}
                disabled={isLoading}
                className="flex-1 flex items-center justify-center gap-2
                bg-red-500 hover:bg-red-600 active:scale-95
                disabled:bg-red-300 disabled:cursor-not-allowed
                text-white font-semibold py-3 rounded-xl shadow-md
                hover:shadow-lg transition-all duration-200"
              >
                {isLoading ? (
                  <>
                    <Spinner />
                    Deleting...
                  </>
                ) : (
                  'Delete Book'
                )}
              </button>

            </div>
          </div>
        </div>

        {/* Footer Note */}
        <p className="text-center text-sm text-slate-400 mt-6">
          Manage your book collection with care.
        </p>

      </div>
    </div>
  )
}

export default DeleteBook