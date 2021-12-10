import axios from 'axios'
import { fetchBurnsAction } from '../redux/action';
import crypto from 'crypto'


const ENDPOINT_BURNS = "http://34.65.132.136/api/v2/burn/1/1";

const ecdh = crypto.createECDH('secp256k1');
const pubKey = ecdh.generateKeys('hex');
console.log(pubKey)

export const fetchBurns = async (dispatch) => {        
    try {
        const response = await axios.get(ENDPOINT_BURNS);
        dispatch(fetchBurnsAction(response.data));
    } catch(e) {
        console.log('error requete', e);
    }
};