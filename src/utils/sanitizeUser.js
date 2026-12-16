const sanitizeUser = (user) => {
    const { name, email, role, permissions } = user;
    return {
        name,
        email,
        role,
        permissions
    }
}
module.exports = sanitizeUser;