const bcrypt = require("bcryptjs")
const Users = require("../model/usermodels");

const createuser = async (req, res) => {
  try {

    const {name,email,password} = req.body

    const salt = await bcrypt.genSalt(10)
    const hashpassword = await bcrypt.hash(password,salt)

    const user = await Users.create({
      name,
      email,
      password: hashpassword
    })
    res.status(201).json({
      message: "user create successfully",
      code: 201,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      message: "user not create",
      code: 500,
      error: error.message,
    });
  }
};

const getuser = async (req, res) => {
  try {
    const user = await Users.find();
    res.status(200).json({
      message: "user fetched",
      code: 200,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      message: "user not fetched",
      code: 500,
      error: error.message,
    });
  }
};

const loginuser = async(req,res) =>{

   try {
    const {email, password} = req.body
      
        const user = await Users.findOne({email})
        if(!user)return res.status(401).json({
          message:"email not exist",
          code:401,
    
        })
        const ismatch = await bcrypt.compare(password,user.password)

        if(!ismatch)return res.status(401).json({
          message:"wrong password",
          code:401,
        })

    res.status(200).json({
        message: "User login Succesfully",
        code:200,
        data:user
    })
   } catch (error) {
    
    res.status(500).json({
        message: "Internal Server Error",
        error:error.message,
    })
   }

}
const deluser = async(req,res) =>{

   try {
        const user = await Users.findOneAndDelete(
            {_id:req.params.id}
        )

    res.status(200).json({
        message: "User Deleted Succesfully",
        code:200,
        data:user
    })
   } catch (error) {
    
    res.status(500).json({
        message: "Internal Server Error",
        error:error.message,
    })
   }

}

const changepassword = async (req, res) => {
  try {
    const { email, currentPass, newPass } = req.body;
    const user = await Users.findOne({ email });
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

module.exports = {
  createuser,
  getuser,
  loginuser,
  deluser,
  changepassword
 
};
