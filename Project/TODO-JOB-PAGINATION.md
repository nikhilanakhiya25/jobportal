# ALL JOBS PAGINATION

Status: In Progress

## Plan:
### 1. ✅ CompanyList.jsx → Backend pagination ✓

### 2. 🔄 JobList.js 
   - Add page state, limit=8
   - Backend /api/jobs?page=1&limit=8
   - Add count endpoint /api/jobs/count
   - MUI Pagination

### 3. 🔄 ExploreJobs.js 
   - Convert client pagination to backend
   - Add backend count
   - Fix pagination with filters

### 4. Backend jobController.js
   - Add page/limit to getJobs
   - Add jobs/count endpoint

### 5. Test all pagination
