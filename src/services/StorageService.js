import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_BURNS_KEY = "@QRcontent";
const STORAGE_BOOKMARKS_KEY = "@Bookmarks";
const STORAGE_CURRENT_PAGE_KEY = "@CurrentPage";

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

  async getBookmarks(ePubFile) {
    let bookmarksString = await AsyncStorage.getItem(STORAGE_BOOKMARKS_KEY);
    if (!bookmarksString) {
      return [];
    }
    const allBookmarks = JSON.parse(bookmarksString);
    return allBookmarks[ePubFile] ?? [];
  }

  async addBookmark(ePubFile, bookmark) {
    let bookmarksString = await AsyncStorage.getItem(STORAGE_BOOKMARKS_KEY);
    const allBookmarks = bookmarksString ? JSON.parse(bookmarksString) : {};
    if (!allBookmarks[ePubFile]) {
      allBookmarks[ePubFile] = [];
    }
    allBookmarks[ePubFile].push(bookmark);
    await AsyncStorage.setItem(STORAGE_BOOKMARKS_KEY, JSON.stringify(allBookmarks));
    return allBookmarks[ePubFile];
  }

  async removeBookmark(ePubFile, bookmark) {
    let bookmarksString = await AsyncStorage.getItem(STORAGE_BOOKMARKS_KEY);
    if (!bookmarksString) {
      console.error("No bookmarks found in storage");
      return [];
    }
    const allBookmarks = JSON.parse(bookmarksString);
    if (!allBookmarks[ePubFile]) {
      console.error(`No bookmarks found for ePub file: ${ePubFile}`);
      return [];
    }
    allBookmarks[ePubFile] = allBookmarks[ePubFile].filter(
      b => b?.start.cfi !== bookmark?.start.cfi
           || b?.end.cfi !== bookmark?.end.cfi,
    ).filter(b => b !== undefined && b !== null);
    await AsyncStorage.setItem(STORAGE_BOOKMARKS_KEY, JSON.stringify(allBookmarks));
    return allBookmarks[ePubFile];
  }

  async getCurrentPage(ePubFile) {
    let currentPageString = await AsyncStorage.getItem(STORAGE_CURRENT_PAGE_KEY);
    if (!currentPageString) {
      return null;
    }
    const allCurrentPages = JSON.parse(currentPageString);
    return allCurrentPages[ePubFile] ?? null;
  }
  async setCurrentPage(ePubFile, currentPage) {
    let currentPageString = await AsyncStorage.getItem(STORAGE_CURRENT_PAGE_KEY);
    const allCurrentPages = currentPageString ? JSON.parse(currentPageString) : {};
    allCurrentPages[ePubFile] = currentPage;
    await AsyncStorage.setItem(STORAGE_CURRENT_PAGE_KEY, JSON.stringify(allCurrentPages));
  }

  clearStorage() {
    AsyncStorage.removeItem(STORAGE_BURNS_KEY);
    AsyncStorage.removeItem(STORAGE_BOOKMARKS_KEY);
    AsyncStorage.removeItem(STORAGE_CURRENT_PAGE_KEY);
    console.debug("Storage cleared");
  }
}

export default new StorageService();
