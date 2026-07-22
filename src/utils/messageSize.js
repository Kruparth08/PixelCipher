export const getMessageSize = (message) => {

  const encoder = new TextEncoder();

  const bytes =
    encoder.encode(message).length;


  return bytes;

};