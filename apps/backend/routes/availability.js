const express = require('express');
const router = express.Router();
const db = require('../db/db.js');

/*
- put rewquest body in variable*

- create new object exracting from request body*

- make an array named required for required data or any other way to make sure data is valid
  and none is missing.

  http://localhost:3000/api/availability
  http://localhost:3001/availability


-

*/
console.log('router');

router.get('/availability', async (req, res) =>{
try{
  console.log('working get avvaiibility');
const data = await db('time_slots').select('*');

console.log('availability backend page', data);

 res.status(200).json(data);

}catch(err){
console.error('response error', err);

res.status(500).json({error:'fail to retrieve availability'});
}
});




router.post('/availability', async (req, res) => {
  const data = req.body
  console.log('data on post availability',data);
  try{
    const required = [
      'start_time',
      'end_time',
      'is_active'
    ]

    console.log('check 1');

    const missingFields = required.filter(f =>
      data[f]=== null ||
      data[f] === undefined ||
      data[f] === ''
    );

        console.log('check 2');


    if(missingFields.length){
      return res.status(400).json({error:`missing required fields: ${missingFields.join(',')}`})
    }

        console.log('check 3', data, typeof data);

    const query = await db('time_slots')
    .insert(data)
    .returning('*');

        console.log('check 4');
    return res.status(201).json(query);

    console.log('new request', query);
        console.log('check 5');

  }catch(err){
    console.error(err);
  }
});





router.delete('/availability/:id', async (req,res) => {
  try{
const {id} = req.params;

const deletedRows = await db('time_slots').
where({id}).
delete();

if(deletedRows === 0)return res.status(404).json({
    message: 'Availability not found.'
});

res.status(200).json({
  message: 'Availability deleted successfully.'
});
    console.log('deleted now');

  } catch(err){
console.error(err);
res.status(500).json({
error:'Internal server error.'
});
  }
});


module.exports = router
