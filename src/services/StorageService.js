import AsyncStorage from "@react-native-async-storage/async-storage";
import burnService from "./BurnService";

const STORAGE_BURNS_KEY = "@QRcontent";

class StorageService {
  async getBurns() {
    try {
      let burnsString = await AsyncStorage.getItem(STORAGE_BURNS_KEY);
      if (!burnsString) {
        return [];
      }
      return JSON.parse(burnsString);
    } catch (error) {
      console.error("Can't get burns from asyncstorage", error);
      return [];
    }
  }

  async addBurn(burnContent) {
    let burns = await this.getBurns();
    let existingBurn = burns.find(burn => burn.burnId === burnContent.burnId);
    if (existingBurn) {
      await burnService.removeFiles(burnContent.burnId);
      burns = burns.filter(burn => burn.burnId !== burnContent.burnId);
    }
    burns.push(burnContent);
    await AsyncStorage.setItem(STORAGE_BURNS_KEY, JSON.stringify(burns));
  }

  async removeBurn(burnId) {
    let burns = await this.getBurns();
    burns = burns.filter(burn => burn.burnId !== burnId);
    await AsyncStorage.setItem(STORAGE_BURNS_KEY, JSON.stringify(burns));
  }

  clearStorage() {
    AsyncStorage.removeItem(STORAGE_BURNS_KEY);
  }
}

export default new StorageService();
