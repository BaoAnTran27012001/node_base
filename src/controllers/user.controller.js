import db from "../models";
const getUserList = async (req, res) => {
  // req: dữ liệu từ client (browser) gửi lên cho server
  // res: server trả về cho client
  try {
    const userList = await db.User.findAll();
    return res.json({
      success: true,
      data: userList,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Cannot get user list",
    });
  }
  // Mã mặc định:200
};
export { getUserList };
