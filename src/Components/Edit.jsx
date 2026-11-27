import React from 'react'
import { FaEdit } from 'react-icons/fa'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Modal from '@mui/material/Modal'
import { FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material'
import jobRole from '../assets/jobRole.json'
import { FaTimes } from 'react-icons/fa'
import { useRef } from 'react'
import { toast } from 'react-toastify'
import { editResumesAPI } from '../api/allAPI'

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

function Edit({ resumeDetails, setResumeDetails }) {
  const [open, setOpen] = React.useState(false)
  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)
  const skillRef=useRef()

  const addSkills=(skill)=>{
    if(skill){
      if(resumeDetails?.skills?.map(item=>item.toLowerCase()).includes(skill.toLowerCase())){
        toast.warning("given skill already exist...add another one")
      }else{
        setResumeDetails({...resumeDetails,skills:[...resumeDetails?.skills,skill]})
      }
      skillRef.current.value=""
    }else{
      toast.info("please input a skill")
    }
  }

  const removeSkill=(skill)=>{
    setResumeDetails({...resumeDetails,skills:resumeDetails.skills.filter(item=>item!==skill)})
  }

  const handlUpdateResume = async () =>{
      const { fullName, location, job, email, phone, linkedin, github, degree, year, college, skills, summary } = resumeDetails
    if (fullName && location && job && email && phone && linkedin && github && degree && year && college && skills && summary){
      // api call
      const response= await editResumesAPI(resumeDetails.id,resumeDetails)
      if(response.status==200){
        toast.success("resume updated")
        setTimeout(()=>{
          handleClose()
        },2000)
      }
    }else{
      toast.info("please fill form completely")
    }
  }

  return (
    <div>
      <button onClick={handleOpen} style={{ color: '#714a2f' }} className='btn fs-3'>
        <FaEdit />
      </button>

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
            Edit Resume Details
          </Typography>

          <Box id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
              {/* Personal Details */}
              <h3>Personal Details</h3>

              <div className='p-3 row'>
                {/* Full Name */}
                <TextField
                  id="standard-basic-name"
                  label="FullName"
                  variant="standard"
                  value={resumeDetails.fullName}
                  onChange={e => setResumeDetails({
                    ...resumeDetails,
                    fullName: e.target.value
                  })}
                />

                {/* Location */}
                <TextField
                  id="standard-basic-loc"
                  label="Location"
                  variant="standard"
                  value={resumeDetails.location}
                  onChange={e => setResumeDetails({
                    ...resumeDetails,
                    location: e.target.value
                  })}
                />

                {/* Job Role */}
                <FormControl variant='standard' fullWidth>
                  <InputLabel id="demo-simple-select-label">
                    Choose Job Title
                  </InputLabel>

                  <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    value={resumeDetails.job}
                    onChange={e => setResumeDetails({
                      ...resumeDetails,
                      job: e.target.value
                    })}
                  >
                    {jobRole.jobRoles.map(job => (
                      <MenuItem key={job} value={job}>
                        {job}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </div>
              {/* Contact Detials */}
              <div>
                <h3>Contact Detials</h3>
                <div className=' p-3 row'>
                  <TextField id="standard-basic-mail" label="Email" variant="standard" value={resumeDetails.email} onChange={e => setResumeDetails({ ...resumeDetails, email: e.target.value })} />
                  <TextField id="standard-basic-num" label="Contact Number" variant="standard" value={resumeDetails.phone} onChange={e => setResumeDetails({ ...resumeDetails, phone: e.target.value })} />
                  <TextField id="standard-basic-linkedin" label="Linkedin Link" variant="standard" value={resumeDetails.linkedin} onChange={e => setResumeDetails({ ...resumeDetails, linkedin: e.target.value })} />
                  <TextField id="standard-basic-github" label="Github Link" variant="standard" value={resumeDetails.github} onChange={e => setResumeDetails({ ...resumeDetails, github: e.target.value })} />
                </div>
              </div>
              {/* Education Detials */}
              <div>
                <h3>Education Detials</h3>
                <div className=' p-3 row'>
                  <TextField id="standard-basic-mail" label="degree" variant="standard" value={resumeDetails.degree} onChange={e => setResumeDetails({ ...resumeDetails, degree: e.target.value })} />
                  <TextField id="standard-basic-mail" label="college" variant="standard" value={resumeDetails.college} onChange={e => setResumeDetails({ ...resumeDetails, college: e.target.value })} />
                  <TextField id="standard-basic-num" label="year" variant="standard" value={resumeDetails.year} onChange={e => setResumeDetails({ ...resumeDetails, year: e.target.value })} />
                  <TextField id="standard-basic-skills" label="skills" variant="standard" value={resumeDetails.skills?.join(", ")} onChange={(e) => setResumeDetails({...resumeDetails, skills: e.target.value.split(",").map(skill => skill.trim())
                  })} />
                  <TextField id="standard-basic-github" label="summary" variant="standard" value={resumeDetails.summary} onChange={e => setResumeDetails({ ...resumeDetails, summary: e.target.value })} />
                </div>
              </div>

              {/* Skill */}

              <div>
                <h3>Skill</h3>

                <div className=' p-3 d-flex'>
                  <input ref={skillRef} type="text" placeholder='Add New Skill' className='form-control' />
                  <Button onClick={()=>addSkills(skillRef.current.value)} style={{ color: '#714a2f' }}>Add</Button>
                </div>

                <h6>Added Skills :</h6>

                <div className='p-3 d-flex justify-content-between flex-wrap'>
                  {/* all skills - duplicate */}
                  {resumeDetails?.skills?.map(skill=>(<Button onClick={()=>removeSkill(skill)} key={skill} variant='contained' sx={{ backgroundColor: '#b19595' }} className='my-1'>{skill}<FaTimes className="ms-2" /></Button>))}


                </div>
              </div>

              {/* Skills */}

              <div>
                <h3>Summary</h3>

                <div className=' p-3 d-flex'>
                  <TextField id="standard-basic-degree" label=" Bachlor's degree" variant="standard" value={resumeDetails.summary} onChange={e => setResumeDetails({ ...resumeDetails, summary: e.target.value })}/>
                </div>
              </div>
                {/* update resume */}
              <div>
                <div className=' p-3 d-flex'>
                  <Button onClick={handlUpdateResume} className='btn btn-light' style={{color:'#714a2f'}}>Update</Button>
                </div>
              </div>
            </div>
          </Box>
        </Box>
      </Modal>
    </div>
  )
}

export default Edit