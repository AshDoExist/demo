const Patient = require("../models/Patient");
const Counter = require("../models/Counter");

exports.createPatient = async (req,res) => {

  try {

    const counter = await Counter.findOneAndUpdate(
      { id: "patientId" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );

    const patient = new Patient({
      patientId: counter.seq,
      ...req.body
    });

    await patient.save();

    res.status(201).json(patient);

  } catch(error){

    res.status(500).json({message:error.message});

  }

};

exports.getPatients = async(req,res)=>{

  try{

    const patients = await Patient.find().sort({patientId:1});

    res.status(200).json(patients);

  }catch(error){

    res.status(500).json({message:error.message});

  }

};

exports.getPatientById = async(req,res)=>{

  try{

    const patient = await Patient.findOne({patientId:req.params.id});

    if(!patient){
      return res.status(404).json({message:"Patient not found"});
    }

    res.json(patient);

  }catch(error){

    res.status(500).json({message:error.message});

  }

};

exports.updatePatient = async(req,res)=>{

  try{

    const patient = await Patient.findOneAndUpdate(
      {patientId:req.params.id},
      req.body,
      {new:true}
    );

    res.json(patient);

  }catch(error){

    res.status(500).json({message:error.message});

  }

};

exports.deletePatient = async(req,res)=>{

  try{

    await Patient.findOneAndDelete({patientId:req.params.id});

    res.json({message:"Patient deleted"});

  }catch(error){

    res.status(500).json({message:error.message});

  }

};

exports.searchPatient = async(req,res)=>{

  try{

    const patients = await Patient.find({
      fullName:{$regex:req.query.name,$options:"i"}
    });

    res.json(patients);

  }catch(error){

    res.status(500).json({message:error.message});

  }

};