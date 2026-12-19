const buildUserResponse = (user) => {
    const { id, name, email, role, permissions } = user;
    return {
        id,
        name,
        email,
        role,
        permissions
    }
}
module.exports = buildUserResponse;