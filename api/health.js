const { handlePreflight, methodNotAllowed, sendJson, setCorsHeaders } = require('./_lib/http');

module.exports = async function handler(req, res) {
  if (handlePreflight(req, res)) {
    return;
  }

  setCorsHeaders(res);

  if (req.method !== 'GET') {
    return methodNotAllowed(res, ['GET', 'OPTIONS']);
  }

  return sendJson(res, 200, {
    status: 'OK',
    message: 'Backend is running',
  });
};
