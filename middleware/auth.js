const { getUser } = require("../services/auth");

async function restrictedToOnlyLoggedinUser(req, res, next) {
  const userUid = req.cookies?.uid;
  if (!userUid) return res.redirect("/login");
  const user = getUser(userUid);
  if (!user) return res.redirect("/login");
  req.user = user;
  next();
}

async function SpecificToUser(req, res, next) {
  const userUid = req.cookies?.uid;
  const user = getUser(userUid);

  req.user = user;
  next();
}

module.exports = { restrictedToOnlyLoggedinUser,SpecificToUser };
