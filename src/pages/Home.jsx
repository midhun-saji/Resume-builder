import React from 'react'
import { Link } from 'react-router-dom'
import grid1 from "../assets/grid1.png"
import grid7 from "../assets/grid7.png"
import { toast } from 'react-toastify'

function Home() {
  return (
    <>
      <div style={{
        height: '100vh', backgroundImage: 'url("/landing.png")', backgroundSize: 'cover'
        , backgroundAttachment: 'fixed'
      }} className='d-flex justify-content-center align-items-center'>
        <div style={{ backgroundColor: 'rgba(0,0,0,0.4)' }} className='w-50 p-5 rounded 
        text-light text-center'>
          <h1>Designed to Get Hired. Your skills, Your story, Your Next Job - All In One.</h1>
          <Link to={'/steps'} style={{ backgroundColor: '#755846' }} className='btn text-light mt-3'> Make Your Resume with AI</Link>
        </div>
      </div>

      {/* ABOUT */}
      <div className='container my-5'>
        <h1 className=' text-center mb-5'>What's AI Rbuilder </h1>
        <div className='row align-items-center'>
          <div className=' col-lg-5'>
            <p>An AI rBuilder is a web application that helps users create professional resumes quickly and efficiently using artificial intelligence. Traditional resume creation can be time-consuming and difficult, especially for freshers who may not know the correct format or keywords required for modern recruitment systems.</p>
            <p>The system can suggest job-specific keywords, professional summaries, and skill recommendations to make the resume more effective and ATS (Applicant Tracking System) friendly.</p>
            <p>The main goal of the AI rBuilder is to simplify the resume creation process and help job seekers build professional, well-structured resumes in a few minutes. Users can edit content, preview their resume, and download it in formats such as PDF.</p>
            <p>This type of system is especially useful for students & fresh graduates, who want to create high-quality resumes that increase their chances of getting shortlisted for job interviews.</p>
          </div>
          <div className=' col-lg-1'>

          </div>
          <div className=' col-lg-5'>
            <img src="/resume.png" alt="resume" width={'100%'} height={'550px'} />
          </div>
        </div>
      </div>
      {/* BANNER */}
      <div style={{
        height: '80vh', backgroundImage: 'url("/team.png")', backgroundSize: 'cover'
        , backgroundPosition: 'center', backgroundAttachment: 'fixed'
      }}>
      </div>
      
      {/* TESTIMONY */}

      <div className='container my-5'>
        <h1 className='text-center mb-5'>Testimony</h1>

        <div className='row align-items-center'>

          <div className='col-lg-5'>
            <p style={{ textAlign: 'justify' }}>
              Trusted by professionals worldwide.
              At rBuilder, we don't just help you create résumés — we help you land the job.
              Whether you're a seasoned professional or just starting out, our tools are designed to get results.
            </p>

            <p style={{ textAlign: 'justify' }}>
              In fact, users who used rBuilder reported getting hired an average of 48 days faster.
            </p>

            <p style={{ textAlign: 'justify' }}>
              Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out
            </p>
          </div>
          <div className=' col-lg-1'></div>
          <div className=' col-lg-5'>
            <div className='row '>
              
                <div className='col-md-3'>
                  <img className="img-fluid p-4" src={grid1} alt="" />
                </div>

                <div className='col-md-3'>
                  <img className="img-fluid p-4" src={grid7} alt="" />
                </div>

                <div className='col-md-3'>
                  <img className="img-fluid p-4" src={grid1} alt="" />
                </div>

                <div className='col-md-3'>
                  <img className="img-fluid p-4" src={grid7} alt="" />
                </div>

                <div className='col-md-3'>
                  <img className="img-fluid p-4" src={grid7} alt="" />
                </div>

                <div className='col-md-3'>
                  <img className="img-fluid p-4" src={grid1} alt="" />
                </div>

                <div className='col-md-3'>
                  <img className="img-fluid p-4" src={grid7} alt="" />
                </div>

                <div className='col-md-3'>
                  <img className="img-fluid p-4" src={grid1} alt="" />
                </div>

                <div className='col-md-3'>
                  <img className="img-fluid p-4" src={grid1} alt="" />
                </div>

                <div className='col-md-3'>
                  <img className="img-fluid p-4" src={grid7} alt="" />
                </div>

                <div className='col-md-3'>
                  <img className="img-fluid p-4" src={grid1} alt="" />
                </div>

                <div className='col-md-3'>
                  <img className="img-fluid p-4" src={grid7} alt="" />
                </div>
                
              </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home
