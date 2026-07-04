import {connectToDb} from './connectdb'

const DB_NAME = 'vercel-integrate';
const COLLECTION_NAME = 'testimonial';

export async function getTestimonials(){
    const {mongoClient} = await connectToDb();
    const db = mongoClient.db(DB_NAME);
    const collection = db.collection(COLLECTION_NAME);
    return collection.find({}).toArray();
}
