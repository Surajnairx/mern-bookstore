import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import BackButton from '../components/BackButton'
import Spinner from '../components/Spinner'


const CreateBook = () => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [publishYear, setPublishYear] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()
  const { id } = useParams()
  const handleEditBook = () => {
    const data = {
      title,
      author,
      publishYear
    }
    setIsLoading(true)
    axios.put(`http://localhost:3000/books/${id}`, data)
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

  useEffect(() => {
    setIsLoading(true)
    axios.get(`http://localhost:3000/books/${id}`).then((response) => {
      const { title, author, publishYear } = response.data
      setTitle(title)
      setAuthor(author)
      setPublishYear(publishYear)
      setIsLoading(false)
    }).catch((error) => {
      console.error(error)
      setIsLoading(false)
    })
  }, [id])

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <BackButton url="/" />
      <div className="max-w-xl mx-auto">


        <div className="mt-6 mb-6">
          <h1 className="text-3xl font-bold text-slate-800">
            Edit Book
          </h1>
          <p className="text-slate-500 mt-2">
            Update the details of your book.
          </p>
        </div>

        {isLoading ? (
          <Spinner />
        ) : (
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 sm:p-8">

            <div className="space-y-5">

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
                  className="w-full border border-slate-300 rounded-lg px-4 py-3
              text-slate-800 placeholder-slate-400 outline-none
              focus:ring-2 focus:ring-sky-400 focus:border-sky-400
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
                  className="w-full border border-slate-300 rounded-lg px-4 py-3
              text-slate-800 placeholder-slate-400 outline-none
              focus:ring-2 focus:ring-sky-400 focus:border-sky-400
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
                  className="w-full border border-slate-300 rounded-lg px-4 py-3
              text-slate-800 placeholder-slate-400 outline-none
              focus:ring-2 focus:ring-sky-400 focus:border-sky-400
              transition-all duration-200"
                />
              </div>

            </div>

            {/* Save Button */}
            <button
              onClick={handleEditBook}
              className="w-full mt-8 bg-sky-500 hover:bg-sky-600
          active:scale-95 text-white font-semibold py-3 rounded-xl
          shadow-md hover:shadow-lg transition-all duration-200"
            >
              Save Book
            </button>

          </div>
        )}
      </div>
    </div>
  )
}

export default CreateBook