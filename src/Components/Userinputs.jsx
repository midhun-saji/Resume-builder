
import React from 'react'
import Box from '@mui/material/Box'
import Stepper from '@mui/material/Stepper'
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { FormControl, Input, InputLabel, MenuItem, Select, TextField } from '@mui/material'
import jobRole from "../assets/jobRole.json"
import jobSkills from "../assets/jobSkills.json"
import summaries from "../assets/summaries.json"
import { toast } from 'react-toastify'
import { saveResumeAPI } from '../api/allAPI'
import { useNavigate } from 'react-router-dom'

const steps = [
  'Basic Informations',
  'Contact Details',
  'Educational Details',
  'Review & Submit'
]

function Userinputs({ setResumeDetails, resumeDetails }) {
  console.log(resumeDetails);


  const [activeStep, setActiveStep] = React.useState(0)
  const navigate=useNavigate()

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1)
  }


  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1)
  }


  const handleReset = () => {
    setActiveStep(0)
  }

  const renderStepContent = (stepCount) => {
    switch (stepCount) {
      case 0: return (
        <div>
          <h3>Personal Details</h3>
          <div className=' p-3 row'>
            <TextField id="standard-basic-name" label="FullName" variant="standard" value={resumeDetails.fullName} onChange={e => setResumeDetails({ ...resumeDetails, fullName: e.target.value })} />
            <TextField id="standard-basic-loc" label="Location" variant="standard" value={resumeDetails.location} onChange={e => setResumeDetails({ ...resumeDetails, location: e.target.value })} />
            <FormControl variant='standard'>
              <InputLabel id="demo-simple-select-label" >Choose Job Title</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                label="Job"
                onChange={e => setResumeDetails({ ...resumeDetails, job: e.target.value })} >
                {jobRole.jobRoles.map(job => (<MenuItem key={job} value={job}>{job}</MenuItem>))}

              </Select>
            </FormControl>
          </div>
        </div>
      )
        break;
      case 1: return (
        <div>
          <h3>Contact Detials</h3>
          <div className=' p-3 row'>
            <TextField id="standard-basic-mail" label="Email" variant="standard" value={resumeDetails.email} onChange={e => setResumeDetails({ ...resumeDetails, email: e.target.value })} />
            <TextField id="standard-basic-num" label="Contact Number" variant="standard" value={resumeDetails.phone} onChange={e => setResumeDetails({ ...resumeDetails, phone: e.target.value })} />
            <TextField id="standard-basic-linkedin" label="Linkedin Link" variant="standard" value={resumeDetails.linkedin} onChange={e => setResumeDetails({ ...resumeDetails, linkedin: e.target.value })} />
            <TextField id="standard-basic-github" label="Github Link" variant="standard" value={resumeDetails.github} onChange={e => setResumeDetails({ ...resumeDetails, github: e.target.value })} />
          </div>
        </div>
      )
        break;
      case 2: return (
        <div>
          <h3>Education Detials</h3>
          <div className=' p-3 row'>
            <TextField id="standard-basic-mail" label="degree" variant="standard" value={resumeDetails.degree} onChange={e => setResumeDetails({ ...resumeDetails, degree: e.target.value })} />
            <TextField id="standard-basic-mail" label="college" variant="standard" value={resumeDetails.college} onChange={e => setResumeDetails({ ...resumeDetails, college: e.target.value })} />
            <TextField id="standard-basic-num" label="year" variant="standard" value={resumeDetails.year} onChange={e => setResumeDetails({ ...resumeDetails, year: e.target.value })} />
            <TextField id="standard-basic-linkedin" label="skills" variant="standard"   value={resumeDetails.skills.join(", ")}  onChange={(e) => setResumeDetails({...resumeDetails,skills: e.target.value.split(",").map(skill => skill.trim())
  })}/>
            <TextField id="standard-basic-github" label="summary" variant="standard" value={resumeDetails.summary} onChange={e => setResumeDetails({ ...resumeDetails, summary: e.target.value })} />
          </div>
        </div>
      )
      case 3: return (
        <div>
          <p>
            Our AI will generate Skills & Summary according to your job role.
            Once the form gets submitted, user won't get the chance to update
            the resume details. If you want to proceed please click the
            <strong> Generate AI Skills & Summary </strong>
            button to submit.
          </p>
        </div>
      )
        break;
      default: return null
    }
  }

  const generateSkillsandSummary = () => {
    setResumeDetails({ ...resumeDetails, skills: jobSkills[resumeDetails.job], summary: summaries[resumeDetails.job] })
    handleNext()
  }

  const saveResume = async () => {
    const { fullName, location, job, email, phone, linkedin, github, degree, year, college, skills, summary } = resumeDetails
    if (fullName && location && job && email && phone && linkedin && github && degree && year && college && skills && summary) {
      const response = await saveResumeAPI(resumeDetails)
      console.log(response);
      const resumeId = response.data.id
      if (response.status == 201) {
        toast.success("Resume created successfully!")
        setTimeout(()=>{
          navigate(`/view/${resumeId}`)
        },3000)
      } else {
        toast.warning(response.error)
      }
    }else{
         toast.info("please fill the feilds")
    }
  }
  
  return (
    <div>
      <Box sx={{ width: '100%' }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label, index) => {
            const stepProps = {};
            const labelProps = {};

            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>
        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed - you&apos;re finished
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Box sx={{ flex: '1 1 auto' }} />
              <Button onClick={saveResume} >
                Finish
              </Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
            <Box>
              {/* render content according to active step */}

              {
                renderStepContent(activeStep)
              }
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button>
              <Box sx={{ flex: '1 1 auto' }} />

              {activeStep === steps.length - 1 ? <Button onClick={generateSkillsandSummary}>Generate AI Skills & Summary</Button> : <Button onClick={handleNext}>Next</Button>}
              
            </Box>
          </React.Fragment>
        )}
      </Box>
    </div>
  )
}

export default Userinputs


