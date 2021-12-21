import axios from 'axios'
import { fetchBurnsAction } from '../redux/action';
import crypto from 'crypto'

const pubKeyTest = '0x'+'0476645ad082b845abebeecb4ad653e4b7f35376401c0b3c9c537dee4824770e6f4cbab0f37176ff93d90dd4b5cfc53eb924e5a9c078f59d0175ccb2dbd181ae56';
const burnId = '0x000000000000000000000000000000000000000000000000000000020000005a';
const ENDPOINT_BURNS = "http://3.250.90.248/api/v2/burncontent/" + burnId + "/" + pubKeyTest;

const data = {
    'publickey': "0x0476645ad082b845abebeecb4ad653e4b7f35376401c0b3c9c537dee4824770e6f4cbab0f37176ff93d90dd4b5cfc53eb924e5a9c078f59d0175ccb2dbd181ae56",
    'signednonce': "0x03333cd28962cfa019e345c6c493b5e51c49b516ba381713227e406f9fa12b608b22bd5f8e3d71be640b51c3611a20efe1c78e3d8359d42d510528acd205be72c1d9186be1435335bac7f49a189a00e74b16b9c64561bd1e7e2e2bede639e523-0x7e4329a81e4d655d41a4965a8eaaed91e4f1005c6bbf3e80e78e23819eea7b5b2dec0c2695617447bbc3a7e0ab3fa381f02244e016986cbeb3f2839ed669b9891b"
  };

const ENDPOINT_BURNHOST = "http://3.250.90.248/api/v2/burnhost/0x000000000000000000000000000000000000000000000000000000020000005a";

export const burnHost = async (pubKey, signednonce,  burnId ) => {
    try {
        console.log(data)
        const pubkeyString = pubKey.toString()
        const signednonceString = signednonce.toString()
        console.log(signednonceString)
        await axios.put(ENDPOINT_BURNHOST,{publickey: '0x' + pubkeyString, signednonce : '0x8be304ae401be5d050d8310b46c13b98f1ca3903719f5a38ea576f843573ccbb4eb97bbc0e5cc18cccc62be821569d34ed1a50de27b16b8d208cdb9b8f2717e574856ab2635df73b09363bd6398365c4b077c7b81810cb316b7981e791d65a53-0x9c101ccb2c24541ff32b22f4a4ffbf746403279552de5185c76ad3bd01a719d7189106bf09a48e2c17d7bdeebc5b00dfab8f7dc10b47b77c3844e059da6cd6ce1c'});
        console.log('IS OK ')
    } catch(e) {
        console.log('error requete', e);
    }
};

export const fetchBurns = async (dispatch, pubKey, signednonce, burnId) => {        
    try {
        const pubkeyString = pubKey.toString()
        const response = await axios.get("http://3.250.90.248/api/v2/burncontent/" + "0x000000000000000000000000000000000000000000000000000000020000005a" + "/" + '0x' + pubkeyString);
        dispatch(fetchBurnsAction(response.data));
        console.log(response)

    } catch(e) {
        console.log('error requete', e);
    }
};

