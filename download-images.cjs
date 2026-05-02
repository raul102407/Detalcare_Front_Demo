const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const imagesDir = path.join(__dirname, 'images');

// Create images directory if not exists
if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir, { recursive: true });
    console.log('Created images directory');
}

// Image list - 10 images total
const images = [
    {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSX4ycztB3IVkWN9IC_Y58FYNKgB8wsaOjaUHhigBUQKJeflL7ZSmFF739sTsSC1Pc_CD_ylCRyzEKTwJIwZqMNkj5_1vqJr9VzZPU49YM49J7lp8T1Xky_TX5JN0Z7ok2s3DmkfUvsCsCq3r-ST83mZ3nEIDoLWA__M2FhhCu6eeQO-H2cwGtLmfZR_wR8W4K6EPqYpWWkmwR5ZVq7gRY50qIRHdAYN5SRrvp4_IP2VQlo00JWgnDNfwUlOLDbTiLx8fUZAfYFxE',
        file: 'live-1.jpg'
    },
    {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfBDzdZGc9g7ovx5kRuQy6u5YK_fRUfB92hJNAH5fEX5EAxKTBhM2j7epiQuiz9xNSz7S-fZHMoroNnHjdD8kQwRk2mE6RgDU-Uy28Xve8XnQnIES7jrhwBMQkqnJp5scyrsNjRcwnuMkvCgbGmZLkybc0X_yXDMHom8ddD9x-zSwmKZ_ha4UHcxMwi_mEpI6TP1j6GT-4XgXdLIFCoUJSEtgfFkjDtPgC92ioisYJ1bXjLfAbOjI8Q3WeyQWMG4dLPAraCZkkIGQ',
        file: 'live-2.jpg'
    },
    {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAq7VEVBuVckwS9hWAVHqiDdPdktucBtYWGc3gEfjPJOk0cKiDczD55CPdbT1m_6K76leHqdStlnXARaXJuBonQWTFC3tTy9LVd_B-7UZ4t9vcVAIoLQUfvm07rSixSJ98QQBLuMksVy-f3cx19GVbyqsgDSnIWRih1tBzP9dVn0N5EmeCMvTq0pdIrCQHH-5S-MlgUNnYcga5_OzpVof4YpdXwqRhXYVMRu4pRbmsE3KFfFJNwRmMJ16dH2Y0I8OHNykgb2-ZPTII',
        file: 'project-1.jpg'
    },
    {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDD5VxsugzAbOAqPWjZMkYUDwD72-u4d6mWjUYuu_GPXpBvf0Cza4S4DtEHj5FgeYL_Qco2afxW9s97X0tQf6tIgNkj0ydpGqAQ887FxjGDanAJhQF425ZoaCloeQQ_vzEkJV5rc_YyzPnZgKeKMf9wja0ozsxNBy4JbPEDgmRFyjrKIlCFn3NFu7tYja_OiTOmH5PH903hz-vX_Ub48EggF8AeZGXKyvxiHmNyotJSXuAU4-j9OyPSzddOG4PiJZc4chiaoDj5M9o',
        file: 'project-2.jpg'
    },
    {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuY8D9ZPLpmpXDaiXVyFQj2W9ZjtJHRaG3dEBl6aAPsBjywBYxwzPBAVkcf6B-vw7cV6ge5qpXdsN-mPhbfS0qF538vLdCbBzophA-8Ik3nx1Cs38iRPSimn-rpl95pCvWu3YthoiIuO-0ok62KLbq408BU8Y3mPKpojno_EeOWKz4OlAGFPR2IfHcMqIgZPOrNvI8WQJ7QcdUkpMxuRyG3kCBKox91K90zdyEn5Uis4qYBdB3K2j1gL_Tq7zoGuQjY2qd7bdekmE',
        file: 'booking-product.jpg'
    },
    {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFh0b0D5LO2oxiJVU-J-io_cWHvZ1V6Vr1L6bFZ3Fb18jaobLxX1v-zr3K5grnrtRayQw1pn401z26HAcyoN-eiZRgvhaa7S_PtV1hWcZ3wbX_-Z4ulccd3nxXdU19XDZu_Id_cJR0CDVlbi2HAsn04DjKNsQoiaLr9fYK5DItu6OE4Fzt0toBpaWgy7ebTyMY34s5wApexT1uZIKu_w-LdZFVbxlyWsTQYHzCXRRtww4_0Ahv7Sht0EBaIZWsWIGHUC8kDk1Nmyk',
        file: 'live-main.jpg'
    },
    {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJjT8X1eSl0bM7q-gMrwkQiUUkI83tTJ6i6RqppY10mJYKpy9bsDbjBN1-7J-F8wwxNJrRN7azCpMa8oxpU86CTnAnmQ3-fS6nMu0_IR6d4WikkTog9swp7HiZcr9xn6iz1h1rkAWBcYvWgOUNyk1BKb3juF7uPIx83lzu4me2yLmANbSQGBTPHZz0NgUpa0I-QKz6t54m1NgxgYYIV9XbviyEeoxcZHEatti7iGr3t3PmP7CMBwUnULX1GjwX_oFjQHXNBY_ySYo',
        file: 'live-bg.jpg'
    },
    {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzs2Dp6n-iBIuPjKVwrxlQfaJdJQ_EmWMFltFgygAYDyggSjXuoBpdtUhujGEu1H-gSakIwlnBQsUE8PXVFTZAueFJhdZnUe2D3bgQJjkb8eRiur8-eudzytH1IWjfRx9PcP9q6FaK5Q97y4m6P-EP-tDIp3RDn56Ts6NQP1Lv9KfjzOtWnGjUr0-2z2CbVUPqvu6C-f9G5EXUW4XEfsywxb6TU2a8lcqwNcLVs0fy3eqqtrG0sHWAqPu5lBeOrJFBd6L8z-I6KtY',
        file: 'user-avatar-1.jpg'
    },
    {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFbNtt79caLPW0zHpL1uSe6TQhEzk_UwLKciClhNyxzZ0tw0YHvsqx5jFzTB2cFyiGbOP5V9dVp1vC5nOsSntLOwXfSsBfGwdXW3pSltrHo1yZNtKitnVLNDzR_4I2vPfGGnqUU3mJe17dGYGTulNE-g9cW449hKle4C1ntWua82f-S2-QmDLJbyMNSX3qMY4iz2sJjlQX0rJr0BMDJxtQDeXKeZ5AsBJCJF6sMtt3kzTwYxGg7dw6rkCHK8oC3yjbVrTawm0j2jk',
        file: 'user-avatar-2.jpg'
    },
    {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9AE1Pj-HKb4dMgvaNtYLSazKX7_a42X1Z659C83d8-dJZbhU1OP9cWk_OYC8LFSWrTy8XnkVcRPZbFuFtnf-LON03-kR8T2-iL97eJwOhza58ibTXMp-pQeNv6GjWJRHFk4JGBKOtM6c4YfPbUyHYYWxZLaWqahionrKwhQFuRNXG8Tfkwy_KlHoC1JFZoNeWuh0r6p4wExzY49zGldKwqA9UrzrEQtT2mTS0wMnsh4lXWQOqQdx7GlCGX0nk7oi3MHkzQuBL-F4',
        file: 'profile-avatar.jpg'
    }
];

