import {getTestimonials} from '../../lib/testimonials'


export default async function handler(req,res){
    try{
        const results = await getTestimonials();
        res.status(200).json(results)
    }catch(e){
        console.log('Connection error: on api ', e)
    }
}