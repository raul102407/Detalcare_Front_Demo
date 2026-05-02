# Dental Clinic Image Downloader
$ErrorActionPreference = "Continue"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
$imagesDir = Join-Path $scriptPath "images"

Write-Host "Dental Clinic Image Downloader" -ForegroundColor Cyan
Write-Host "Working Directory: $scriptPath" -ForegroundColor Gray
Write-Host ""

# Create images directory
if (-not (Test-Path $imagesDir)) {
    New-Item -ItemType Directory -Path $imagesDir -Force | Out-Null
    Write-Host "Images directory created successfully" -ForegroundColor Green
} else {
    Write-Host "Images directory already exists" -ForegroundColor Yellow
}
Write-Host ""

# All images list (10 images)
$images = @(
    @{ Url = "https://lh3.googleusercontent.com/aida-public/AB6AXuDSX4ycztB3IVkWN9IC_Y58FYNKgB8wsaOjaUHhigBUQKJeflL7ZSmFF739sTsSC1Pc_CD_ylCRyzEKTwJIwZqMNkj5_1vqJr9VzZPU49YM49J7lp8T1Xky_TX5JN0Z7ok2s3DmkfUvsCsCq3r-ST83mZ3nEIDoLWA__M2FhhCu6eeQO-H2cwGtLmfZR_wR8W4K6EPqYpWWkmwR5ZVq7gRY50qIRHdAYN5SRrvp4_IP2VQlo00JWgnDNfwUlOLDbTiLx8fUZAfYFxE"; FileName = "live-1.jpg"; },
    @{ Url = "https://lh3.googleusercontent.com/aida-public/AB6AXuAfBDzdZGc9g7ovx5kRuQy6u5YK_fRUfB92hJNAH5fEX5EAxKTBhM2j7epiQuiz9xNSz7S-fZHMoroNnHjdD8kQwRk2mE6RgDU-Uy28Xve8XnQnIES7jrhwBMQkqnJp5scyrsNjRcwnuMkvCgbGmZLkybc0X_yXDMHom8ddD9x-zSwmKZ_ha4UHcxMwi_mEpI6TP1j6GT-4XgXdLIFCoUJSEtgfFkjDtPgC92ioisYJ1bXjLfAbOjI8Q3WeyQWMG4dLPAraCZkkIGQ"; FileName = "live-2.jpg"; },
    @{ Url = "https://lh3.googleusercontent.com/aida-public/AB6AXuAq7VEVBuVckwS9hWAVHqiDdPdktucBtYWGc3gEfjPJOk0cKiDczD55CPdbT1m_6K76leHqdStlnXARaXJuBonQWTFC3tTy9LVd_B-7UZ4t9vcVAIoLQUfvm07rSixSJ98QQBLuMksVy-f3cx19GVbyqsgDSnIWRih1tBzP9dVn0N5EmeCMvTq0pdIrCQHH-5S-MlgUNnYcga5_OzpVof4YpdXwqRhXYVMRu4pRbmsE3KFfFJNwRmMJ16dH2Y0I8OHNykgb2-ZPTII"; FileName = "project-1.jpg"; },
    @{ Url = "https://lh3.googleusercontent.com/aida-public/AB6AXuDD5VxsugzAbOAqPWjZMkYUDwD72-u4d6mWjUYuu_GPXpBvf0Cza4S4DtEHj5FgeYL_Qco2afxW9s97X0tQf6tIgNkj0ydpGqAQ887FxjGDanAJhQF425ZoaCloeQQ_vzEkJV5rc_YyzPnZgKeKMf9wja0ozsxNBy4JbPEDgmRFyjrKIlCFn3NFu7tYja_OiTOmH5PH903hz-vX_Ub48EggF8AeZGXKyvxiHmNyotJSXuAU4-j9OyPSzddOG4PiJZc4chiaoDj5M9o"; FileName = "project-2.jpg"; },
    @{ Url = "https://lh3.googleusercontent.com/aida-public/AB6AXuAuY8D9ZPLpmpXDaiXVyFQj2W9ZjtJHRaG3dEBl6aAPsBjywBYxwzPBAVkcf6B-vw7cV6ge5qpXdsN-mPhbfS0qF538vLdCbBzophA-8Ik3nx1Cs38iRPSimn-rpl95pCvWu3YthoiIuO-0ok62KLbq408BU8Y3mPKpojno_EeOWKz4OlAGFPR2IfHcMqIgZPOrNvI8WQJ7QcdUkpMxuRyG3kCBKox91K90zdyEn5Uis4qYBdB3K2j1gL_Tq7zoGuQjY2qd7bdekmE"; FileName = "booking-product.jpg"; },
    @{ Url = "https://lh3.googleusercontent.com/aida-public/AB6AXuCFh0b0D5LO2oxiJVU-J-io_cWHvZ1V6Vr1L6bFZ3Fb18jaobLxX1v-zr3K5grnrtRayQw1pn401z26HAcyoN-eiZRgvhaa7S_PtV1hWcZ3wbX_-Z4ulccd3nxXdU19XDZu_Id_cJR0CDVlbi2HAsn04DjKNsQoiaLr9fYK5DItu6OE4Fzt0toBpaWgy7ebTyMY34s5wApexT1uZIKu_w-LdZFVbxlyWsTQYHzCXRRtww4_0Ahv7Sht0EBaIZWsWIGHUC8kDk1Nmyk"; FileName = "live-main.jpg"; },
    @{ Url = "https://lh3.googleusercontent.com/aida-public/AB6AXuAJjT8X1eSl0bM7q-gMrwkQiUUkI83tTJ6i6RqppY10mJYKpy9bsDbjBN1-7J-F8wwxNJrRN7azCpMa8oxpU86CTnAnmQ3-fS6nMu0_IR6d4WikkTog9swp7HiZcr9xn6iz1h1rkAWBcYvWgOUNyk1BKb3juF7uPIx83lzu4me2yLmANbSQGBTPHZz0NgUpa0I-QKz6t54m1NgxgYYIV9XbviyEeoxcZHEatti7iGr3t3PmP7CMBwUnULX1GjwX_oFjQHXNBY_ySYo"; FileName = "live-bg.jpg"; },
    @{ Url = "https://lh3.googleusercontent.com/aida-public/AB6AXuCzs2Dp6n-iBIuPjKVwrxlQfaJdJQ_EmWMFltFgygAYDyggSjXuoBpdtUhujGEu1H-gSakIwlnBQsUE8PXVFTZAueFJhdZnUe2D3bgQJjkb8eRiur8-eudzytH1IWjfRx9PcP9q6FaK5Q97y4m6P-EP-tDIp3RDn56Ts6NQP1Lv9KfjzOtWnGjUr0-2z2CbVUPqvu6C-f9G5EXUW4XEfsywxb6TU2a8lcqwNcLVs0fy3eqqtrG0sHWAqPu5lBeOrJFBd6L8z-I6KtY"; FileName = "user-avatar-1.jpg"; },
    @{ Url = "https://lh3.googleusercontent.com/aida-public/AB6AXuCFbNtt79caLPW0zHpL1uSe6TQhEzk_UwLKciClhNyxzZ0tw0YHvsqx5jFzTB2cFyiGbOP5V9dVp1vC5nOsSntLOwXfSsBfGwdXW3pSltrHo1yZNtKitnVLNDzR_4I2vPfGGnqUU3mJe17dGYGTulNE-g9cW449hKle4C1ntWua82f-S2-QmDLJbyMNSX3qMY4iz2sJjlQX0rJr0BMDJxtQDeXKeZ5AsBJCJF6sMtt3kzTwYxGg7dw6rkCHK8oC3yjbVrTawm0j2jk"; FileName = "user-avatar-2.jpg"; },
    @{ Url = "https://lh3.googleusercontent.com/aida-public/AB6AXuC9AE1Pj-HKb4dMgvaNtYLSazKX7_a42X1Z659C83d8-dJZbhU1OP9cWk_OYC8LFSWrTy8XnkVcRPZbFuFtnf-LON03-kR8T2-iL97eJwOhza58ibTXMp-pQeNv6GjWJRHFk4JGBKOtM6c4YfPbUyHYYWxZLaWqahionrKwhQFuRNXG8Tfkwy_KlHoC1JFZoNeWuh0r6p4wExzY49zGldKwqA9UrzrEQtT2mTS0wMnsh4lXWQOqQdx7GlCGX0nk7oi3MHkzQuBL-F4"; FileName = "profile-avatar.jpg"; }
)

