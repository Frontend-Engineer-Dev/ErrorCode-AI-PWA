# Security Best Practices Guide

## Overview
This document outlines the security measures implemented in the API and additional recommendations for production deployment.

## 🔐 Implemented Security Features

### 1. Authentication & Authorization

#### JWT Token Security
- **Token Storage**: Tokens stored in HTTP-only cookies to prevent XSS attacks
- **Token Expiration**: 7-day expiry to limit exposure window
- **Secure Signing**: Tokens signed with strong secret key (min 32 characters)
- **Token Validation**: Every protected route validates token integrity

**Implementation:**
```javascript
const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
  expiresIn: '7d'
});

res.cookie('token', token, {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  maxAge: 7 * 24 * 60 * 60 * 1000
});
```

#### Password Security
- **Hashing**: bcrypt with 10 salt rounds
- **Minimum Length**: 6 characters enforced
- **Never Exposed**: Password field excluded from queries by default
- **Reset Security**: Time-limited tokens (10 minutes) for password reset

### 2. Input Validation & Sanitization

#### Validation Middleware
- Email format validation
- MongoDB ObjectId validation
- Input length restrictions
- Type checking

#### Sanitization
- HTML/JavaScript escape for text inputs
- MongoDB injection prevention
- Query parameter sanitization

**Example:**
```javascript
// Validation
if (!validator.isEmail(email)) {
  return res.status(400).json({ message: 'Invalid email' });
}

// Sanitization
req.body[key] = validator.escape(req.body[key]);
```

### 3. Rate Limiting

#### General API Protection
- 100 requests per 15 minutes per IP
- Prevents brute force and DoS attacks

#### Authentication Endpoints
- 5 requests per 15 minutes per IP
- Protects against credential stuffing

**Configuration:**
```javascript
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Too many authentication attempts'
});
```

### 4. HTTP Security Headers (Helmet.js)

Helmet.js sets the following headers:
- `X-Frame-Options`: Prevents clickjacking
- `X-Content-Type-Options`: Prevents MIME sniffing
- `Strict-Transport-Security`: Enforces HTTPS
- `X-XSS-Protection`: Enables XSS filter
- `Content-Security-Policy`: Controls resource loading

### 5. CORS Configuration

```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));
```

- Restricts origins to trusted domains
- Enables credential sharing for authenticated requests
- Prevents unauthorized cross-origin access

### 6. NoSQL Injection Prevention

```javascript
app.use(mongoSanitize());
```

- Strips `$` and `.` from user input
- Prevents MongoDB operator injection
- Protects against query manipulation

### 7. Code Execution Safety

#### Sandboxed Execution
- VM2 library for isolated JavaScript execution
- Timeout protection (configurable time limit)
- Memory limit enforcement (future implementation)
- No file system access

```javascript
const vm = new VM({
  timeout: timeLimit,
  sandbox: {}
});
```

## 🚨 Additional Production Recommendations

### 1. Environment Variables

**Never commit these to version control:**
```env
# Use strong, random secrets
JWT_SECRET=use-at-least-32-character-random-string
MONGODB_URI=mongodb+srv://...

# Use environment-specific URLs
FRONTEND_URL=https://yourdomain.com
```

**Generation:**
```bash
# Generate strong secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 2. HTTPS/TLS

**Production Setup:**
- Always use HTTPS in production
- Use Let's Encrypt for free SSL certificates
- Enable HSTS headers
- Redirect HTTP to HTTPS

**Example with Express:**
```javascript
if (process.env.NODE_ENV === 'production') {
  app.use((req, res, next) => {
    if (req.header('x-forwarded-proto') !== 'https') {
      res.redirect(`https://${req.header('host')}${req.url}`);
    } else {
      next();
    }
  });
}
```

### 3. MongoDB Security

**Authentication:**
```javascript
mongoose.connect(process.env.MONGODB_URI, {
  auth: {
    username: process.env.DB_USER,
    password: process.env.DB_PASS
  }
});
```

**Best Practices:**
- Enable authentication
- Use strong passwords
- Create database-specific users
- Enable encryption at rest
- Regular backups
- Use MongoDB Atlas for managed security

**Connection String Security:**
```
mongodb+srv://username:password@cluster.mongodb.net/dbname?retryWrites=true&w=majority
```

### 4. Logging & Monitoring

**Security Event Logging:**
```javascript
// Log failed login attempts
logger.warn('Failed login attempt', {
  email,
  ip: req.ip,
  timestamp: new Date()
});

