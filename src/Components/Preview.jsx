import { Button, Divider } from '@mui/material'
import React from 'react'


function Preview({ resumeDetails }) {
  console.log(resumeDetails)
  return (
    <div  className="text-start" >
      <div className='w-100'>
        <h2>{resumeDetails?.fullName}</h2>
        <p className='fs-6 lh1'>Phone:{resumeDetails?.phone}</p>
        <p className='fs-6 lh1'>Email:{resumeDetails?.email}</p>
        <p className='fs-6 lh1'>Linkedin:{resumeDetails?.linkedin}</p>
        <p className='fs-6 lh1'>GitHub:{resumeDetails?.github}</p>
        <p className='fs-6 lh1'>Location:{resumeDetails?.location}</p>
        <Divider className="bg-dark my-3" />
        <h4>Proffesional Summary</h4>
        <p>{resumeDetails?.summary}</p>
        <Divider className="bg-dark my-3" />
        <h4>Techinical Skills</h4>

        {/* duplicate according to skill number*/}
        {resumeDetails?.skills?.map(skills => (
          <span  key={skills} >
            <Button variant="text" className='text-dark'>{skills}</Button>
          </span>
        ))}
        <Divider className="bg-dark my-3" />
        <p className='fs-6 lh1'>Bachelor's Degree in :{resumeDetails.degree}</p>
        <p className='fs-6 lh1'>Univercity/Collage Name :{resumeDetails.college}</p>
        <p className='fs-6 lh1'>Year of Graduation :{resumeDetails.year} </p>
      </div>
    </div>
  )
}

export default Preview
