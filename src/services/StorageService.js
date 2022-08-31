import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_BURNS_KEY = "@QRcontent";

class StorageService {
  async getBurns() {
    try {
      let burnsString = await AsyncStorage.getItem(STORAGE_BURNS_KEY);
      if (!burnsString) {
        return [];
      }
      //  Make sure editionId, burnId and rank are present at top level,
      // even if coming from previous version of app
      const works = JSON.parse(burnsString);
      let changed = false;
      const newWorks = works.map((b) => {
        if (b.editionId) {
          return b;
        }
        changed = true;
        console.debug(`Migrating data for ${b.burnId}`);
        return {
          burnInfo: b.burnInfo,
          burnId: b.burnInfo.editions[0].burns[0].id,
          editionId: b.burnInfo.editions[0].id,
          rank: b.burnInfo.editions[0].burns[0].rank,
          pubKey: b.pubKey,
          privRep: b.privRep,
        };
      });
      if (changed) {
        await AsyncStorage.setItem(STORAGE_BURNS_KEY, JSON.stringify(newWorks));
      }
      return newWorks;
    } catch (error) {
      console.error("Can't get burns from asyncstorage", error);
      return [];
    }
  }

  async addBurn(burnContent) {
    let burns = await this.getBurns();
    let existingBurn = burns.find(
      burn => burn.editionId === burnContent.editionId
              && burn.rank === burnContent.rank,
    );
    if (existingBurn) {
      burns = burns.filter(
        burn => burn.editionId !== burnContent.editionId
                || burn.rank !== burnContent.rank,
      );
    }
    burns.push(burnContent);
    await AsyncStorage.setItem(STORAGE_BURNS_KEY, JSON.stringify(burns));
  }

  async removeBurn({ editionId, rank }) {
    let burns = await this.getBurns();
    burns = burns.filter(
      burn => burn.editionId !== editionId || burn.rank !== rank,
    );
    await AsyncStorage.setItem(STORAGE_BURNS_KEY, JSON.stringify(burns));
  }

  clearStorage() {
    AsyncStorage.removeItem(STORAGE_BURNS_KEY);
  }
}

export default new StorageService();
