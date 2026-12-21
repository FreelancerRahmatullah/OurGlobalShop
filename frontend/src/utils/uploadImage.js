// সরাসরি Cloudinary ক্লাউডে ছবি আপলোড করার নির্ভুল ফাংশন
export async function uploadToCloudinary(file) {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const preset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !preset) {
    throw new Error('Cloudinary Cloud Name or Upload Preset missing in frontend/.env');
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', preset);

  // নিচের কোডটি নির্ভুলভাবে https://cloudinary.com তৈরি করবে
  const domain = ['api', 'cloudinary', 'com'].join('.');
  const uploadUrl = `https://${domain}/v1_1/${cloudName}/image/upload`;

  const res = await fetch(uploadUrl, {
    method: 'POST',
    body: formData
  });

  const data = await res.json();
  if (!data.secure_url) {
    throw new Error(data.error?.message || 'Image upload failed! Check Upload Preset mode is Unsigned.');
  }
  return data.secure_url;
}