// Download function with retry
async function downloadImage(image) {
    const filePath = path.join(imagesDir, image.file);
    
    // Check if file already exists and is valid
    if (fs.existsSync(filePath)) {
        const stats = fs.statSync(filePath);
        if (stats.size > 1000) {
            console.log(`Skipping existing: ${image.file}`);
            return true;
        }
    }
    
    return new Promise((resolve) => {
        let attempts = 0;
        const maxAttempts = 3;
        
        const tryDownload = () => {
            attempts++;
            console.log(`Downloading (${attempts}/${maxAttempts}): ${image.file}`);
            
            const urlObj = new URL(image.url);
            const client = urlObj.protocol === 'https:' ? https : http;
            
            const req = client.get(image.url, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
                }
            }, (res) => {
                if (res.statusCode === 200) {
                    const fileStream = fs.createWriteStream(filePath);
                    res.pipe(fileStream);
                    fileStream.on('finish', () => {
                        fileStream.close(() => {
                            const stats = fs.statSync(filePath);
                            if (stats.size > 1000) {
                                console.log(`✓ Successfully downloaded: ${image.file} (${(stats.size / 1024).toFixed(2)} KB)`);
                                resolve(true);
                            } else {
                                fs.unlinkSync(filePath);
                                if (attempts < maxAttempts) {
                                    console.log(`File too small, retrying in 2 seconds...`);
                                    setTimeout(tryDownload, 2000);
                                } else {
                                    console.log(`✗ Failed to download: ${image.file}`);
                                    resolve(false);
                                }
                            }
                        });
                    });
                } else {
                    if (attempts < maxAttempts) {
                        console.log(`Status ${res.statusCode}, retrying in 2 seconds...`);
                        setTimeout(tryDownload, 2000);
                    } else {
                        console.log(`✗ Failed to download: ${image.file} (Status ${res.statusCode})`);
                        resolve(false);
                    }
                }
            });
            
            req.on('error', (err) => {
                if (attempts < maxAttempts) {
                    console.log(`Error: ${err.message}, retrying in 2 seconds...`);
                    setTimeout(tryDownload, 2000);
                } else {
                    console.log(`✗ Failed to download: ${image.file} - ${err.message}`);
                    resolve(false);
                }
            });
            
            req.setTimeout(60000, () => {
                req.destroy();
                if (attempts < maxAttempts) {
                    console.log(`Timeout, retrying in 2 seconds...`);
                    setTimeout(tryDownload, 2000);
                } else {
                    console.log(`✗ Failed to download: ${image.file} - Timeout`);
                    resolve(false);
                }
            });
        };
        
        tryDownload();
    });
}

