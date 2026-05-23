# Fix Job Apply Feature
Status: In Progress

**Objective:** Make job application work end-to-end in JobList.js, JobDetails.jsx, etc.

## Steps:
- [x] 1. Create this TODO.md
- [ ] 2. Fix frontend/src/components/JobList.js: Correct apply endpoint from `/api/applications/${jobId}/apply` to `/api/jobs/${jobId}/apply`
- [ ] 3. Fix JobList.js fetchAppliedJobs endpoint (identify correct backend route)
- [ ] 4. Seed test data: `cd backend && node seed.js`
- [ ] 5. Test login as jobseeker -> apply via JobList -> verify no 404, records created
- [ ] 6. Test JobDetails apply
- [ ] 7. Add missing /api/applications/my route if needed (check dashboardController)
- [ ] 8. Update TODO.md to Completed
- [ ] 9. attempt_completion

**Current backend status:** Server running on port 5000, MongoDB connected.
