# TODO-RUN-APP.md

## Frontend + Backend run plan

- [ ] Verify backend start script works (`start-backend.bat`) and backend listens on port 5000.
- [ ] Verify frontend start script works (`run-frontend.bat` / `frontend-start.bat`) and frontend listens on port 3000.
- [ ] Start MongoDB locally (if required) and confirm `mongodb://localhost:27017/jobportal` is reachable.
- [ ] Run backend and frontend in parallel.
- [ ] Validate API connectivity: open frontend and ensure auth/job calls reach backend.
- [ ] If LinkedIn env vars are missing, ensure `.env` setup in backend/frontend (or use mock linkedIn setup).
- [ ] Document the exact commands to run both sides.

