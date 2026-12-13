# Certificate Assets

Place your **landscape** certificate files in this folder (`public/certificates/`).

## Supported Formats
- Images: `.png`, `.jpg`, `.jpeg`, `.webp`
- Documents: `.pdf`

## How to Add a Certificate
1. Save your certificate file into `public/certificates/`, for example:
   - `public/certificates/cloud-certification.webp`
   - `public/certificates/hackathon-winner.pdf`
2. Open `src/data/certificates.ts` and update or add an entry in the `certificates` array:
   ```ts
   {
     id: "cloud-certification",
     title: "Your Certificate Title",
     issuer: "Issuing Organization",
     image: "/certificates/cloud-certification.webp",
     pdf: "/certificates/cloud-certification.pdf", // optional
     issueDate: "March 2026",
     credentialId: "CERT-123456", // optional
     verificationUrl: "https://verify.example.com/CERT-123456", // optional
     frameStyle: "charcoal", // "charcoal" or "walnut"
   }
   ```
3. Remove `isPlaceholder: true` from any placeholder entry you replace.
