Add-Type -AssemblyName System.Drawing

$srcPath = "e:\Ihsan_Eccomerce\customer\public\idea_setup.jpg"
$destPath = "e:\Ihsan_Eccomerce\customer\public\idea_minimal_desk.jpg"

$src = [System.Drawing.Bitmap]::FromFile($srcPath)
# Create a modified clean crop focused on desk workspace
$w = [int]($src.Width * 0.75)
$h = [int]($src.Height * 0.75)
$x = [int]($src.Width * 0.20)
$y = [int]($src.Height * 0.20)

$rect = New-Object System.Drawing.Rectangle($x, $y, $w, $h)
$dest = New-Object System.Drawing.Bitmap($w, $h)
$g = [System.Drawing.Graphics]::FromImage($dest)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g.DrawImage($src, (New-Object System.Drawing.Rectangle(0, 0, $w, $h)), $rect, [System.Drawing.GraphicsUnit]::Pixel)

$dest.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
$g.Dispose()
$dest.Dispose()
$src.Dispose()
Write-Host "Created idea_minimal_desk.jpg successfully"
