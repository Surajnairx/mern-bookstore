import { useState, useEffect } from 'react'
import axios from 'axios'
import BackButton from '../components/BackButton'
import { useParams } from 'react-router-dom'
import Spinner from '../components/Spinner'

const ShowBook = () => {
  const [book, setBook] = useState({})
  const [isLoading, setIsLoading] = useState(true)

  const { id } = useParams()

  useEffect(() => {
    setIsLoading(true)

   axios.get(`${import.meta.env.VITE_API_URL}/${id}`)
      .then((response) => {
        console.log(response.data)
        setBook(response.data)
      })
      .catch((error) => {
        console.error(error)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [id])

  if (isLoading) {
    return <Spinner />
  }

  const formatDate = (date) => {
    if (!date) return null

    const parsedDate = new Date(date)

    return isNaN(parsedDate.getTime())
      ? null
      : parsedDate.toLocaleString()
  }

  const createTime = formatDate(book.timestamp)
  const updatedTime = formatDate(book.timeStamp)

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <BackButton url="/" />

      <div className="max-w-3xl mx-auto">

        {/* Page Header */}
        <div className="mt-6 mb-6">
          <h1 className="text-3xl font-bold text-slate-800">
            Book Details
          </h1>

          <p className="text-slate-500 mt-2">
            View information about your selected book.
          </p>
        </div>

        {/* Book Details Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">

          {/* Card Header */}
          <div className="bg-sky-500 px-6 py-5">
            <p className="text-sky-100 text-sm font-medium">
              Book Title
            </p>

            <h2 className="text-2xl font-bold text-white mt-1">
              {book.title}
            </h2>
          </div>

          {/* Card Body */}
          <div className="p-6 sm:p-8 space-y-6">

            {/* ID */}
            <div>
              <p className="text-sm font-semibold text-slate-500 mb-1">
                Book ID
              </p>

              <p className="text-slate-800 break-all">
                {book._id}
              </p>
            </div>

            <div className="border-t border-slate-100" />

            {/* Author */}
            <div>
              <p className="text-sm font-semibold text-slate-500 mb-1">
                Author
              </p>

              <p className="text-lg font-medium text-slate-800">
                {book.author}
              </p>
            </div>

            <div className="border-t border-slate-100" />

            {/* Publish Year */}
            <div>
              <p className="text-sm font-semibold text-slate-500 mb-1">
                Publish Year
              </p>

              <p className="text-lg font-medium text-slate-800">
                {book.publishYear}
              </p>
            </div>

            <div className="border-t border-slate-100" />

            {/* Create Time */}
            {createTime && (
              <div>
                <p className="text-sm font-semibold text-slate-500 mb-1">
                  Created At
                </p>

                <p className="text-slate-800">
                  {createTime}
                </p>
              </div>
            )}

            {/* Last Updated Time */}
            {updatedTime && (
              <div>
                <p className="text-sm font-semibold text-slate-500 mb-1">
                  Last Updated
                </p>

                <p className="text-slate-800">
                  {updatedTime}
                </p>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  )
}

export default ShowBook