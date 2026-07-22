export const generateSeed = async (
  password
) => {


  const encoder =
    new TextEncoder();



  const data =
    encoder.encode(password);



  const hash =
    await crypto.subtle.digest(
      "SHA-256",
      data
    );



  return new Uint32Array(
    hash
  )[0];

};