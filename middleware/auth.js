// Authentication Middleware

//  Only allow logged-in users
module.exports.ensureLoggedIn = function (req, res, next) {
    if (!req.session.user) {
        return res.redirect("/login");
    }
    next();
};

// Only the movie owner can edit/delete
module.exports.ensureOwner = function (req, res, next) {
    if (req.movie && req.movie.createdBy != req.session.user._id) {
        return res.status(403).render("not_allowed");
    }
    next();
};
