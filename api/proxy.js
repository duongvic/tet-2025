export default async function handler(req, res) {
  const url = `https://vitadoc.webflow.io${req.url}`;
  
  try {
    const response = await fetch(url, {
      method: req.method,
      headers: {
        ...req.headers,
        host: 'vitadoc.webflow.io'
      }
    });
    
    const data = await response.text();
    
    // Copy response headers
    response.headers.forEach((value, key) => {
      if (key !== 'content-encoding' && key !== 'transfer-encoding') {
        res.setHeader(key, value);
      }
    });
    
    res.status(response.status).send(data);
  } catch (error) {
    res.status(500).send('Error proxying request');
  }
}
