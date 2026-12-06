Add-Type -AssemblyName System.Drawing

$srcPath = "e:\Ihsan_Eccomerce\customer\public\hero_gadgets.jpg"
$destPath = "e:\Ihsan_Eccomerce\customer\public\prod_earbuds.jpg"

$src = [System.Drawing.Bitmap]::FromFile($srcPath)
# Total dimensions: 1152 x 864 approx
# Earbuds is on the right
$w = [int]($src.Width * 0.25)
$h = [int]($src.Height * 0.32)
$x = [int]($src.Width * 0.74)
$y = [int]($src.Height * 0.46)

$rect = New-Object System.Drawing.Rectangle($x, $y, $w, $h)
$dest = New-Object System.Drawing.Bitmap($w, $h)
$g = [System.Drawing.Graphics]::FromImage($dest)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$g.DrawImage($src, (New-Object System.Drawing.Rectangle(0, 0, $w, $h)), $rect, [System.Drawing.GraphicsUnit]::Pixel)

$dest.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
$g.Dispose()
$dest.Dispose()
$src.Dispose()
Write-Host "Created prod_earbuds.jpg successfully"
