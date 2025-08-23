const {
  createUser,
  loginUser,
  deleteUser,
} = require("../../repositories/auth");
const { asyncHandler } = require("../../utils/asyncHandler/index");
const ApiResponse = require("../../utils/apiResponse/index");

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const result = await createUser(name, email, password);

  const { message, data, statusCode } = result;

  return res
    .status(statusCode)
    .json(new ApiResponse(statusCode, data, message));
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const result = await loginUser(email, password);

  const { message, statusCode, data } = result;

  return res
    .status(statusCode)
    .json(new ApiResponse(statusCode, data, message));
});

exports.deleteUser = asyncHandler(async (req, res) => {
  const { email, id } = req.body;

  const result = await deleteUser(email, id);

  const { message, statusCode, data } = result;

  return res
    .status(statusCode)
    .json(new ApiResponse(statusCode, data, message));
});


