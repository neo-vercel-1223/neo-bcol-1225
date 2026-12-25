module.exports = (req, res) => {
  res.setHeader('content-type', 'application/json');
  res.setHeader('cache-control', 'no-store');
  res.end(JSON.stringify({
    commitRef: process.env.VERCEL_GIT_COMMIT_REF || null,
    env: process.env.VERCEL_ENV || null,
    url: process.env.VERCEL_URL || null,
    branchUrl: process.env.VERCEL_BRANCH_URL || null,
    projectProdUrl: process.env.VERCEL_PROJECT_PRODUCTION_URL || null,
    commitSha: process.env.VERCEL_GIT_COMMIT_SHA || null,
    host: req.headers.host || null,
    cookie: req.headers.cookie || null,
    op: req.query && req.query.op ? req.query.op : null
  }));
};
