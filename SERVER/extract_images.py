import fitz
import os

pdf_files = ["The Trikaya.pdf", "DOC-20260117-WA0012..pdf"]
out_dir = r"C:\Users\karti\OneDrive\Desktop\yoga website\CLIENT\public"

for pdf_file in pdf_files:
    if not os.path.exists(pdf_file):
        continue
    
    doc = fitz.open(pdf_file)
    for i in range(len(doc)):
        page = doc[i]
        image_list = page.get_images(full=True)
        for img_index, img in enumerate(image_list, start=1):
            xref = img[0]
            base_image = doc.extract_image(xref)
            image_bytes = base_image["image"]
            image_ext = base_image["ext"]
            # Clean filename based on pdf name and index
            prefix = "trikaya" if "Trikaya" in pdf_file else "doc"
            image_filename = f"{prefix}_page{i}_{img_index}.{image_ext}"
            image_path = os.path.join(out_dir, image_filename)
            
            with open(image_path, "wb") as f:
                f.write(image_bytes)
            print(f"Extracted {image_filename}")
