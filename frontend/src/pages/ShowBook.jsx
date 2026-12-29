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
    axios.get(`http://localhost:3000/books/${id}`)
      .then((response) => {
        console.log(response.data)
        setBook(response.data)
        setIsLoading(false)
      })
      .catch((error) => {
        console.error(error)
        setIsLoading(false)
      })
  }, [id])

  if (isLoading) {
    return <Spinner />
  }

  return (
    <div className="m-4">
      <BackButton url='/' />
      <h1 className="text-2xl font-bold m-4">Show Book</h1>
      {isLoading ? (
        <Spinner />
      ) : (
        <div className="flex flex-col border-2 border-sky-400 rounded-xl w-fit p-4">
          <div className="my-4">
            <span className="text-xl mr-4 text-gray-500">Id</span>
            <span>{book._id}</span>
          </div>
          <div className="my-4">
            <span className="text-xl mr-4 text-gray-500">Title</span>
            <span>{book.title}</span>
          </div>
          <div className="my-4">
            <span className="text-xl mr-4 text-gray-500">Author</span>
            <span>{book.author}</span>
          </div>
          <div className="my-4">
            <span className="text-xl mr-4 text-gray-500">Publish Year</span>
            <span>{book.publishYear}</span>
          </div>
          {new Date(book.timeStamp).toLocaleString() === "Invalid Date" ? (
            <div className="my-4">
              <span className="text-xl mr-4 text-gray-500">
                Create Time
              </span>
              <span>{new Date(book.timestamp).toLocaleString()}</span>
            </div>
          ) : (
            <>
              <div className="my-4">
                <span className="text-xl mr-4 text-gray-500">
                  Create Time
                </span>
                <span>{new Date(book.timestamp).toLocaleString()}</span>
              </div>

              <div className="my-4">
                <span className="text-xl mr-4 text-gray-500">
                  Last Updated Time
                </span>
                <span>{new Date(book.timeStamp).toLocaleString()}</span>
              </div>
            </>
          )}

        </div>
      )}
    </div>
  )
}

export default ShowBook