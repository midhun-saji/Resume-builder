# Resume-Builder

- Build a project using vite-react
  ->npm create vite@latest resume-builder -- --template react
  ->remove unvanted elements from component
- install pakages for styling
  ->install material ui
  ->google fonts
  ->bootstrap cdn link
  ->react icons
- create projects structure using components
 ->catagorise components into pages and component
- install react router dom library to enable routing
  ->wrap app.jsx using browserRouter in main.jsx
  ->define routing paths in app jsx.using route and routes

- Component designing

- Collect resume details from user inputs using state (onChange) and store as an object in parent component
- Display resume in Preview component using state lifting because React only supports unidirectional data flow
- Send resume details to JSON server using Axios
- Create an Axios instance using interceptors
- Connect with base URL
- Create request response cycle
- Create apiService file for configuring Axios configuration
- Make API calls for multiple requests using HTTP methods (GET, POST, PUT, DELETE)
- Make changes in resume after displaying using resume ID and PUT method
- Download resume and post resume image on cloud using Cloudinary
- Generate PDF using jsPDF and make screenshot of resume element using html2canvas
- Delete resumes using DELETE method
- Create search options using useMemo Hook
- Add pagination
- Implement chart using Chart.js library to display download count of resumes
- Finally deploy JSON Server using Render and React app using Vercel
- Add vercel.json file before deploying React app to Vercel