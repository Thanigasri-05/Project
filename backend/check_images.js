const axios = require('axios');

const checkProducts = async () => {
    try {
        const { data } = await axios.get('http://127.0.0.1:5000/api/products?keyword=Deals');
        console.log(`Found ${data.products.length} products.`);
        data.products.slice(0, 10).forEach((p, i) => {
            console.log(`${i + 1}. ${JSON.stringify(p.name)}: ${JSON.stringify(p.imageUrl)}`);
        });
    } catch (error) {
        console.error('Error fetching products:', error.message);
    }
};

checkProducts();
