// // Axios-like API functions
// const api = {
//   get: async (url) => {
//     const response = await fetch(url);
//     if (!response.ok) throw new Error('Network response was not ok');
//     return { data: await response.json() };
//   },
//   post: async (url, data) => {
//     const response = await fetch(url, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(data)
//     });
//     if (!response.ok) throw new Error('Network response was not ok');
//     return { data: await response.json() };
//   }
// };