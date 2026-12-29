import db from "../models";
const getUserList = async (req, res) => {
  // req: dữ liệu từ client (browser) gửi lên cho server
  // res: server trả về cho client
  // Mã mặc định:200
  try {
    const userList = await db.User.findAll();
    return res.json({
      success: true,
      data: userList,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      data: [],
    });
  }
};

const getUserById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const user = await db.User.findByPk(id);
    if (user)
      return res.json({
        success: true,
        data: user,
      });
    else {
      return res.status(404).json({
        success: false,
        data: {},
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      data: {},
    });
  }
};
const register = async (req, res) => {
  try {
    // 1. Email has ealready existed => error
    // 2. Create user
    // How to get value
    // req.body => Lấy thông tin mà người dùng gửi lên server
    const { firstName, lastName, email } = req.body;
    // Object Destructuring

    const user = await db.User.findOne({ where: { email } });
    if (user) {
      return res.status(400).json({
        success: false,
        message: "Email has already existed",
      });
    } else {
      const createdUser = await db.User.create({
        firstName,
        lastName,
        email,
      });
      return res.status(201).json({
        success: true,
        data: createdUser,
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
const deleteUser = async (req, res) => {
  try {
    const id = Number(req.params.id);
    // 1. Tìm xem có người dùng thuộc id đó ko => có => xóa
    const user = await db.User.findByPk(id);
    if (user) {
      await db.User.destroy({ where: { id: user.id } });
      return res.json({
        success: true,
        message: "Delete User Successfully !",
      });
    } else {
      return res.status(400).json({
        success: false,
        message: "User not found !",
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
const updateUser = async (req, res) => {
  try {
    const { firstName, lastName, email } = req.body;
    const id = Number(req.params.id);
    const user = await db.User.findByPk(id);
    if (user) {
      const updatedUser = await user.update({ firstName, lastName, email });
      return res.json({
        success: true,
        data: updatedUser,
      });
    } else {
      return res.status(400).json({
        success: true,
        message: "User Not Found",
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
export { getUserList, getUserById, register, deleteUser, updateUser };
