import os
from PIL import Image

def process_logo(input_path, output_path):
    print(f"Processing {input_path}")
    img = Image.open(input_path).convert("RGBA")
    data = img.getdata()
    
    new_data = []
    for item in data:
        # Remove pixels that are very close to white (artifact removal)
        if item[0] > 235 and item[1] > 235 and item[2] > 235:
            new_data.append((255, 255, 255, 0))
        else:
            new_data.append(item)
            
    img.putdata(new_data)
    
    bbox = img.getbbox()
    if bbox:
        pad = 5
        x1, y1, x2, y2 = bbox
        x1 = max(0, x1 - pad)
        y1 = max(0, y1 - pad)
        x2 = min(img.width, x2 + pad)
        y2 = min(img.height, y2 + pad)
        img = img.crop((x1, y1, x2, y2))
        
    img.save(output_path, "PNG")
    print(f"Saved {output_path}")

try:
    process_logo(r"src\assets\hero images\logo.jpeg", r"src\assets\hero images\logo.png")
except Exception as e:
    print("Error:", e)
