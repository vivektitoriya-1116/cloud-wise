module.exports = (req, res) => res.status(200).json({
  roll_no: "2500320101334",
  problem: 2,
  commit: (process.env.VERCEL_GIT_COMMIT_SHA || "local").slice(0, 7)
});