// Log suspicious activities
if (rateLimitExceeded) {
  logger.error('Rate limit exceeded', {
    ip: req.ip,
    endpoint: req.path
  });
}
```

**Recommended Tools:**
- Winston or Pino for logging
- Sentry for error tracking
- New Relic or DataDog for monitoring
- AWS CloudWatch or similar

### 5. Dependency Security

**Regular Updates:**
```bash
# Check for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix

# Update dependencies
npm update
```

**Automated Tools:**
- Dependabot for GitHub
- Snyk for vulnerability scanning
- npm-check-updates

### 6. API Security

#### API Key Protection
```javascript
// For third-party API keys
const apiKey = process.env.EXTERNAL_API_KEY;
// Never expose in client-side code
```

#### Request Size Limits
```javascript
app.use(express.json({ limit: '10mb' }));
```

#### Response Headers
```javascript
// Remove sensitive headers
app.disable('x-powered-by');

// Add custom headers
app.use((req, res, next) => {
  res.setHeader('X-API-Version', '1.0');
  next();
});
```

### 7. Session Security

**Cookie Configuration:**
```javascript
{
  httpOnly: true,      // Prevent XSS
  secure: true,        // HTTPS only
  sameSite: 'strict',  // CSRF protection
  maxAge: 7 * 24 * 60 * 60 * 1000,
  signed: true         // Sign cookies
}
```

### 8. Database Query Security

**Parameterized Queries:**
```javascript
// Good - Uses Mongoose (parameterized)
User.findOne({ email: userEmail });

// Bad - Never do this
User.findOne({ email: req.body.email });
```

**Index Sensitive Fields:**
```javascript
userSchema.index({ email: 1 }, { unique: true });
```

### 9. Error Handling

**Production Error Response:**
```javascript
app.use((err, req, res, next) => {
  // Log full error server-side
  console.error(err.stack);
  
  // Send minimal info to client
  res.status(err.statusCode || 500).json({
    success: false,
    message: process.env.NODE_ENV === 'production' 
      ? 'Internal Server Error' 
      : err.message
  });
});
```

**Never expose:**
- Stack traces in production
- Database errors
- Internal paths
- Sensitive configuration

### 10. File Upload Security

**If implementing file uploads:**
```javascript
const multer = require('multer');

const upload = multer({
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB
  },
  fileFilter: (req, file, cb) => {
    // Whitelist file types
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type'), false);
    }
  }
});
```

## 🔍 Security Checklist

### Pre-Production
- [ ] All environment variables configured
- [ ] Strong JWT secret (32+ characters)
- [ ] HTTPS enabled
- [ ] Rate limiting configured
- [ ] MongoDB authentication enabled
- [ ] Input validation on all endpoints
- [ ] Error messages sanitized
- [ ] Dependencies updated
- [ ] Security headers configured
- [ ] CORS properly configured

### Regular Maintenance
- [ ] Monthly dependency updates
- [ ] Quarterly security audit
- [ ] Review access logs
- [ ] Check for suspicious patterns
- [ ] Update security policies
- [ ] Test backup restoration
- [ ] Review user permissions

## 🚀 Deployment Security

### Hosting Platform Recommendations
1. **Heroku** - Easy deployment with SSL
2. **AWS EC2** - Full control, requires configuration
3. **DigitalOcean** - Good balance of control and simplicity
4. **Vercel/Netlify** - For serverless functions

### Environment-Specific Settings

**Development:**
```env
NODE_ENV=development
DEBUG=true
```

**Production:**
```env
NODE_ENV=production
DEBUG=false
LOG_LEVEL=error
```

## 📞 Incident Response

### If Security Breach Occurs:
1. Immediately rotate all secrets (JWT, API keys)
2. Force logout all users (invalidate tokens)
3. Review access logs
4. Notify affected users
5. Document incident
6. Update security measures
7. Consider third-party security audit

## 📚 Additional Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [OWASP API Security Top 10](https://owasp.org/www-project-api-security/)
- [Node.js Security Checklist](https://blog.risingstack.com/node-js-security-checklist/)
- [Express.js Security Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)
- [MongoDB Security Checklist](https://docs.mongodb.com/manual/administration/security-checklist/)

## 🆘 Support

For security concerns or to report vulnerabilities:
- Email: security@yourdomain.com
- Do not publicly disclose vulnerabilities
- Follow responsible disclosure practices

---

**Remember**: Security is an ongoing process, not a one-time setup. Stay updated with the latest security practices and regularly audit your application.