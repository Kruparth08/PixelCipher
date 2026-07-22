export const generateHash = async (
  data
) => {


  const hashBuffer =
    await crypto.subtle.digest(
      "SHA-256",
      data
    );


  return new Uint8Array(
    hashBuffer
  );

};