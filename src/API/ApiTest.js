import axios from 'axios'
import { fetchBurnsAction } from '../redux/action';
import crypto from 'crypto'



const ENDPOINT_BURNHOST = "http://3.250.90.248/api/v2/burnhost/0x000000000000000000000000000000000000000000000000000000020000005a";

export const burnHost = async (pubKey, signednonce,  burnId ) => {
    try {

        await axios.put("http://3.250.90.248/api/v2/burnhost/" + burnId ,{publickey: '0x' + pubKey, signednonce : signednonce});
        console.log('BUNRHOST OK ')
    } catch(e) {
        console.log('error requete', e);
    }
};

export const fetchBurns = async (dispatch, pubKey, signednonce, burnId) => {        
    try {
        await burnHost(pubKey, signednonce, burnId);
        const ENDPOINT = "http://3.250.90.248/api/v2/burncontent/";
        const response = await axios.get(ENDPOINT + burnId + "/" + "0x" + pubKey );
        dispatch(fetchBurnsAction(response.data));
        console.log('BURNCONTENT OK')
        console.log(response)

    } catch(e) {
        console.log('error requete', e);
    }
};

