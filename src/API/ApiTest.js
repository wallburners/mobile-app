import axios from 'axios'
import { fetchBurnsAction } from '../redux/action';
import crypto from 'crypto'

const pubKeyTest = '0x'+'0476645ad082b845abebeecb4ad653e4b7f35376401c0b3c9c537dee4824770e6f4cbab0f37176ff93d90dd4b5cfc53eb924e5a9c078f59d0175ccb2dbd181ae56';
const burnId = '0x0000000000000000000000000000000000000000000000000000000200000054';
const ENDPOINT_BURNS = "http://3.250.90.248/api/v2/burncontent/" + burnId + "/" + pubKeyTest;

const data = {
    'publickey': "0x0476645ad082b845abebeecb4ad653e4b7f35376401c0b3c9c537dee4824770e6f4cbab0f37176ff93d90dd4b5cfc53eb924e5a9c078f59d0175ccb2dbd181ae56",
    'signednonce': "0x03333cd28962cfa019e345c6c493b5e51c49b516ba381713227e406f9fa12b608b22bd5f8e3d71be640b51c3611a20efe1c78e3d8359d42d510528acd205be72c1d9186be1435335bac7f49a189a00e74b16b9c64561bd1e7e2e2bede639e523-0x7e4329a81e4d655d41a4965a8eaaed91e4f1005c6bbf3e80e78e23819eea7b5b2dec0c2695617447bbc3a7e0ab3fa381f02244e016986cbeb3f2839ed669b9891b"
  };
const ENDPOINT_BURNHOST = "http://3.250.90.248/api/v2/burnhost/0x0000000000000000000000000000000000000000000000000000000200000054";

export const burnHost = async () => {
    try {
        console.log(data)
        await axios.put(ENDPOINT_BURNHOST,{data});

    } catch(e) {
        console.log('error requete', e);
    }
};

export const fetchBurns = async (dispatch, pubkey, signednonce, burnId) => {        
    try {
        console.log('lID cest ' + burnId)
        console.log('le nonce ' + signednonce )
        const response = await axios.get(ENDPOINT_BURNS);
        dispatch(fetchBurnsAction(response.data));
        console.log(response)

    } catch(e) {
        console.log('error requete', e);
    }
};

