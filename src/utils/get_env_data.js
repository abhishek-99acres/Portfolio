const get_chat_api = () => {

    // console.log("MODE : ",import.meta.env.MODE);
    // console.log("PROD MODE :",import.meta.env.PROD);
    // console.log("DEV MODE : ",import.meta.env.DEV);

  return import.meta.env.VITE_BACKEND_API;
};

export default get_chat_api;