// Main download function
async function main() {
    console.log('Dental Clinic Image Downloader');
    console.log(`Downloading ${images.length} images...`);
    console.log('');
    
    let successCount = 0;
    let failCount = 0;
    
    for (const image of images) {
        const success = await downloadImage(image);
        if (success) {
            successCount++;
        } else {
            failCount++;
        }
        console.log('');
    }
    
    // Summary
    console.log('Download Summary');
    console.log(`Total: ${images.length} images`);
    console.log(`Success: ${successCount} images`);
    console.log(`Failed: ${failCount} images`);
    console.log('');
    
    // Verify
    console.log('Verifying downloaded files...');
    const files = fs.readdirSync(imagesDir).filter(f => f.endsWith('.jpg'));
    let validCount = 0;
    files.forEach(file => {
        const filePath = path.join(imagesDir, file);
        const stats = fs.statSync(filePath);
        const sizeKB = (stats.size / 1024).toFixed(2);
        if (stats.size > 1000) {
            console.log(`✓ Valid: ${file} - ${sizeKB} KB`);
            validCount++;
        } else {
            console.log(`⚠ Possibly invalid: ${file} - ${sizeKB} KB`);
        }
    });
    console.log('');
    console.log(`Verification complete: ${validCount} / ${files.length} valid files`);
    console.log('');
    
    if (failCount === 0) {
        console.log('🎉 All images downloaded successfully! Project is ready!');
        console.log('💡 Tip: Open demo.html to see the result');
    } else {
        console.log('⚠ Some images failed to download. Please check your network and try again.');
    }
}

// Run
main().catch(console.error);

