const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

const generateVerificationCode = () => {
  const randomNumber = Math.floor(100000 + Math.random() * 900000);
  return randomNumber;
};

const generateHashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  return hash;
};

const signUp = async (req, res) => {
  const { name, email, password, phone } = req.body;
  if (!name || !email || !password || typeof phone !== "string" || !phone.trim()) {
    res.status(400).json({ message: "Please fill all details" });
    return;
  }
  const isUserExist = await userModel.findOne({ email });
  if (isUserExist) {
    res.status(409).json({ message: "User already exists" });
    return;
  } else {
    try {
      const hashedPassword = await generateHashPassword(password);
      const userData = await userModel.create({
        name,
        email,
        phone: phone.trim(),
        password: hashedPassword,
      });
      res.status(200).json({ message: "Signup successfull" });
    } catch (error) {
      console.log("Error !");
      console.log(error);
      res
        .status(500)
        .json({ message: "Some error occured while creating the account !" });
    }
  }
};

const signIn = async (req, res) => {
  const { email, password } = req.body;
  console.log(email);
  if (!email || !password) {
    res.status(401).json({ message: "email or password is missing !" });
  }
  const userData = await userModel.findOne({ email: email });
  if (!userData) return res.status(404).json({ message: "User not found" });
  console.log(userData);
  const isPasswordMatch = await bcrypt.compare(password, userData.password);
  console.log(userData);
  if (!isPasswordMatch) {
    return res.status(400).json({ message: "Password is wrong !" });
  } else {
    const token = jwt.sign({ userId: userData._id }, process.env.SECRETKEY, {
      expiresIn: "2h",
    });

    // res.cookie("authToken", token, {
    //   httpOnly: true,
    //   secure: process.env.NODE_ENV === "production",
    //   maxAge: 3600000,
    // });
    return res.status(200).json({ token, role: userData.role });
  }
};

const sendVerifyOtp = async(req, res) => {
  const { email } = req.body;
  const userDetail = await userModel.findOne({email:email})
  if(userDetail.isAccountVerified){
    return res.status(400).json({message:"Already Verified"})
  }

  
};

module.exports = { signUp, signIn };
