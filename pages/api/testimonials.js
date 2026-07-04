import {connectToDb} from '../../lib/connectdb'


export default async function handler(req,res){
    if(req.method !== 'GET'){
        res.setHeader('Allow', ['GET'])
        return res.status(405).json({error: 'Method not allowed'})
    }
    try{

        const {mongoClient} = await connectToDb();

        const db = mongoClient.db('vercel-integrate');
        const collection = db.collection('testimonial');

        const results = await collection.find({}).toArray();
        return res.status(200).json(results)
    }catch(e){
        console.error('Connection error: on api ', e)
        return res.status(500).json({error: 'Internal server error'})
    }
}