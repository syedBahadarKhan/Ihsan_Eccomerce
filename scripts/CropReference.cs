using System;
using System.Drawing;
using System.Drawing.Imaging;

class CropReference {
    static void Main() {
        string srcPath = @"C:\Users\sart\.gemini\antigravity-ide\brain\12bfe57b-0060-45be-9481-7929951e352a\.user_uploaded\media_1792751889254.jpg";
        string outDir = @"E:\Ihsan_Eccomerce\customer\public";

        using (Bitmap src = new Bitmap(srcPath)) {
            // Source dimensions: 682 x 1024
            
            // 1. Hero composite (headphones, watch, phone, earbuds with clean white background)
            // Approx bounding box in reference: X: 275, Y: 80, W: 390, H: 260
            CropAndSave(src, new Rectangle(270, 78, 395, 260), System.IO.Path.Combine(outDir, "hero_gadgets_ref.png"));

            // 2. Category Thumbnails row (Y approx 355 to 415)
            // Audio: X: 20, W: 60, H: 60
            CropAndSave(src, new Rectangle(23, 354, 55, 55), System.IO.Path.Combine(outDir, "ref_cat_audio.png"));
            // Smart Devices: X: 150
            CropAndSave(src, new Rectangle(152, 354, 55, 55), System.IO.Path.Combine(outDir, "ref_cat_smart.png"));
            // Wearables: X: 282
            CropAndSave(src, new Rectangle(284, 354, 55, 55), System.IO.Path.Combine(outDir, "ref_cat_wearables.png"));
            // Accessories: X: 415
            CropAndSave(src, new Rectangle(417, 354, 55, 55), System.IO.Path.Combine(outDir, "ref_cat_accessories.png"));
            // Deals: X: 546
            CropAndSave(src, new Rectangle(548, 354, 55, 55), System.IO.Path.Combine(outDir, "ref_cat_deals.png"));

            // 3. Trending Products row (Y approx 460 to 565)
            // 1. Smart Watch: X: 18, W: 104, H: 104
            CropAndSave(src, new Rectangle(18, 462, 104, 102), System.IO.Path.Combine(outDir, "ref_prod_watch.png"));
            // 2. Earbuds: X: 126
            CropAndSave(src, new Rectangle(126, 462, 104, 102), System.IO.Path.Combine(outDir, "ref_prod_earbuds.png"));
            // 3. Bluetooth Speaker: X: 234
            CropAndSave(src, new Rectangle(234, 462, 104, 102), System.IO.Path.Combine(outDir, "ref_prod_speaker.png"));
            // 4. Charger: X: 343
            CropAndSave(src, new Rectangle(343, 462, 104, 102), System.IO.Path.Combine(outDir, "ref_prod_charger.png"));
            // 5. Drone: X: 450
            CropAndSave(src, new Rectangle(450, 462, 104, 102), System.IO.Path.Combine(outDir, "ref_prod_drone.png"));
            // 6. Gimbal: X: 558
            CropAndSave(src, new Rectangle(558, 462, 104, 102), System.IO.Path.Combine(outDir, "ref_prod_gimbal.png"));

            // 4. Ideas for Your Next Upgrade (Y approx 718 to 836)
            // 1. Desk setup: X: 17, W: 125, H: 118
            CropAndSave(src, new Rectangle(17, 718, 126, 118), System.IO.Path.Combine(outDir, "ref_idea_setup.png"));
            // 2. Travel tech: X: 150
            CropAndSave(src, new Rectangle(150, 718, 126, 118), System.IO.Path.Combine(outDir, "ref_idea_travel.png"));
            // 3. Smart home: X: 280
            CropAndSave(src, new Rectangle(280, 718, 126, 118), System.IO.Path.Combine(outDir, "ref_idea_smart.png"));
            // 4. Gaming gear: X: 412
            CropAndSave(src, new Rectangle(412, 718, 126, 118), System.IO.Path.Combine(outDir, "ref_idea_gaming.png"));
            // 5. Minimal desk: X: 543
            CropAndSave(src, new Rectangle(543, 718, 126, 118), System.IO.Path.Combine(outDir, "ref_idea_minimal.png"));

            Console.WriteLine("All reference assets extracted successfully!");
        }
    }

    static void CropAndSave(Bitmap src, Rectangle rect, string destPath) {
        using (Bitmap target = new Bitmap(rect.Width, rect.Height)) {
            using (Graphics g = Graphics.FromImage(target)) {
                g.InterpolationMode = System.Drawing.Drawing2D.InterpolationMode.HighQualityBicubic;
                g.PixelOffsetMode = System.Drawing.Drawing2D.PixelOffsetMode.HighQuality;
                g.SmoothingMode = System.Drawing.Drawing2D.SmoothingMode.HighQuality;
                g.DrawImage(src, new Rectangle(0, 0, target.Width, target.Height), rect, GraphicsUnit.Pixel);
            }
            target.Save(destPath, ImageFormat.Png);
        }
    }
}
