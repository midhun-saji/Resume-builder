import React, { useEffect, useMemo, useState } from 'react'
import { FaBackward, FaForward, FaSearch, FaTrash } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { deleteResumesAPI, getAllResumesAPI, editResumesAPI } from '../api/allAPI'
import Edit from '../Components/Edit'

function Allresumes() {

  const [Allresumes, setAllResumes] = useState([])
  const [dummyResumes, setDummyResumes] = useState([])
  const [searchKey, setSearchKey] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const rowsPerPage = 4
  const lastIndexOfCurrentPage = currentPage * rowsPerPage
  const firstIndexOfCurrentPage = lastIndexOfCurrentPage - rowsPerPage

  const searchOutput = useMemo(() => {
    return dummyResumes.filter(item =>
      item.job?.toLowerCase().includes(searchKey.toLowerCase())
    )
  }, [dummyResumes, searchKey])

  // Pagination
  const totalPages = Math.ceil(searchOutput.length / rowsPerPage)

  const currentResumes = searchOutput.slice(
    firstIndexOfCurrentPage,
    lastIndexOfCurrentPage
  )

  // Get all resumes
  const getAllResumes = async () => {
    const result = await getAllResumesAPI()
    console.log(result);

    if (result.status == 200) {
      setAllResumes(result.data)
      setDummyResumes(result.data)
    }
  }
  // Delete resume
  const removeResume = async (id) => {
    if (confirm("Are you sure..do you want remove resume")) {
      const result = await deleteResumesAPI(id)

      if (result.status == 200) {
        getAllResumes()
      }
    }
  }

  useEffect(() => {
    getAllResumes()
  }, [])

  return (
    <>
      <div className='my-5 container d-flex justify-content-center align-items-center flex-column'>

        <h1>All Saved Resumes</h1>

        <p className='my-5' style={{ textAlign: 'justify' }}>
          All resumes submitted to the platform in one place, allowing administrators or recruiters to efficiently view, search, filter, and manage candidate profiles. It provides a quick overview of available candidates and their key details, making the recruitment and candidate-selection process more organized and efficient.
        </p>

        {/* Search */}
        <div className='d-flex justify-content-center align-items-center w-50'>

          <input onChange={e => { setSearchKey(e.target.value); setCurrentPage(1) }}
            value={searchKey}
            type="text"
            placeholder='Search Candidate by their Job Role'
            className='form-control'
          />

          <FaSearch style={{ marginLeft: '-30px' }} />

        </div>

        {/* Table */}
        <div className='table-responsive w-100'>

          <table className='my-5 table table-hover table-striped align-middle'>

            <thead>
              <tr>
                <th>#</th>
                <th>Resume</th>
                <th>Job Role</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {currentResumes.length > 0 ?
                currentResumes.map((resume, index) => (

                  <tr key={resume.id}>
                    <td>
                      {firstIndexOfCurrentPage + index + 1}
                    </td>

                    <td>
                      <Link to={`/view/${resume.id}`} className='text-decoration-none'>
                        {resume.fullName?.toUpperCase()}
                      </Link>
                    </td>

                    <td>
                      {resume.job?.toLowerCase()}
                    </td>

                    <td className='d-flex align-items-center'>

                      {/* Edit Component */}
                      <Edit
                        resumeDetails={resume}
                        setResumeDetails={(updatedDetails) => {
                          setAllResumes(prev =>
                            prev.map(item =>
                              item.id === resume.id ? updatedDetails : item
                            )
                          )
                          setDummyResumes(prev =>
                            prev.map(item =>
                              item.id === resume.id ? updatedDetails : item
                            )
                          )
                        }}
                      />

                      {/* Delete Button */}
                      <button
                        className='btn text-danger'
                        onClick={() => removeResume(resume.id)}
                      >
                        <FaTrash />
                      </button>

                    </td>

                  </tr>

                ))

                :

                <tr>
                  <td colSpan="4" className="text-center">
                    Nothing To Display
                  </td>
                </tr>

              }

            </tbody>

          </table>

        </div>

        {/* Pagination */}
        <div className='d-flex  align-items-center'>

          <button
            className='btn btn-outline-primary'
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <FaBackward />
          </button>

          {currentPage} of {totalPages}

          <button
            className='btn btn-outline-primary'
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage >= totalPages}
          >
            <FaForward />
          </button>

        </div>

      </div>
    </>
  )
}

export default Allresumes
