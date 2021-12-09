import axios from 'axios'
import { fetchBurnsAction } from '../redux/action';


const ENDPOINT_BURNS = "http://34.65.132.136/api/v2/burn/1/1";


export const fetchBurns = async (dispatch) => {        
    try {
        const response = await axios.get(ENDPOINT_BURNS);
        dispatch(fetchBurnsAction(response.data));
        console.log(response)

    } catch(e) {
        console.log('error requete', e);
    }
};