# TODO: Resume Upload & Scoring Fix

## Task: Fix job seeker side resume upload showing in recruiter side with scoring

### Current State:
- Job seekers can upload resumes via UserProfile
- Recruiters can view applicants including resume URL
- Match score is calculated automatically based on skills

### Issues to Fix:
1. Resume URL path needs proper prefix for display
2. Add recruiter scoring functionality in Application model
3. Add endpoint for recruiter to score applicants manually

### Implementation Plan:

### Step 1: Update Application Model
- Add `recruiterScore` field (number 0-100)
- Add `recruiterNotes` field for recruiter feedback

### Step 2: Update Recruiter Controller
- Add `scoreApplicant` endpoint to let recruiters manually score applicants

### Step 3: Update RecruiterApplicants Frontend
- Display recruiter score alongside match score
- Add UI to input/update recruiter score

### Step 4: Fix Resume URL Path
- Ensure resume URLs are properly constructed with /uploads prefix
