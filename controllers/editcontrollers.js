const bcrypt = require("bcrypt");
const User = require("../model/usermodels");

const changepassword = async (req, res) => {
  try {
    const { email, currentPass, newPass } = req.body;
    const user = await User.findOne({ email });
    console.log(user)
    const comparepass = await bcrypt.compare(currentPass, user.password);
    if (!comparepass)
      return res.status(401).json({
        message: "password incorrect",
        code: 401,
      });

      const salt = await bcrypt.genSalt(10)
      const hashPassword = await bcrypt.hash(newPass, salt)
      user.password = hashPassword
      await user.save()

      res.status(200).json({
        message:"password changed succesfully",
        code:200,
      })
    }
   
  catch (error) {
    res.status(500).json({
        message:"Internal server error",
        code:500
    })
  }
}

module.exports = changepassword
