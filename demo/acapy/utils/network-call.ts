// export const apiFetch = async (url: string, method: string, body?: object, token?: string) => {
//   try {

//     const options: RequestInit = {
//       method,
//       headers: {
//         'Content-Type': 'application/json',
//         ...(token && { 'Authorization': `Bearer ${token}` }),
//       },
//     }
    

//     if(body && method !== 'GET' && method !== 'HEAD'){
//       options.body = JSON.stringify(body);
//     }

//     // console.log(JSON.stringify(body));
//     const response = await fetch(url, options);
//     // console.log(response)
//     return response.json();
//   } catch (error) {
//     console.log(error);
//   }
// }


export const apiFetch = async (
  url: string,
  method: string,
  body?: object,
  token?: string
) => {
  const options: RequestInit = {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  };

  if (body && method !== "GET" && method !== "HEAD") {
    options.body = JSON.stringify(body);
  }

  console.log("Calling:", url);
  const response = await fetch(url, options);
  console.log("Status:", response.status);

  const text = await response.text();
  console.log("Response:", text);

  try {
    return JSON.parse(text);
  } catch (e) {
    throw new Error(`Response is not JSON: ${text}`);
  }
};