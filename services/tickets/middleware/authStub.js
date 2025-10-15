// Simple auth stub for Tickets service
// In production you would verify JWT issued by Auth service.

exports.protect = (req, res, next) => {
  // Accept Authorization header `Bearer <token>` from Auth service if present.
  // For now simply allow requests through — replace with real verification if desired.
  next();
};
