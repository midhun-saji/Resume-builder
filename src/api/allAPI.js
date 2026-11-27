import apiService from "./apiService";

// saveResumeAPI- Called by userInputs component when finish button clicked

export const saveResumeAPI=async(resumeDetails)=>{
  return await apiService('POST','/resumes',resumeDetails)
}

// getResumeAPI- Called by view component when view component loaded

export const getResumeAPI=async(resumeId)=>{
  return await apiService('GET',`/resumes/${resumeId}`,{})
}

// getAllResumesAPI - Called by all resumes component when component loaded

export const getAllResumesAPI=async()=>{
  return await apiService('GET',`/resumes`,{})
}
// deleteResumesAPI - Called by all resumes component when delete button clicked 

export const deleteResumesAPI=async(resumeId)=>{
  return await apiService('DELETE',`/resumes/${resumeId}`,{})
}

// editResumesAPI - Called by all resumes component when delete button clicked 

export const editResumesAPI=async(resumeId,resumeDetails)=>{
  return await apiService('PUT',`/resumes/${resumeId}`,resumeDetails)
}
// downloadResumeAPI- called by ViewComponet when doenload button clicked
export const downloadResumeAPI=async(resumeDetails)=>{
  return await apiService('POST','/downloads',resumeDetails)
}
// getAllDownloadsResumesApi- Called by all downloads component when component loaded
export const getAllDownloadsResumesAPI=async()=>{
  return await apiService('GET','/downloads',{})
}