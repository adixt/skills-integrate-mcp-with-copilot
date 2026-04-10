# Security Documentation

## 🔐 Security Policy

### Current Security Implementation

#### 1. **Environment-Based Credential Management**
- Teacher credentials are now stored in environment variables, NOT in version control
- Uses `python-dotenv` to load credentials from `.env` file (which is `.gitignored`)
- Format: `TEACHER_CREDENTIALS=username1:password1,username2:password2`

#### 2. **.env File Management**
- `.env` is included in `.gitignore` and will never be committed
- Templates provided in `.env.example` for configuration reference
- Each developer/deployment must create their own `.env` file with secure credentials

#### 3. **Role-Based Access Control**
- Teachers: Can view and modify registrations (delete participants)
- Students: Read-only access (cannot delete registrations)
- Client-side deletion buttons only render for authenticated teachers

### Credentials for Local Development

Copy `.env.example` to `.env` and update with your credentials:

```bash
cp .env.example .env
```

Then edit `.env` with your own secure passwords:

```
TEACHER_CREDENTIALS=teacher1:your_secure_password,teacher2:another_secure_password
```

⚠️ **DO NOT commit `.env` to version control**

### Future Security Enhancements

1. **🔒 Password Hashing**
   - Implement bcrypt or Argon2 for password hashing
   - Store hashed passwords instead of plain text in environment variables

2. **🎫 JWT Token Authentication**
   - Issue JWT tokens on successful login
   - Use tokens for subsequent authenticated requests
   - Add token expiration and refresh mechanisms

3. **🗄️ Database Integration** (Issue #1)
   - Move to persistent database (PostgreSQL, SQLite, etc.)
   - Implement proper user account management
   - Add audit logging for all registration changes

4. **🔑 Secrets Management**
   - Use AWS Secrets Manager / Azure Key Vault for production
   - Implement secrets rotation policies
   - Add multi-factor authentication (MFA) for admin accounts

5. **📊 Audit Logging**
   - Log all login attempts
   - Track all participant modifications
   - Monitor for suspicious activity patterns

6. **🛡️ API Security**
   - Add rate limiting to prevent brute force attacks
   - Implement CORS properly for frontend-backend communication
   - Add input validation and sanitization
   - Use HTTPS in production

### Remediation of Previous Security Issue

**Issue:** Plain-text teacher credentials were committed to `teachers.json`

**Fix Applied:**
- ✅ Removed `teachers.json` from version control
- ✅ Added `.env` and credential files to `.gitignore`
- ✅ Migrated credential loading to environment variables
- ✅ Created `.env.example` template for developers
- ✅ Updated requirements to include `python-dotenv`

### Deployment Recommendations

1. **Local Development:**
   ```bash
   cp .env.example .env
   # Edit .env with test credentials
   pip install -r requirements.txt
   python -m uvicorn src.app:app --reload
   ```

2. **Production Deployment:**
   - Store credentials in secure environment variable management system (AWS Secrets Manager, etc.)
   - Use strong, randomly generated passwords
   - Implement HTTPS/TLS for all communications
   - Run regular security audits
   - Keep dependencies up to date: `pip install --upgrade -r requirements.txt`
   - Use Docker with minimal base image (`python:3.11-slim`)
   - Run as non-root user in containers

### Reporting Security Issues

If you discover a security vulnerability, please **do not** open a public GitHub issue. Instead:
1. Email security concerns to the project maintainers
2. Include detailed reproduction steps
3. Allow reasonable time for a fix before public disclosure (responsible disclosure)

---

**Last Updated:** April 10, 2026  
**Status:** Active Security Policy
