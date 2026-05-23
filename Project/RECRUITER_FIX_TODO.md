# Recruiter Dashboard Data Fix - Plan

**Status:** Empty dashboards - need seed data for recruiter@test.com

## Information Gathered
- Frontend recruiter pages exist: RecruiterDashboard.jsx, RecruiterAnalytics.jsx, CompanyProfile.jsx ✓
- Backend endpoints work but return empty data
- Login redirect to /recruiter/dashboard works ✓
- Need: recruiter@test.com + company + jobs + applications data

## Plan
### ✅ 1. Backend Seeding (Done - Scripts Ready)
Scripts prepared:
- `backend/users-setup.js` → creates recruiter@test.com + companies
- `backend/seed-companies.js` → creates company data
- `backend/seed-jobs-extended.js` → creates jobs for companies

**Run these:**
```
cd backend
node users-setup.js
node seed-companies.js
node seed-jobs-extended.js
```

### 🔄 2. Frontend - Add recruiter@test.com association
Update RecruiterDashboard.jsx CompanyProfile.jsx to link with recruiter@test.com

### 3. Test & Complete

## Dependent Files
```
Backend:
- backend/seed-users.js (add recruiter@test.com)
- backend/seed-companies.js (create recruiter's company)  
- backend/seed-jobs-extended.js (jobs posted by recruiter)

Frontend:
- No major changes needed
```

## Followup Steps
1. Run seed scripts
2. Test login recruiter@test.com → dashboard shows data
3. Test analytics/applicants pages

**Execute seeds first → test → complete**

