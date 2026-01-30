const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');
const connectDB = require('./config/db');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const runSeeder = async () => {
    try {
        await connectDB();
        await importData();
    } catch (error) {
        console.error(`Error: ${error}`);
        process.exit(1);
    }
};

const importData = async () => {
    try {
        console.log('Starting data import...');
        await Product.deleteMany();
        console.log('Products deleted');
        await User.deleteMany();
        console.log('Users deleted');

        const createdUsers = await User.create([
            {
                name: 'Admin User',
                email: 'admin@example.com',
                password: 'password123',
                role: 'Admin',
            },
            {
                name: 'Test Member',
                email: 'test@example.com',
                password: 'password123',
                role: 'Viewer'
            }
        ]);

        const adminUser = createdUsers[0]._id;

        const categories = {
            'Mobiles': [
                { name: 'iPhone 15 Pro Max', brand: 'Apple', price: 1199, img: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?w=800' },
                { name: 'Samsung S24 Ultra', brand: 'Samsung', price: 1299, img: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800' },
                { name: 'Google Pixel 8 Pro', brand: 'Google', price: 999, img: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800' },
                { name: 'OnePlus 12', brand: 'OnePlus', price: 799, img: 'https://images.unsplash.com/photo-1678911820864-e2c567c655d7?w=800' },
                { name: 'Xiaomi 14 Ultra', brand: 'Xiaomi', price: 999, img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800' },
                { name: 'Nothing Phone 2', brand: 'Nothing', price: 599, img: 'https://images.unsplash.com/photo-1689255043324-a29285496417?w=800' },
                { name: 'Motorola Razr 40', brand: 'Motorola', price: 899, img: 'https://images.unsplash.com/photo-1592890288564-76628a30a657?w=800' },
                { name: 'Sony Xperia 1 V', brand: 'Sony', price: 1399, img: 'https://images.unsplash.com/photo-1544244015-0cd4b3ff8247?w=800' },
                { name: 'Redmi Note 13', brand: 'Xiaomi', price: 299, img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800' },
                { name: 'Asus Zenfone 10', brand: 'Asus', price: 699, img: 'https://images.unsplash.com/photo-1533228892403-f365bc93895e?w=800' },
            ],
            'Electronics': [
                { name: 'MacBook Pro M3', brand: 'Apple', price: 1599, img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800' },
                { name: 'Sony WH-1000XM5', brand: 'Sony', price: 349, img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800' },
                { name: 'iPad Air M2', brand: 'Apple', price: 599, img: 'https://images.unsplash.com/photo-1544244015-0cd4b3ff8247?w=800' },
                { name: 'Dell XPS 13', brand: 'Dell', price: 999, img: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800' },
                { name: 'Logitech G Pro', brand: 'Logitech', price: 129, img: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800' },
                { name: 'Canon EOS R6', brand: 'Canon', price: 2299, img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800' },
                { name: 'SteelSeries Headset', brand: 'SteelSeries', price: 99, img: 'https://images.unsplash.com/photo-1524678606370-a37ad25cb32a?w=800' },
                { name: 'Samsung Monitor', brand: 'Samsung', price: 299, img: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800' },
                { name: 'Nintendo Switch', brand: 'Nintendo', price: 299, img: 'https://images.unsplash.com/photo-1578303372216-f12dfce05aa1?w=800' },
                { name: 'Anker Power Bank', brand: 'Anker', price: 49, img: 'https://images.unsplash.com/photo-1618413214580-f089151f1532?w=800' },
            ],
            "Men's Fashion": [
                { name: 'Denim Jacket', brand: 'Levi\'s', price: 89, img: 'https://images.unsplash.com/photo-1529139574466-a302d205393d?w=800' },
                { name: 'Oxford Shirt', brand: 'Ralph Lauren', price: 95, img: 'https://images.unsplash.com/photo-1588359410705-12ccbebe97a0?w=800' },
                { name: 'Leather Boots', brand: 'Timberland', price: 190, img: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=800' },
                { name: 'Classic Chrono', brand: 'Seiko', price: 250, img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800' },
                { name: 'Wool Peacoat', brand: 'Zara', price: 140, img: 'https://images.unsplash.com/photo-1591047139829-d91aec36adad?w=800' },
                { name: 'Chino Pants', brand: 'Gap', price: 55, img: 'https://images.unsplash.com/photo-1473963476477-124620f411c5?w=800' },
                { name: 'Graphic Tee', brand: 'Adidas', price: 25, img: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800' },
                { name: 'Aviator Shades', brand: 'Oakley', price: 120, img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800' },
                { name: 'Knit Hoodie', brand: 'H&M', price: 35, img: 'https://images.unsplash.com/photo-1510022211111-c1200c19732b?w=800' },
                { name: 'Cargo Joggers', brand: 'Nike', price: 65, img: 'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=800' },
            ],
            "Women's Fashion": [
                { name: 'Banarasi Silk Saree', brand: 'Varanasi Weaves', price: 500, img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80' },
                { name: 'Kanjeevaram Saree', brand: 'Kanchipuram Silk', price: 750, img: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&q=80' },
                { name: 'Designer Georgette', brand: 'Manish Malhotra', price: 900, img: 'https://images.unsplash.com/photo-1583391733958-c7564d3d4d3a?w=800&q=80' },
                { name: 'Handloom Cotton', brand: 'FabIndia', price: 520, img: 'https://images.unsplash.com/photo-1610190882348-d5d5392f689e?w=800&q=80' },
                { name: 'Embroidered Chiffon', brand: 'Sabyasachi', price: 1500, img: 'https://images.unsplash.com/photo-1596704017254-8025287f3299?w=800&q=80' },
                { name: 'Silk Gown', brand: 'Chanel', price: 1200, img: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800' },
                { name: 'Tote Bag', brand: 'Coach', price: 299, img: 'https://images.unsplash.com/photo-1584917033904-74117fd79617?w=800' },
                { name: 'Pearl Earrings', brand: 'Pandora', price: 85, img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800' },
                { name: 'High Heels', brand: 'Aldo', price: 120, img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800' },
                { name: 'Designer Shades', brand: 'Prada', price: 350, img: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800' },
            ],
            'Home & Kitchen': [
                { name: 'Air Fryer', brand: 'Ninja', price: 159, img: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=800' },
                { name: 'Coffee Maker', brand: 'Keurig', price: 129, img: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800' },
                { name: 'Cookware Set', brand: 'Calphalon', price: 299, img: 'https://images.unsplash.com/photo-1584990344616-3b9404499113?w=800' },
                { name: 'Mixer', brand: 'KitchenAid', price: 399, img: 'https://images.unsplash.com/photo-1585238341267-1cfec2046a55?w=800' },
                { name: 'Dyson Airwrap', brand: 'Dyson', price: 599, img: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=800' },
                { name: 'Memory Foam Pillow', brand: 'Tempur', price: 79, img: 'https://images.unsplash.com/photo-1505693419148-ad30b357b533?w=800' },
                { name: 'Smart Light Kit', brand: 'Hue', price: 99, img: 'https://images.unsplash.com/photo-1550029002-8356829768a4?w=800' },
                { name: 'Standing Desk', brand: 'Fully', price: 499, img: 'https://images.unsplash.com/photo-1530099486328-e021101a494a?w=800' },
                { name: 'Robot Nano', brand: 'Eufy', price: 199, img: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=800' },
                { name: 'Glass Tumbler', brand: 'Yeti', price: 35, img: 'https://images.unsplash.com/photo-1602143303410-71935713d07e?w=800' },
            ],
            'Deals': [
                { name: 'Kindle', brand: 'Amazon', price: 89, img: 'https://images.unsplash.com/photo-1592434134753-a70baf7979d7?w=800' },
                { name: 'Echo Pop', brand: 'Amazon', price: 25, img: 'https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=800' },
                { name: 'Casio Watch', brand: 'Casio', price: 15, img: 'https://images.unsplash.com/photo-1522335789203-aabd1ecf4bc6?w=800' },
                { name: 'USB-C Cable', brand: 'Anker', price: 8, img: 'https://images.unsplash.com/photo-1544244015-0cd4b3ff8247?w=800' },
                { name: 'Wireless Mouse', brand: 'Dell', price: 12, img: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800' },
                { name: 'Laptop Stand', brand: 'TwelveSouth', price: 45, img: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800' },
                { name: 'Phone Grip', brand: 'PopSocket', price: 5, img: 'https://images.unsplash.com/photo-1512446813987-43084dac2273?w=800' },
                { name: 'Smart Plug', brand: 'TP-Link', price: 9, img: 'https://images.unsplash.com/photo-1550029002-8356829768a4?w=800' },
                { name: 'Desk Pad', brand: 'Grovemade', price: 30, img: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800' },
                { name: 'Mini Fan', brand: 'O2Cool', price: 10, img: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=800' },
            ]
        };

        const products = [];

        for (const [category, items] of Object.entries(categories)) {
            items.forEach((item, index) => {
                products.push({
                    name: item.name,
                    imageUrl: item.img,
                    description: `${item.name} by ${item.brand}. High quality and great value.`,
                    category: category,
                    price: item.price,
                    quantity: 50,
                    user: adminUser,
                    rating: 4.5,
                    numReviews: 100
                });
            });
        }

        await Product.insertMany(products);
        console.log('Successfully Seeded!');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

runSeeder();
