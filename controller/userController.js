// let users = [
//   {
//     id: 1,
//     title: "hello",
//     name: "priyanka",
//   },
// ];
// const getUsers = (req, res) => {
//   res.json(users);
// };

// const readUsers = (req, res) => {
//   const user = req.body;
//   user.id = users.length + 1;
//   users.push(user);

//   res.json({
//     message: "user created",
//     user,
//   });
// };

// const updateUserById = (req, res) => {
//   const id = Number(req.params.id);
//   const findUser = users.find((ele) => ele.id === id);

//   if (!findUser) {
//     return res.json({ message: "user not found" });
//   }
//   findUser.title = req.body.title;
//   findUser.name = req.body.name;

//   res.json({
//     message: "User updated",
//     findUser,
//   });
// };

// const readUserById = (req, res) => {
//   const id = Number(req.params.id);
//   const findUser = users.find((ele) => ele.id === id);

//   if (!findUser) {
//     return res.json({ message: "user not found" });
//   }

//   res.json(findUser);
// };

// const deleteByUserId = (req, res) => {
//   const id = Number(req.params.id);
//   users = users.filter((ele) => ele.id !== id);
//   res.json({ message: "User deleted" });
// };

// module.exports = {
//   getUsers,
//   readUsers,
//   updateUserById,
//   readUserById,
//   deleteByUserId,
// };
//******************mongo********************** */
const UserModel = require("../models/userMode");

const getUsers = async (req, res) => {
  const user = await UserModel.find();
  res.json(user);
};

const readUsers = async (req, res) => {
  const user = await UserModel.create({
    title: req.body.title,
    name: req.body.name,
  });

  res.json({
    message: "User created",
    user,
  });
};

const updateUserById = async (req, res) => {
  const user = await UserModel.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json({ message: "user model updated", user });
};

const readUserById = async (req, res) => {
  const user = await UserModel.findById(req.params.id);
  res.json(user);
};

const deleteByUserId = async (req, res) => {
  const user = await UserModel.findByIdAndDelete(req.params.id);
  res.json({
    message: "user record deleted",
    user,
  });
};

module.exports = {
  getUsers,
  readUsers,
  updateUserById,
  readUserById,
  deleteByUserId,
};
