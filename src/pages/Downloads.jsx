import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllDownloadsResumesAPI } from '../api/allAPI'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Modal from '@mui/material/Modal'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';



ChartJS.register(ArcElement, Tooltip, Legend);

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  maxHeight: "80vh",
  overflowY: "auto",
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

function Downloads() {
  const [alldownloads, setAllDownloads] = useState([])
  const [open, setOpen] = useState(false)
  const handleClose = () => setOpen(false)

  // store jobRoles
  const [label, setLabel] = useState([])
  // store Count of jobes
  const [value, setValue] = useState([])
  const colorPalette = ['#70253e', '#45b6d4', '#bb1313', '#9e50cb', '#145319', '#a68944']
  const backgroundColor = label.map((value, index) => colorPalette[index % colorPalette.length])
  const data = {
    labels: label,
    datasets: [
      {
        label: 'Downloads',
        data: value,
        backgroundColor
      },
    ],
  };
  // Get all downloaded resume
  const getAllResumeAPI = async () => {
    const result = await getAllDownloadsResumesAPI()
    if (result.status === 200) {
      setAllDownloads(result.data)
      const output = {}

    }
  }

  // getAllDownloads
  
  const getAllDownloads = async () => {
    const result = await getAllDownloadsResumesAPI()

    if (result.status === 200) {
      setAllDownloads(result.data)

      const output = {}

      result.data.forEach(item => {
        const currentJob = item.jobRole

        if (currentJob in output) {
          output[currentJob] += 1
        } else {
          output[currentJob] = 1
        }
      })

      setLabel(Object.keys(output))
      setValue(Object.values(output))
    }
  }

  useEffect(() => {
    getAllDownloads()
  }, [])

  return (
    <div>
      <div className='container mt-5'>

        <div className=' d-flex justify-content-between align-items-center'>
          <h2>All Downloaded Resume Details</h2>

          <button onClick={() => setOpen(true)} style={{ backgroundColor: '#714a2f' }} className='btn text-light'
          >View in Chart</button>
        </div>

        <p className='mt-3 fw-bolder'>Total Downloaded resumes from our site is <span className='text-danger fs-4'>0</span></p>

        {/* Downloaded Resume Cards */}

        <div className='row my-5'>
          {/* duplicate according to download resume count */}
          {alldownloads.length > 0 ? alldownloads.map(resume => (
            <div className='col-lg-4 mb-3'>

              <div style={{ height: '400px' }} className='shadow p-3 rounded'>
                <h6>Review at {resume?.timeStamp}</h6>

                <div className='mt-3 text-center'>
                  <Link to={`/view/${resume?.resumeId}`}><img src={resume?.resumeImg} alt="downlad cv" className='w-100' height={'300px'} /></Link>
                </div>

              </div>
            </div>)) : <p>Nothing to display</p>
          }

        </div>
      </div>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >

        <Box sx={style}>
          <Typography
            id="modal-modal-title"
            variant="h6"
            component="h2"
          >
            Downloads Chart
          </Typography>

          <Box id="modal modal-description" sx={{ mt: 2 }}>
            <div className='d-flex justify-content-center align-items-center m-5'>
              <Pie data={data} />
            </div>
            <p style={{ textAlign: 'justify' }}>This chart provides an overview of the number of CV downloads associated with different job roles on the website. It helps visualize the demand and engagement for CVs across various career categories, making it easier to identify which job roles attract the highest number of downloads. By comparing download counts across roles, the chart can provide useful insights into user preferences and the popularity of different career opportunities on the platform.</p>
          </Box>
        </Box>
      </Modal>
    </div>
  )
}

export default Downloads
