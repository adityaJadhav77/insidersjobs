import jwt from "jsonwebtoken";

// generate a token for each new company that is registered
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

export default generateToken;
