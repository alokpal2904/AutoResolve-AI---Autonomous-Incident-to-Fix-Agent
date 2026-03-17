export const mockIncident = {
  id: "INC-2847",
  severity: "P0" as const,
  service: "Python Service",
  status: "Fix Generated" as const,
  reportedAt: "2026-03-14T09:23:15Z",
  title: "NullPointerException in user authentication flow",
  affectedUsers: 1247,
  errorMessage: "TypeError: Cannot read property 'userId' of undefined",
  stackTrace: `Traceback (most recent call last):
  File "/app/services/auth/login.py", line 42, in authenticate_user
    user_id = session_data.get('userId')
  File "/app/utils/session.py", line 18, in get
    return self.data[key]
TypeError: 'NoneType' object is not subscriptable

During handling of the above exception, another exception occurred:

  File "/app/api/routes/auth.py", line 87, in handle_login
    result = authenticate_user(request.session)
  File "/app/services/auth/login.py", line 45, in authenticate_user
    raise AuthenticationError("Session validation failed")
AuthenticationError: Session validation failed`,
  rootCauseGraph: {
    nodes: [
      { id: "1", type: "endpoint", label: "/api/auth/login", status: "error" },
      { id: "2", type: "service", label: "Auth Service", status: "error" },
      { id: "3", type: "function", label: "authenticate_user()", status: "error" },
      { id: "4", type: "bug", label: "Missing null check", status: "error" },
    ],
    edges: [
      { id: "e1-2", source: "1", target: "2" },
      { id: "e2-3", source: "2", target: "3" },
      { id: "e3-4", source: "3", target: "4" },
    ],
  },
  originalCode: `def authenticate_user(session):
    """Authenticate user from session data"""
    try:
        user_id = session_data.get('userId')
        user = User.query.filter_by(id=user_id).first()
        
        if not user:
            raise AuthenticationError("User not found")
            
        return {
            'success': True,
            'user': user.to_dict()
        }
    except Exception as e:
        logger.error(f"Authentication failed: {str(e)}")
        raise AuthenticationError("Session validation failed")`,
  fixedCode: `def authenticate_user(session):
    """Authenticate user from session data"""
    try:
        # Fix: Add null check for session_data
        if session is None or not hasattr(session, 'data'):
            raise AuthenticationError("Invalid session")
            
        session_data = session.data
        if session_data is None:
            raise AuthenticationError("Session data is empty")
        
        user_id = session_data.get('userId')
        if user_id is None:
            raise AuthenticationError("User ID not found in session")
            
        user = User.query.filter_by(id=user_id).first()
        
        if not user:
            raise AuthenticationError("User not found")
            
        return {
            'success': True,
            'user': user.to_dict()
        }
    except Exception as e:
        logger.error(f"Authentication failed: {str(e)}")
        raise AuthenticationError("Session validation failed")`,
  tests: {
    before: [
      { name: "test_valid_session_authentication", status: "failed" as const },
      { name: "test_invalid_user_id", status: "failed" as const },
      { name: "test_missing_session_data", status: "failed" as const },
      { name: "test_user_not_found", status: "passed" as const },
    ],
    after: [
      { name: "test_valid_session_authentication", status: "passed" as const },
      { name: "test_invalid_user_id", status: "passed" as const },
      { name: "test_missing_session_data", status: "passed" as const },
      { name: "test_user_not_found", status: "passed" as const },
    ],
    coverage: {
      before: 65,
      after: 92,
    },
  },
  aiExplanation: {
    rootCause: "The authentication flow fails because the code attempts to access 'session_data' without first verifying that the session object exists and has the required data attribute. When a null or malformed session is passed, the code throws a TypeError.",
    reasoning: "The stack trace shows that the error occurs at line 42 where we try to call .get() on session_data. The variable session_data is never defined in the original code, suggesting it should be derived from the session parameter. Additionally, there's no validation to ensure the session object is valid before accessing its properties.",
    fixLogic: "The fix implements a defensive programming approach by adding multiple validation layers:\n1. Check if session exists and has the 'data' attribute\n2. Verify session.data is not None\n3. Validate that userId exists in the session data\n\nThese checks prevent the TypeError and provide clear error messages for debugging.",
    riskAssessment: "Low risk. The fix adds validation without changing the core logic. All existing tests pass, and new edge cases are now handled gracefully.",
  },
  confidence: 94,
  riskLevel: "low" as const,
  timeline: [
    { time: "08:45", event: "Deployment v2.4.1", type: "deployment" as const },
    { time: "09:23", event: "First Error Detected", type: "error" as const },
    { time: "09:24", event: "Incident Created", type: "detection" as const },
    { time: "09:26", event: "AI Analysis Started", type: "analysis" as const },
    { time: "09:28", event: "Fix Generated", type: "fix" as const },
    { time: "09:30", event: "Tests Validated", type: "validation" as const },
  ],
};

export const incidentsList = [
  {
    id: "INC-2847",
    severity: "P0" as const,
    service: "Python Service",
    status: "Fix Generated" as const,
    title: "NullPointerException in user authentication flow",
    reportedAt: "2026-03-14T09:23:15Z",
    affectedUsers: 1247,
  },
  {
    id: "INC-2846",
    severity: "P1" as const,
    service: "Node Service",
    status: "Investigating" as const,
    title: "Memory leak in WebSocket connection handler",
    reportedAt: "2026-03-14T08:15:32Z",
    affectedUsers: 423,
  },
  {
    id: "INC-2845",
    severity: "P2" as const,
    service: "Python Service",
    status: "Resolved" as const,
    title: "Slow database query in analytics endpoint",
    reportedAt: "2026-03-14T07:42:18Z",
    affectedUsers: 89,
  },
  {
    id: "INC-2844",
    severity: "P0" as const,
    service: "Node Service",
    status: "Resolved" as const,
    title: "API gateway timeout on payment processing",
    reportedAt: "2026-03-14T06:12:45Z",
    affectedUsers: 2103,
  },
  {
    id: "INC-2843",
    severity: "P1" as const,
    service: "Python Service",
    status: "Fix Generated" as const,
    title: "Race condition in distributed cache update",
    reportedAt: "2026-03-13T22:38:21Z",
    affectedUsers: 634,
  },
];
