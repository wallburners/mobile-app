import axios from 'axios'
import { fetchBurnsAction } from '../redux/action';
import crypto from 'crypto'

const pubKeyTest = '0x'+'0476645ad082b845abebeecb4ad653e4b7f35376401c0b3c9c537dee4824770e6f4cbab0f37176ff93d90dd4b5cfc53eb924e5a9c078f59d0175ccb2dbd181ae56';
const burnId = '0x0000000000000000000000000000000000000000000000000000000200000055';
const ENDPOINT_BURNS = "http://3.250.90.248/api/v2/burncontent/" + burnId + "/" + pubKeyTest;

export const fetchBurns = async (dispatch, pubKey, QRdata) => {        
    try {
        const response = await axios.get(ENDPOINT_BURNS);
        dispatch(fetchBurnsAction(response.data));
        console.log(response)

    } catch(e) {
        console.log('error requete', e);
    }
};

