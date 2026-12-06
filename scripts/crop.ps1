Add-Type -AssemblyName System.Drawing

$srcPath = "C:\Users\sart\.gemini\antigravity-ide\brain\12bfe57b-0060-45be-9481-7929951e352a\.user_uploaded\media_1792751889254.jpg"
$outDir = "E:\Ihsan_Eccomerce\customer\public"

$src = [System.Drawing.Bitmap]::FromFile($srcPath)

function Crop-Image($x, $y, $w, $h, $name) {
    $rect = New-Object System.Drawing.Rectangle($x, $y, $w, $h)
    $dest = New-Object System.Drawing.Bitmap($w, $h)
    $g = [System.Drawing.Graphics]::FromImage($dest)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.DrawImage($src, (New-Object System.Drawing.Rectangle(0, 0, $w, $h)), $rect, [System.Drawing.GraphicsUnit]::Pixel)
    $destPath = Join-Path $outDir $name
    $dest.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $dest.Dispose()
    Write-Host "Created: $name"
}

# 1. Hero Composite
Crop-Image 272 82 390 256 "hero_gadgets_ref.png"

# 2. Categories
Crop-Image 22 355 58 58 "ref_cat_audio.png"
Crop-Image 151 355 58 58 "ref_cat_smart.png"
Crop-Image 283 355 58 58 "ref_cat_wearables.png"
Crop-Image 416 355 58 58 "ref_cat_accessories.png"
Crop-Image 547 355 58 58 "ref_cat_deals.png"

# 3. Trending Products
Crop-Image 17 464 104 102 "ref_prod_watch.png"
Crop-Image 125 464 104 102 "ref_prod_earbuds.png"
Crop-Image 233 464 104 102 "ref_prod_speaker.png"
Crop-Image 342 464 104 102 "ref_prod_charger.png"
Crop-Image 449 464 104 102 "ref_prod_drone.png"
Crop-Image 557 464 104 102 "ref_prod_gimbal.png"

# 4. Ideas for Next Upgrade
Crop-Image 16 718 126 120 "ref_idea_setup.png"
Crop-Image 149 718 126 120 "ref_idea_travel.png"
Crop-Image 279 718 126 120 "ref_idea_smart.png"
Crop-Image 411 718 126 120 "ref_idea_gaming.png"
Crop-Image 542 718 126 120 "ref_idea_minimal.png"

$src.Dispose()
Write-Host "Extraction completed successfully!"