Write-Host "Starting download of $($images.Count) images..." -ForegroundColor Cyan
Write-Host ""

$successCount = 0
$failCount = 0
$skippedCount = 0

foreach ($img in $images) {
    $filePath = Join-Path $imagesDir $img.FileName
    $fileName = Split-Path $filePath -Leaf
    
    # Check if file exists and is valid
    if (Test-Path $filePath) {
        $fileSize = (Get-Item $filePath).Length
        if ($fileSize -gt 1000) {
            Write-Host "Skipping existing: $fileName" -ForegroundColor Yellow
            $skippedCount++
            $successCount++
            continue
        }
    }
    
    $downloaded = $false
    for ($i = 1; $i -le 3; $i++) {
        try {
            Write-Host "Downloading ($i/3): $fileName" -ForegroundColor Cyan
            Invoke-WebRequest -Uri $img.Url -OutFile $filePath -TimeoutSec 60 -UserAgent "Mozilla/5.0"
            if (Test-Path $filePath) {
                $downloadedSize = (Get-Item $filePath).Length
                if ($downloadedSize -gt 1000) {
                    Write-Host "Successfully downloaded: $fileName ($($downloadedSize / 1KB) KB)" -ForegroundColor Green
                    $downloaded = $true
                    break
                } else {
                    Remove-Item $filePath -Force -ErrorAction SilentlyContinue
                }
            }
        } catch {
            if ($i -eq 3) {
                Write-Host "Failed to download: $fileName" -ForegroundColor Red
                Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Gray
            } else {
                Write-Host "Retry in 2 seconds..." -ForegroundColor Yellow
                Start-Sleep -Seconds 2
            }
        }
    }
    
    if ($downloaded) {
        $successCount++
    } else {
        $failCount++
    }
    Write-Host ""
}

