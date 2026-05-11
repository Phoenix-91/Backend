import { asyncHandler0 } from '../utils/asyncHandler.js';

const registerUser = asyncHandler0(async (req, res) => {
  // middleware logic goes here
  res.status(200).json({ message: 'ok' });
});

export { registerUser };