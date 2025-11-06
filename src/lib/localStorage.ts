import localforage from "localforage";

localforage.config({
  driver: localforage.LOCALSTORAGE,
  name: "test",
  storeName: "mydb",
});

async function addToStore(key: string, data: any) {
  localforage
    .setItem(key, data)
    .then(() => {
      console.log("object stored successfully");
    })
    .catch((err) => {
      console.error("Error storing object:", err);
    });
}

async function getFromStore(Key: string): Promise<any> {
  const value = await localforage.getItem(Key);
  return value;
}

async function deleteFromStore(Key: string) {
  await localforage.removeItem(Key);
}

export { addToStore, getFromStore, deleteFromStore };