Write-Host "Download Summary" -ForegroundColor Cyan
Write-Host "Total: $($images.Count) images" -ForegroundColor Gray
Write-Host "Success: $successCount images" -ForegroundColor Green
Write-Host "Skipped: $skippedCount images" -ForegroundColor Yellow
Write-Host "Failed: $failCount images" -ForegroundColor Red
Write-Host ""

# Verify files
Write-Host "Verifying downloaded files..." -ForegroundColor Cyan
Write-Host ""

$validCount = 0
$downloadedFiles = Get-ChildItem -Path $imagesDir -File -Filter "*.jpg" -ErrorAction SilentlyContinue

foreach ($file in $downloadedFiles) {
    $fileSizeKB = [math]::Round($file.Length / 1KB, 2)
    if ($file.Length -gt 1000) {
        Write-Host "Valid: $($file.Name) - $fileSizeKB KB" -ForegroundColor Green
        $validCount++
    } else {
        Write-Host "Possibly invalid: $($file.Name) - $fileSizeKB KB" -ForegroundColor Yellow
    }
}

Write-Host ""
Write-Host "Verification complete: $validCount / $($downloadedFiles.Count) valid files" -ForegroundColor Cyan
Write-Host ""

if ($failCount -eq 0) {
    Write-Host "All images downloaded successfully! Project is ready!" -ForegroundColor Green
    Write-Host "Tip: Open demo.html to see the result" -ForegroundColor Gray
} else {
    Write-Host "Some images failed to download. Please check your network and try again." -ForegroundColor Yellow
}
Write-Host ""

