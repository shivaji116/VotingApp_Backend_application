const express=require('express');
const router=express.Router();
const User=require('../models/user');
const Candidate=require('../models/candidate');
const {jwtAuthMiddleWare}=require('../jwt');

//check admin role
const checkAdminRole=async (userId)=>{
    try{
        const user=await User.findById(userId);
    return user && user.role === 'admin'
    }catch(err){
        return false;
    }
}

//route to add a new Candidate (POST)
router.post('/',jwtAuthMiddleWare,async(req,res)=>{
    try{
        if(!await checkAdminRole(req.user.id)){
            return  res.status(403).json({error:'user does not have admin role'});
        }
        const data=req.body //assuming the req body contains the candidate data

        //create a newCandidate decument using mongoose model
        const newCandidate=new Candidate(data);

        //save the new person to the database
        const response=await newCandidate.save();
        console.log('data saved');
        res.status(200).json({response:response})
    }catch(err){
        console.log(err);
        res.status(500).json({error:'Internal server error'});
    }
})

//update existing candidate data (PUT)
router.put('/:candidateID', jwtAuthMiddleWare,async (req, res) => {
  try {
    if (!(await checkAdminRole(req.user.id)))
      return res.status(403).json({ message: 'user has not admin role' });

    const candidateID = req.params.candidateID; // Extract the id from the URL parameter
    const updatedCandidateData = req.body; // Updated data for the person

    const response = await Candidate.findByIdAndUpdate(candidateID, updatedCandidateData, {
      new: true, // Return the updated document
      runValidators: true, // Run Mongoose validation
    });

    if (!response) {
      return res.status(404).json({ error: 'Candidate not found' });
    }

    console.log('candidate data updated');
    res.status(200).json(response);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

//delete existing candidate data (PUT)
router.delete('/:candidateID', jwtAuthMiddleWare,async (req, res) => {
  try {
    if (!(await checkAdminRole(req.user.id)))
      return res.status(403).json({ message: 'user has not admin role' });

    const candidateID = req.params.candidateID; // Extract the id from the URL parameter

    const response = await Candidate.findByIdAndDelete(candidateID)

    if (!response) {
      return res.status(404).json({ error: 'Candidate not found' });
    }

    console.log('candidate  deleted');
    res.status(200).json(response);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

//lets start voting
router.post('/vote/:candidateId', jwtAuthMiddleWare,async (req, res) => {
    //no admin can vote
    //user can only vote once
  const candidateId = req.params.candidateId;
  const userId = req.user.id;

    try{
        //find the candidate document with specified candidateId
        const candidate=await Candidate.findById(candidateId);
        if(!candidate){
            return res.status(404).json({message:'Candidate not found'})
        }
        const user=await User.findById(userId);
        if(!user){
            return res.status(404).json({message:'user not found'});

        }
        if(user.isVoted){
          return res.status(400).json({message:'you have alreday voted'});
        }
        if(user.role=='admin'){
          return res.status(403).json({message:'admin is not allowed '});
        }

        //update the candidate document to record the vote
        candidate.votes.push({user:userId});
        candidate.voteCount++;
        await candidate.save();

        //update the user document
        user.isVoted=true;
        await user.save();

        res.status(200).json({message:'vote recorded sucessfully'})

    }catch(err){
           console.log(err);
           res.status(500).json({error:'Internal Server Error'}) 
    }
})

//vote count
router.get('/vote/count',async (req,res)=>{
    try{
        //find all candidates and sortthem
        const candidates=await Candidate.find().sort({voteCount:'desc'});

        //map the candiadate to only return their name and votecount
        const voteRecord=candidates.map((data)=>{
                return{
                    name:data.name,
                    party:data.party,
                    count:data.voteCount
                }
        });
        return res.status(200).json(voteRecord)

    }catch(err){
        console.log(err);
        res.status(500).json({error:'Internal server error'})
    }
})

// Get list of candidates
router.get('/', async (req, res) => {
  try {
    const candidates = await Candidate.find();
    res.status(200).json(candidates);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});




module.exports = router;



